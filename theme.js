/* ============================================================
   THÈME SAISONNIER — technikhome.fr
   Le thème se choisit dans CR-Tech : Paramètres → 🎨 Thème du site.
   Ce fichier lit ce réglage (agenda_config) et applique le thème.
   ============================================================ */
(function(){
  var SUPA_URL = 'https://gzrqkapwjwlwkvwtykfi.supabase.co';
  var SUPA_KEY = 'sb_publishable_EKs2eR3Du9MYSnUgeTFtBQ_vnOOFqHt';
  var THEMES = {
    noel:      { blue:'#b3261e', light:'#e0605a', orange:'#f2c14e', msg:'🎄 La société Technik-Home vous souhaite de bonnes fêtes de fin d\'année.', flocons:'❄', traineau:true, bandeau:'#7f1d1d' },
    nouvelan:  { blue:'#a8821a', light:'#d9b84a', orange:'#e6e9f0', msg:'✨ Bonne année ! Technik-Home vous souhaite le meilleur pour cette nouvelle année.', flocons:'✨', bandeau:'#6b5410' },
    paques:    { blue:'#2e9e6e', light:'#7fd1ad', orange:'#f4d03f', msg:'🐣 Joyeuses Pâques de la part de Technik-Home !', flocons:'', decor:'oeufs', bandeau:'#1f6e4b' },
    halloween: { blue:'#7b3fc4', light:'#a56fe0', orange:'#ff7a1a', msg:'🎃 Joyeux Halloween de la part de Technik-Home !', flocons:'', decor:'toiles', sorciere:true, bandeau:'#4a2580' }
  };
  var ORDRE = ['noel','nouvelan','paques','halloween'];
  var CURSEURS = {
    noel: {
      def: { hx: 16, hy: 3, svg: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M16 1l1.6 3.4 3.7.5-2.7 2.6.7 3.7L16 9.4l-3.3 1.8.7-3.7-2.7-2.6 3.7-.5z" fill="#f7c948" stroke="#b8860b" stroke-width=".6"/><path d="M16 8L8 17h4l-5 7h18l-5-7h4z" fill="#2e7d32" stroke="#14532d" stroke-width=".9" stroke-linejoin="round"/><rect x="14" y="24" width="4" height="5" fill="#6d4320"/><circle cx="13" cy="21" r="1.3" fill="#e53935"/><circle cx="19.5" cy="19" r="1.3" fill="#e53935"/><circle cx="16" cy="14" r="1.1" fill="#f7c948"/></svg>' },
      ptr: { hx: 16, hy: 3, svg: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="5" r="5" fill="#f7c948" opacity=".35"/><path d="M16 1l1.6 3.4 3.7.5-2.7 2.6.7 3.7L16 9.4l-3.3 1.8.7-3.7-2.7-2.6 3.7-.5z" fill="#ffd54f" stroke="#b8860b" stroke-width=".6"/><path d="M16 8L8 17h4l-5 7h18l-5-7h4z" fill="#43a047" stroke="#14532d" stroke-width=".9" stroke-linejoin="round"/><rect x="14" y="24" width="4" height="5" fill="#6d4320"/><circle cx="13" cy="21" r="1.4" fill="#ff5252"/><circle cx="19.5" cy="19" r="1.4" fill="#ff5252"/><circle cx="16" cy="14" r="1.2" fill="#fff"/></svg>' }
    },
    halloween: {
      def: { hx: 21, hy: 3, svg: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M16 7c1-3 3-4 5-4" stroke="#33691e" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M16 9c-6 0-12 3-12 10s5 10 12 10 12-3 12-10S22 9 16 9z" fill="#ff7a1a" stroke="#b34700" stroke-width=".9"/><path d="M16 9c-2.5 2-3.5 6-3.5 10s1 8 3.5 10M16 9c2.5 2 3.5 6 3.5 10s-1 8-3.5 10" stroke="#b34700" stroke-width=".8" fill="none"/><path d="M9 16l3.2 1.2L11 20.2zM23 16l-3.2 1.2L21 20.2z" fill="#3b1d06"/><path d="M11 23.2l2 1.6 1.5-1.4 1.5 1.6 1.5-1.6 1.5 1.4 2-1.6" stroke="#3b1d06" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none"/></svg>' },
      ptr: { hx: 21, hy: 3, svg: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="19" r="14" fill="#ffb300" opacity=".28"/><path d="M16 7c1-3 3-4 5-4" stroke="#33691e" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M16 9c-6 0-12 3-12 10s5 10 12 10 12-3 12-10S22 9 16 9z" fill="#ff7a1a" stroke="#b34700" stroke-width=".9"/><path d="M16 9c-2.5 2-3.5 6-3.5 10s1 8 3.5 10M16 9c2.5 2 3.5 6 3.5 10s-1 8-3.5 10" stroke="#b34700" stroke-width=".8" fill="none"/><path d="M9 16l3.2 1.2L11 20.2zM23 16l-3.2 1.2L21 20.2z" fill="#fff176"/><path d="M11 23.2l2 1.6 1.5-1.4 1.5 1.6 1.5-1.6 1.5 1.4 2-1.6" stroke="#fff176" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none"/></svg>' }
    },
    paques: {
      def: { hx: 12, hy: 3, svg: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><g transform="rotate(-18 16 16)"><path d="M16 2C10.5 2 6.5 11 6.5 18.5 6.5 25 10.5 30 16 30s9.5-5 9.5-11.5C25.5 11 21.5 2 16 2z" fill="#ffb3c7" stroke="#c2185b" stroke-width=".9"/><path d="M7 17.5q4.5-3.5 9 0t9 0" stroke="#8b6cf0" stroke-width="2" fill="none"/><path d="M8 22.5q4-3 8 0t8 0" stroke="#5cc08a" stroke-width="1.6" fill="none"/><circle cx="12" cy="11" r="1.4" fill="#f4c430"/><circle cx="19" cy="12" r="1.4" fill="#4aa8de"/><circle cx="16" cy="26" r="1.3" fill="#f4c430"/></g></svg>' },
      ptr: { hx: 12, hy: 5, svg: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M9 6C7.5 1.5 9.5 1 10.6 2.5 12 4 12.5 6 12.4 8zM17 7c.5-4.5 2.5-5.5 3.5-4 1.2 1.7.7 3.7 0 5.5z" fill="#fff" stroke="#9e9e9e" stroke-width=".8"/><g transform="rotate(-8 16 18)"><path d="M16 6C10.8 6 7 14 7 20.5 7 26 10.8 30 16 30s9-4 9-9.5C25 14 21.2 6 16 6z" fill="#fff1a8" stroke="#b8860b" stroke-width=".9"/><path d="M7.5 20q4.2-3.5 8.5 0t8.5 0" stroke="#ff7aa2" stroke-width="2" fill="none"/><circle cx="12" cy="14" r="1.3" fill="#5cc08a"/><circle cx="19.5" cy="15" r="1.3" fill="#8b6cf0"/></g></svg>' }
    },
    nouvelan: {
      def: { hx: 6, hy: 6, svg: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M9 9L28 28" stroke="#2b2438" stroke-width="3.6" stroke-linecap="round"/><path d="M9 9L28 28" stroke="#7a6a99" stroke-width="2" stroke-linecap="round"/><path d="M20 20l5 5" stroke="#f7c948" stroke-width="2" stroke-linecap="round"/><path d="M6 0.5l1.8 4.2 4.5.4-3.4 3 1 4.4L6 10.3l-3.9 2.2 1-4.4-3.4-3 4.5-.4z" transform="translate(0 0)" fill="#ffd54f" stroke="#b8860b" stroke-width=".7"/><circle cx="14" cy="4" r="1" fill="#fff"/><circle cx="3" cy="16" r="1" fill="#fff"/></svg>' },
      ptr: { hx: 6, hy: 6, svg: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M9 9L28 28" stroke="#2b2438" stroke-width="3.6" stroke-linecap="round"/><path d="M9 9L28 28" stroke="#7a6a99" stroke-width="2" stroke-linecap="round"/><path d="M20 20l5 5" stroke="#f7c948" stroke-width="2" stroke-linecap="round"/><circle cx="6" cy="6" r="6" fill="#ffd54f" opacity=".3"/><path d="M6 0.5l1.8 4.2 4.5.4-3.4 3 1 4.4L6 10.3l-3.9 2.2 1-4.4-3.4-3 4.5-.4z" fill="#fff59d" stroke="#b8860b" stroke-width=".7"/><path d="M15 2v4M13 4h4M2 17v4M0 19h4M20 9v3M18.5 10.5h3" stroke="#ffd54f" stroke-width="1.1" stroke-linecap="round"/></svg>' }
    }
  };

  var appliqué = false;
  function appliquer(nom, message, curseur){
    var t = THEMES[nom];
    if(!t || appliqué) return;
    appliqué = true;
    if(message) t = Object.assign({}, t, { msg: message });
    // Pendant un événement, les bulles de mousse du site sont désactivées
    window.THEME_ACTIF = true;
    // 1) Accents de couleur (les variables sont déjà utilisées par toutes les pages)
    var css = '#foam-canvas{display:none !important;}:root{--blue:' + t.blue + ' !important;--blue-light:' + t.light + ' !important;--orange:' + t.orange + ' !important;}'
      // Pastille de message, sous l'en-tête du site (suit sa position, disparaît quand on fait défiler la page)
      + '#theme-bandeau{position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:95;width:max-content;max-width:96vw;box-sizing:border-box;display:flex;align-items:center;gap:0.5rem;'
      + 'background:linear-gradient(135deg,' + t.bandeau + 'ee,' + t.bandeau + 'cc);color:#fff;font-size:0.74rem;letter-spacing:0.02em;padding:0.28rem 0.4rem 0.28rem 2.1rem;line-height:1.3;text-align:center;font-family:inherit;'
      + 'border:1px solid rgba(255,255,255,0.25);border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,0.3);backdrop-filter:blur(6px);transition:opacity .35s,transform .35s;}'
      + '#theme-bandeau span{flex:1;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;}'
      + '#theme-bandeau.theme-cache{opacity:0;pointer-events:none;transform:translateX(-50%) translateY(-8px);}'
      + '#theme-bandeau button{background:rgba(255,255,255,0.18);border:none;color:#fff;font-size:0.7rem;cursor:pointer;width:1.4rem;height:1.4rem;border-radius:50%;flex:none;padding:0;line-height:1;}'
      + '.theme-flocon{position:fixed;top:-2rem;z-index:5;pointer-events:none;opacity:0.55;user-select:none;animation:theme-chute linear infinite;}'
      + '@keyframes theme-chute{to{transform:translateY(110vh) rotate(180deg);}}'
      // Traîneau du Père Noël : passe de temps en temps sous l'en-tête
      + '#theme-traineau{position:fixed;left:0;top:70px;z-index:94;width:120px;height:40px;pointer-events:none;opacity:0;will-change:transform;}'
      + '#theme-traineau.vol{animation:theme-vol 16s linear forwards;}'
      + '#theme-traineau svg{display:block;width:100%;height:100%;animation:theme-bobine 1.6s ease-in-out infinite;filter:drop-shadow(0 3px 4px rgba(0,0,0,0.35));}'
      + '@keyframes theme-vol{0%{transform:translateX(-140px);opacity:0;}6%{opacity:1;}94%{opacity:1;}100%{transform:translateX(calc(100vw + 20px));opacity:0;}}'
      + '@keyframes theme-bobine{0%,100%{transform:translateY(0) rotate(-2deg);}50%{transform:translateY(-6px) rotate(2deg);}}'
      // Décors Pâques (œufs qui descendent doucement) et Halloween (toiles + petites araignées)
      + '.theme-oeuf{position:fixed;top:-3rem;z-index:5;pointer-events:none;opacity:0.85;animation:theme-chute-oeuf linear infinite;}'
      + '@keyframes theme-chute-oeuf{0%{transform:translateY(0) translateX(0) rotate(-12deg);}25%{transform:translateY(28vh) translateX(14px) rotate(10deg);}50%{transform:translateY(56vh) translateX(-10px) rotate(-10deg);}75%{transform:translateY(84vh) translateX(12px) rotate(12deg);}100%{transform:translateY(112vh) translateX(0) rotate(-12deg);}}'
      + '.theme-toile{position:fixed;z-index:93;pointer-events:none;width:120px;height:120px;opacity:0.6;transition:opacity .35s;}'
      + '.theme-toile.droite{right:0;transform:scaleX(-1);} .theme-toile.gauche{left:0;}'
      + '.theme-toile.theme-cache{opacity:0;}'
      + '.theme-fil{position:absolute;width:1px;background:rgba(255,255,255,0.55);left:50%;top:0;transform-origin:top;animation:theme-descend 9s ease-in-out infinite;}'
      + '@keyframes theme-descend{0%,100%{height:30px;}50%{height:62px;}}'
      + '.theme-arai{position:absolute;left:0;bottom:-36px;width:38px;height:38px;transform:translateX(-18px);}'
      + '@media (prefers-reduced-motion:reduce){.theme-flocon,#theme-traineau,.theme-oeuf,.theme-fil{display:none;}}';
    // Curseur thématique (souris uniquement : ignoré sur écran tactile)
    var cu = CURSEURS[nom];
    if(cu && curseur !== false){
      var u = function(c){ return 'url("data:image/svg+xml;utf8,' + encodeURIComponent(c.svg) + '") ' + c.hx + ' ' + c.hy; };
      css += '@media (pointer:fine){html,body{cursor:' + u(cu.def) + ',auto !important;}'
        + 'a,button,select,summary,label,[role=button],[onclick],.btn,input[type=submit],input[type=button],input[type=checkbox],input[type=radio]{cursor:' + u(cu.ptr) + ',pointer !important;}'
        + 'input[type=text],input[type=email],input[type=tel],input[type=number],textarea{cursor:text !important;}}';
    }
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    // Position sous l'en-tête du site (et sous la bannière de fermeture si elle est affichée)
    function sousEntete(){
      var h = document.querySelector('header');
      var bas = h ? Math.max(0, Math.round(h.getBoundingClientRect().bottom)) : 0;
      var el1 = document.getElementById('theme-bandeau');
      var el2 = document.getElementById('theme-traineau');
      if(el1) el1.style.top = (bas + 6) + 'px';
      if(el2) el2.style.top = (bas + 50) + 'px';
      document.querySelectorAll('.theme-toile').forEach(function(w){ w.style.top = bas + 'px'; });
    }

    function init(){
      // 2) Message discret sous l'en-tête (fermable pour la visite en cours, masqué dès qu'on défile)
      if(!sessionStorage.getItem('theme-bandeau-ferme')){
        var b = document.createElement('div');
        b.id = 'theme-bandeau';
        var sp = document.createElement('span');
        sp.textContent = t.msg;
        b.appendChild(sp);
        var x = document.createElement('button');
        x.type = 'button'; x.setAttribute('aria-label', 'Fermer'); x.textContent = '✕';
        x.onclick = function(){ b.remove(); try{ sessionStorage.setItem('theme-bandeau-ferme', '1'); }catch(e){} };
        b.appendChild(x);
        document.body.appendChild(b);
        // Tout sur une seule ligne : la police se réduit si l'écran est étroit
        var ajuster = function(){
          var taille = 0.74; sp.style.fontSize = taille + 'rem';
          sp.style.whiteSpace = 'nowrap';
          while(sp.scrollWidth > sp.clientWidth && taille > 0.62){ taille -= 0.02; sp.style.fontSize = taille + 'rem'; }
          // Écran trop étroit pour rester lisible sur une seule ligne : on revient à deux lignes plutôt que de rendre le texte minuscule
          if(sp.scrollWidth > sp.clientWidth){ sp.style.whiteSpace = 'normal'; sp.style.fontSize = '0.68rem'; }
        };
        ajuster();
        window.addEventListener('resize', ajuster);
        window.addEventListener('scroll', function(){ var cache = window.scrollY > 60; b.classList.toggle('theme-cache', cache); document.querySelectorAll('.theme-toile').forEach(function(w){ w.classList.toggle('theme-cache', cache); }); }, { passive: true });
      }
      // Traîneau (thème Noël) : un premier passage après quelques secondes, puis de temps en temps
      if(t.traineau || t.sorciere){
        var tr = document.createElement('div');
        tr.id = 'theme-traineau';
        var svgSorciere = '<svg viewBox="0 -8 120 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
          // balai : manche vers l'avant (droite), brins à l'arrière (gauche)
          + '<path d="M22 27 L108 21" stroke="#8d5a2b" stroke-width="3" stroke-linecap="round"/>'
          + '<path d="M24 27 L5 20 M24 27 L3 25.5 M24 27 L4 31 M24 27 L8 35.5 M24 27 L7 17" stroke="#d4a017" stroke-width="2.4" stroke-linecap="round"/>'
          + '<path d="M20 22.5 L26 31.5" stroke="#6d4320" stroke-width="3" stroke-linecap="round"/>'
          // cape qui flotte vers l'arrière
          + '<path d="M62 14 Q44 14 36 22 Q50 20 60 25 Z" fill="#2a1a3f"/>'
          // jambes pendantes
          + '<path d="M62 24 L60 32 L65 33 M67 24 L68 32 L73 32.5" stroke="#2a1a3f" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
          + '<path d="M65 33 L68 33.5 M73 32.5 L76 33" stroke="#7b3fc4" stroke-width="3" stroke-linecap="round"/>'
          // corps
          + '<path d="M58 14 Q66 11 71 15 L73 25 L58 26 Z" fill="#3b2457"/>'
          // bras vers le manche
          + '<path d="M70 17 Q80 19 86 22" stroke="#3b2457" stroke-width="3.2" stroke-linecap="round" fill="none"/><circle cx="87" cy="22" r="2" fill="#9ccc65"/>'
          // cheveux (derrière la tête)
          + '<path d="M63.5 7 Q58 11 59.5 18 M65 9 Q61.5 14 63 19.5" stroke="#ff7a1a" stroke-width="2.2" stroke-linecap="round" fill="none"/>'
          // tête
          + '<circle cx="68" cy="9" r="5.6" fill="#9ccc65"/><path d="M72.5 9 L79 11.5 L73 12.5 Z" fill="#9ccc65"/>'
          + '<circle cx="70.5" cy="8" r="1.3" fill="#fff"/><circle cx="70.9" cy="8.1" r=".7" fill="#1a1028"/>'
          + '<path d="M66 12.5 Q69 14 72 12.3" stroke="#ffb3d1" stroke-width=".9" fill="none" stroke-linecap="round"/><circle cx="66.2" cy="10.7" r="1" fill="#ff8fb8" opacity=".7"/>'
          // chapeau pointu dont la pointe retombe vers l'arrière
          + '<ellipse cx="68" cy="4.6" rx="8.5" ry="1.9" fill="#1a1028"/>'
          + '<path d="M62 4.2 Q61 -2 54 -7 Q67 -4.5 74 4.2 Z" fill="#1a1028"/>'
          + '<path d="M62.3 3.4 Q68 1.8 73.6 3.4" stroke="#ff7a1a" stroke-width="1.7" fill="none"/>'
          + '</svg>';
        tr.innerHTML = t.sorciere ? svgSorciere : '<svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
          // renne (devant, face à la direction du vol)
          + '<g transform="translate(78,0)">'
          + '<ellipse cx="22" cy="21" rx="11" ry="5.5" fill="#8b5a2b"/><circle cx="35" cy="15" r="4.2" fill="#8b5a2b"/><circle cx="38.6" cy="16" r="1.5" fill="#e53935"/>'
          + '<path d="M33 11 L31 5 M33 11 L36 6 M31 8 L28.5 7 M36 8 L38.5 6.5" stroke="#6d4320" stroke-width="1.3" stroke-linecap="round" fill="none"/>'
          + '<path d="M14 25 L12 34 M19 26 L19 35 M27 26 L29 34 M31 25 L34 33" stroke="#6d4320" stroke-width="1.8" stroke-linecap="round"/>'
          + '</g>'
          // harnais (du traîneau vers le renne)
          + '<path d="M58 21 Q80 23 96 21" stroke="#d4a017" stroke-width="1" fill="none"/>'
          // traîneau (derrière)
          + '<g transform="translate(-54,0)">'
          + '<path d="M58 24 L106 24 Q112 24 112 18 L112 15 L103 20 L66 20 Z" fill="#c62828"/>'
          + '<path d="M56 32 Q60 30 70 30 L108 30 Q114 30 114 24" stroke="#d4a017" stroke-width="2" stroke-linecap="round" fill="none"/>'
          + '<path d="M70 30 L70 25 M96 30 L96 25" stroke="#d4a017" stroke-width="1.5"/>'
          // hotte de cadeaux
          + '<path d="M70 20 Q74 8 86 12 Q90 14 90 20 Z" fill="#8d6e63"/><rect x="76" y="12" width="5" height="5" fill="#f2c14e"/>'
          // Père Noël
          + '<circle cx="97" cy="14" r="4.2" fill="#f5d0b0"/><path d="M92 14 L98 4 L103 13 Z" fill="#e53935"/><circle cx="98" cy="4" r="1.6" fill="#fff"/>'
          + '<rect x="92" y="12.5" width="11" height="2.2" rx="1" fill="#fff"/><path d="M94 17 Q97 22 101 17 L101 20 L94 20 Z" fill="#fff"/>'
          + '</g>'
          + '</svg>';
        document.body.appendChild(tr);
        var lancer = function(){
          sousEntete();
          tr.classList.remove('vol'); void tr.offsetWidth; tr.classList.add('vol');
        };
        setTimeout(lancer, 6000);
        setInterval(lancer, 50000);
      }
      sousEntete();
      window.addEventListener('resize', sousEntete);
      // La bannière de fermeture et l'en-tête peuvent apparaître un peu après le chargement : on réajuste au début
      var essais = 0;
      var suivi = setInterval(function(){ sousEntete(); if(++essais > 16) clearInterval(suivi); }, 500);
      // Décor selon le thème
      if(t.decor === 'oeufs'){
        var couleurs = [['#ffb3c7','#ff7aa2'],['#b9e4c9','#5cc08a'],['#fff1a8','#f4c430'],['#c8b6ff','#8b6cf0'],['#a8dcf5','#4aa8de']];
        for(var e = 0; e < 12; e++){
          var c = couleurs[e % couleurs.length];
          var o = document.createElement('span');
          o.className = 'theme-oeuf';
          var w = 16 + Math.floor(Math.random() * 10);
          o.innerHTML = '<svg width="' + w + '" height="' + Math.round(w * 1.3) + '" viewBox="0 0 20 26" aria-hidden="true">'
            + '<path d="M10 1C5.5 1 2 9 2 15.5 2 21 5.5 25 10 25s8-4 8-9.5C18 9 14.5 1 10 1z" fill="' + c[0] + '"/>'
            + '<path d="M3 15 Q6.5 12 10 15 T17 15" stroke="' + c[1] + '" stroke-width="1.8" fill="none"/>'
            + '<circle cx="7" cy="20" r="1.4" fill="' + c[1] + '"/><circle cx="13" cy="20" r="1.4" fill="' + c[1] + '"/><circle cx="10" cy="8" r="1.4" fill="' + c[1] + '"/></svg>';
          o.style.left = (Math.random() * 96) + 'vw';
          o.style.animationDuration = (20 + Math.random() * 16) + 's';
          o.style.animationDelay = (-Math.random() * 30) + 's';
          document.body.appendChild(o);
        }
      }
      if(t.decor === 'toiles'){
        var toileSvg = '<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><g stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round">'
          + '<path d="M0 0 L120 0 M0 0 L110 40 M0 0 L85 85 M0 0 L40 110 M0 0 L0 120"/>'
          + '<path d="M26 0 Q22 20 0 26 M52 0 Q46 40 0 52 M78 0 Q70 62 0 78 M104 0 Q92 84 0 104"/></g></svg>';
        var araignee = '<svg class="theme-arai" viewBox="0 0 28 28" aria-hidden="true">'
          + '<g stroke="#2a1a3f" stroke-width="1.6" stroke-linecap="round" fill="none"><path d="M6 15 L1 11 M6 17 L1 18 M7 20 L3 25 M9 21 L8 26 M22 15 L27 11 M22 17 L27 18 M21 20 L25 25 M19 21 L20 26"/></g>'
          + '<ellipse cx="14" cy="18" rx="7.5" ry="6.5" fill="#3b2457"/><circle cx="14" cy="11" r="6.5" fill="#4a2c6d"/>'
          + '<circle cx="11.3" cy="10.5" r="2.7" fill="#fff"/><circle cx="16.7" cy="10.5" r="2.7" fill="#fff"/>'
          + '<circle cx="11.8" cy="11" r="1.3" fill="#1a1028"/><circle cx="16.2" cy="11" r="1.3" fill="#1a1028"/>'
          + '<path d="M11.5 14.5 Q14 16.8 16.5 14.5" stroke="#ffb3d1" stroke-width="1.1" fill="none" stroke-linecap="round"/>'
          + '<circle cx="8.8" cy="13.6" r="1.1" fill="#ff8fb8" opacity="0.7"/><circle cx="19.2" cy="13.6" r="1.1" fill="#ff8fb8" opacity="0.7"/></svg>';
        ['gauche','droite'].forEach(function(cote, idx){
          var w = document.createElement('div');
          w.className = 'theme-toile ' + cote;
          w.innerHTML = toileSvg + '<div class="theme-fil" style="left:' + (idx ? 34 : 70) + 'px;animation-delay:' + (idx ? -4 : 0) + 's;">' + araignee + '</div>';
          document.body.appendChild(w);
        });
      }
      // 3) Quelques flocons / étincelles très légers (désactivés si « réduire les animations »)
      if(t.flocons){
        for(var i = 0; i < 14; i++){
          var f = document.createElement('span');
          f.className = 'theme-flocon';
          f.textContent = t.flocons;
          f.style.left = (Math.random() * 100) + 'vw';
          f.style.fontSize = (0.7 + Math.random() * 0.8) + 'rem';
          f.style.animationDuration = (12 + Math.random() * 14) + 's';
          f.style.animationDelay = (-Math.random() * 20) + 's';
          document.body.appendChild(f);
        }
      }
    }

    if(document.body) init(); else document.addEventListener('DOMContentLoaded', init);
  }

  // ---------- Choix automatique du thème selon les dates ----------
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function iso(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function paquesDe(an){ // algorithme de calcul de la date de Pâques (calendrier grégorien)
    var a = an % 19, b = Math.floor(an / 100), c = an % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
        g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
        l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
        mois = Math.floor((h + l - 7 * m + 114) / 31), jour = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(an, mois - 1, jour);
  }
  function plageParDefaut(ev, an){
    if(ev === 'noel') return [an + '-12-01', an + '-12-26'];
    if(ev === 'nouvelan') return [an + '-12-27', (an + 1) + '-01-05'];
    if(ev === 'halloween') return [an + '-10-20', an + '-10-31'];
    var p = paquesDe(an), d = new Date(p), f = new Date(p);
    d.setDate(d.getDate() - 7); f.setDate(f.getDate() + 3);
    return [iso(d), iso(f)];
  }
  // Renvoie { nom, message, curseur } ou null (aucun thème)
  function themeActif(mode, cfg){
    cfg = cfg || {};
    var nom = null, auj = iso(new Date()), an = new Date().getFullYear();
    if(THEMES[mode]) nom = mode;
    else if(mode === 'auto' || !mode){
      for(var k = 0; k < ORDRE.length && !nom; k++){
        var ev = ORDRE[k], c = cfg[ev] || {};
        if(c.actif === false) continue;
        if(c.debut && c.fin){ if(auj >= c.debut && auj <= c.fin) nom = ev; continue; }
        for(var y = an - 1; y <= an + 1 && !nom; y++){
          var pl = plageParDefaut(ev, y);
          if(auj >= pl[0] && auj <= pl[1]) nom = ev;
        }
      }
    }
    if(!nom) return null;
    return { nom: nom, message: ((cfg[nom] || {}).message || '').trim(), curseur: cfg.curseur !== false };
  }

  // Applique tout de suite le dernier réglage connu (évite le clignotement), puis vérifie auprès de la base
  var cache = null;
  try{ cache = JSON.parse(localStorage.getItem('theme-site-cfg') || 'null'); }catch(e){}
  var avant = cache ? themeActif(cache.mode, cache.cfg) : null;
  if(avant) appliquer(avant.nom, avant.message, avant.curseur);

  fetch(SUPA_URL + '/rest/v1/agenda_config?id=eq.1&select=theme_site,theme_config', {
    headers: { apikey: SUPA_KEY, Authorization: 'Bearer ' + SUPA_KEY }
  }).then(function(r){ return r.json(); }).then(function(rows){
    var d = rows && rows[0] ? rows[0] : {};
    var mode = d.theme_site || 'auto';
    var cfg = {};
    try{ cfg = d.theme_config ? JSON.parse(d.theme_config) : {}; }catch(e){}
    try{ localStorage.setItem('theme-site-cfg', JSON.stringify({ mode: mode, cfg: cfg })); }catch(e){}
    var apres = themeActif(mode, cfg);
    var change = JSON.stringify(avant) !== JSON.stringify(apres);
    if(change && (appliqué || apres)){ location.reload(); }
  }).catch(function(){});
})();
