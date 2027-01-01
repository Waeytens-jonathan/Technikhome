/* Technik-Home : fonctions communes (bannière de fermeture, blocage RDV, configuration, effet mousse) */
(function(){
  var SB_URL = 'https://gzrqkapwjwlwkvwtykfi.supabase.co';
  var SB_KEY = 'sb_publishable_EKs2eR3Du9MYSnUgeTFtBQ_vnOOFqHt';
  var rdvFerme = false, rdvMsg = '';

  // Marque (ou démarque) un lien de prise de RDV comme indisponible
  window.markRdvClosed = function(a, actif){
    if(!a) return;
    if(rdvFerme && actif){
      a.setAttribute('data-rdv-closed', 'true');
      a.style.opacity = '0.5';
      a.style.cursor = 'not-allowed';
      a.setAttribute('title', 'Prise de RDV indisponible pendant la fermeture');
    }else{
      a.removeAttribute('data-rdv-closed');
      a.style.opacity = '';
      a.style.cursor = '';
      a.removeAttribute('title');
    }
  };
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[data-rdv-closed]');
    if(a){ e.preventDefault(); alert(rdvMsg || 'Prise de RDV momentanément indisponible.'); }
  });

  // Configuration (agenda_config) : une seule requête, partagée avec les autres scripts de la page
  window.siteConfig = (async function(){
    try{
      if(!window.supabase) return null;
      var sb = window.supabase.createClient(SB_URL, SB_KEY);
      var r = await sb.from('agenda_config')
        .select('banniere_active,banniere_message,banniere_date_debut,banniere_date_fin,avis_note_globale,avis_liste,alerte_faux_avis_active,alerte_faux_avis_texte,tarif_cuisson,tarif_lavage,tarif_froid,tarif_composant,tarif_irreparable,tarif_deplacement2')
        .eq('id', 1).single();
      if(r.error || !r.data) return null;
      return r.data;
    }catch(e){ console.error('Erreur chargement configuration :', e); return null; }
  })();

  window.siteConfig.then(function(data){
    if(!data || !data.banniere_active){ if(data){ try{ localStorage.removeItem('th_banniere'); }catch(e){} } return; }
    var fmt = function(iso){ return new Date(iso + 'T00:00:00').toLocaleDateString('fr-FR', { day:'numeric', month:'long', year:'numeric' }); };
    var todayISO = new Date().toISOString().slice(0,10);
    var debut = data.banniere_date_debut || null;
    var fin = data.banniere_date_fin || null;
    var closedNow = (!debut || todayISO >= debut) && (!fin || todayISO <= fin);

    var banniere = document.getElementById('banniere-fermeture');
    var texte = document.getElementById('banniere-fermeture-texte');
    if(banniere && texte){
      var msg = data.banniere_message || 'Fermeture temporaire';
      if(debut && fin)  msg += ' — Fermé du ' + fmt(debut) + ' au ' + fmt(fin);
      else if(fin)      msg += ' — Retour le ' + fmt(fin);
      else if(debut)    msg += ' — Fermé à partir du ' + fmt(debut);
      if(fin) msg += ' · RDV possibles sur les jours ouverts';
      texte.textContent = msg;
      banniere.style.display = 'block';
      try{ localStorage.setItem('th_banniere', msg); }catch(e){}
    }
    // Avec une date de retour, on peut réserver sur les jours ouverts (le calendrier grise les jours fermés).
    // Sans date de fin, on ne sait pas quand on rouvre : prise de RDV bloquée.
    if(closedNow && !fin){
      rdvFerme = true;
      rdvMsg = 'La prise de RDV est momentanément indisponible : ' + (texte ? texte.textContent : 'nous sommes fermés') + '.';
      document.querySelectorAll('a[href^="/rdv.html"], a[href^="rdv.html"]').forEach(function(a){ window.markRdvClosed(a, true); });
    }
  });
})();

/* ===== Effet mousse (désactivé automatiquement pendant un thème saisonnier) ===== */
(function(){
  var fc = document.createElement('canvas');
  fc.id = 'foam-canvas';
  fc.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999;';
  document.body.appendChild(fc);
  var fctx = fc.getContext('2d');
  var fW, fH, bubbles = [], pops = [], lastX = 0, lastY = 0, dist = 0;
  function fResize(){ fW = fc.width = window.innerWidth; fH = fc.height = window.innerHeight; }
  fResize(); window.addEventListener('resize', fResize);
  function makeSmall(x, y){
    return { x: x+(Math.random()-.5)*18, y: y+(Math.random()-.5)*10, r: 4+Math.random()*9,
      vx:(Math.random()-.5)*.5, vy:-(0.5+Math.random()*1.0), life:1.0,
      decay:0.010+Math.random()*0.010, phase:Math.random()*Math.PI*2, big:false };
  }
  function makeBig(x, y){
    return { x:x, y:y, r:0, targetR:30+Math.random()*14, growing:true, life:1.0,
      phase:Math.random()*Math.PI*2, vy:-(0.18+Math.random()*0.15),
      vx:(Math.random()-.5)*.3, big:true, popped:false };
  }
  function spawnPop(x, y){
    for(var i=0;i<10;i++){
      var angle=(Math.PI*2/10)*i+(Math.random()-.5)*.4, speed=0.8+Math.random()*1.4;
      pops.push({ x:x, y:y, vx:Math.cos(angle)*speed, vy:Math.sin(angle)*speed*.4,
        r:2+Math.random()*5, life:1.0, decay:0.025+Math.random()*.02, phase:Math.random()*Math.PI*2 });
    }
  }
  document.addEventListener('mousemove', function(e){
    if(window.THEME_ACTIF) return;
    dist += Math.hypot(e.clientX-lastX, e.clientY-lastY);
    lastX = e.clientX; lastY = e.clientY;
    if(dist > 80){ dist = 0; for(var i=0;i<2+Math.floor(Math.random()*3);i++) bubbles.push(makeSmall(e.clientX, e.clientY)); }
  });
  document.addEventListener('click', function(e){ if(window.THEME_ACTIF) return; bubbles.push(makeBig(e.clientX, e.clientY)); });
  function drawBubble(ctx, b, alpha){
    ctx.save(); ctx.globalAlpha = alpha;
    var g = ctx.createRadialGradient(b.x-b.r*.3, b.y-b.r*.35, b.r*.04, b.x, b.y, b.r);
    g.addColorStop(0,'rgba(255,255,255,0.95)'); g.addColorStop(.4,'rgba(186,230,253,0.6)'); g.addColorStop(1,'rgba(96,165,250,0.02)');
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI*2); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = 'rgba(96,165,250,' + (alpha*.6) + ')'; ctx.lineWidth = b.big ? 1.2 : .7; ctx.stroke(); ctx.restore();
  }
  (function loop(){
    fctx.clearRect(0, 0, fW, fH);
    bubbles = bubbles.filter(function(b){
      if(b.big){
        if(b.popped) return false;
        b.x += b.vx; b.y += b.vy;
        if(b.growing){ b.r += 1.4; if(b.r >= b.targetR){ spawnPop(b.x, b.y); b.popped = true; return false; } }
        drawBubble(fctx, b, .7); return true;
      }else{
        b.phase += .06; b.x += b.vx + Math.sin(b.phase)*.3; b.y += b.vy; b.life -= b.decay;
        if(b.life > 0) drawBubble(fctx, b, b.life*.65);
        return b.life > 0;
      }
    });
    pops = pops.filter(function(p){
      p.x += p.vx; p.y += p.vy; p.vy += .04; p.life -= p.decay; if(p.life <= 0) return false;
      fctx.save(); fctx.globalAlpha = p.life*.6;
      var g = fctx.createRadialGradient(p.x-p.r*.3, p.y-p.r*.3, p.r*.04, p.x, p.y, p.r);
      g.addColorStop(0,'rgba(255,255,255,0.95)'); g.addColorStop(.5,'rgba(186,230,253,0.5)'); g.addColorStop(1,'rgba(96,165,250,0.02)');
      fctx.beginPath(); fctx.arc(p.x, p.y, p.r, 0, Math.PI*2); fctx.fillStyle = g; fctx.fill();
      fctx.strokeStyle = 'rgba(96,165,250,' + (p.life*.5) + ')'; fctx.lineWidth = .6; fctx.stroke(); fctx.restore(); return true;
    });
    requestAnimationFrame(loop);
  })();
})();
