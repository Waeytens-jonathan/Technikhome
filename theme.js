/* ============================================================
   THÈME SAISONNIER — technikhome.fr
   Le thème se choisit dans CR-Tech : Paramètres → 🎨 Thème du site.
   Ce fichier lit ce réglage (agenda_config) et applique le thème.
   ============================================================ */
(function(){
  var SUPA_URL = 'https://gzrqkapwjwlwkvwtykfi.supabase.co';
  var SUPA_KEY = 'sb_publishable_EKs2eR3Du9MYSnUgeTFtBQ_vnOOFqHt';
  var THEMES = {
    noel:      { blue:'#b3261e', light:'#e0605a', orange:'#f2c14e', msg:'🎄 Joyeuses fêtes de fin d\'année ! L\'équipe Technik-Home vous souhaite de belles fêtes.', flocons:'❄', traineau:true, bandeau:'#7f1d1d' },
    nouvelan:  { blue:'#a8821a', light:'#d9b84a', orange:'#e6e9f0', msg:'✨ Bonne année ! Technik-Home vous souhaite le meilleur pour cette nouvelle année.', flocons:'✨', bandeau:'#6b5410' },
    paques:    { blue:'#2e9e6e', light:'#7fd1ad', orange:'#f4d03f', msg:'🐣 Joyeuses Pâques de la part de Technik-Home !', flocons:'', bandeau:'#1f6e4b' },
    halloween: { blue:'#7b3fc4', light:'#a56fe0', orange:'#ff7a1a', msg:'🎃 Joyeux Halloween ! Pas de panique, Technik-Home répare même les appareils hantés.', flocons:'', bandeau:'#4a2580' }
  };
  var appliqué = false;
  function appliquer(nom, message){
    var t = THEMES[nom];
    if(!t || appliqué) return;
    appliqué = true;
    if(message) t = Object.assign({}, t, { msg: message });
    // 1) Accents de couleur (les variables sont déjà utilisées par toutes les pages)
    var css = ':root{--blue:' + t.blue + ' !important;--blue-light:' + t.light + ' !important;--orange:' + t.orange + ' !important;}'
      // Pastille de message, sous l'en-tête du site (suit sa position, disparaît quand on fait défiler la page)
      + '#theme-bandeau{position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:95;width:max-content;max-width:min(92vw,620px);display:flex;align-items:center;gap:0.5rem;'
      + 'background:linear-gradient(135deg,' + t.bandeau + 'ee,' + t.bandeau + 'cc);color:#fff;font-size:0.74rem;letter-spacing:0.02em;padding:0.28rem 0.4rem 0.28rem 1rem;line-height:1.3;font-family:inherit;'
      + 'border:1px solid rgba(255,255,255,0.25);border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,0.3);backdrop-filter:blur(6px);transition:opacity .35s,transform .35s;}'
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
      + '@media (prefers-reduced-motion:reduce){.theme-flocon,#theme-traineau{display:none;}}';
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
        window.addEventListener('scroll', function(){ b.classList.toggle('theme-cache', window.scrollY > 60); }, { passive: true });
      }
      // Traîneau (thème Noël) : un premier passage après quelques secondes, puis de temps en temps
      if(t.traineau){
        var tr = document.createElement('div');
        tr.id = 'theme-traineau';
        tr.innerHTML = '<svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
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

  // Applique tout de suite le dernier thème connu (évite le clignotement), puis vérifie auprès de la base
  var cache = null;
  try{ cache = JSON.parse(localStorage.getItem('theme-site') || 'null'); }catch(e){}
  if(cache && cache.nom) appliquer(cache.nom, cache.message);

  fetch(SUPA_URL + '/rest/v1/agenda_config?id=eq.1&select=theme_site,theme_message', {
    headers: { apikey: SUPA_KEY, Authorization: 'Bearer ' + SUPA_KEY }
  }).then(function(r){ return r.json(); }).then(function(rows){
    var d = rows && rows[0] ? rows[0] : {};
    var nom = d.theme_site || 'aucun';
    var message = d.theme_message || '';
    try{ localStorage.setItem('theme-site', JSON.stringify({ nom: nom, message: message })); }catch(e){}
    var change = !cache || cache.nom !== nom || (cache.message || '') !== message;
    if(change && (appliqué || nom !== 'aucun')){ location.reload(); }
  }).catch(function(){});
})();
