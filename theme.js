/* ============================================================
   THÈME SAISONNIER — technikhome.fr
   Le thème se choisit dans CR-Tech : Paramètres → 🎨 Thème du site.
   Ce fichier lit ce réglage (agenda_config) et applique le thème.
   ============================================================ */
(function(){
  var SUPA_URL = 'https://gzrqkapwjwlwkvwtykfi.supabase.co';
  var SUPA_KEY = 'sb_publishable_EKs2eR3Du9MYSnUgeTFtBQ_vnOOFqHt';
  var THEMES = {
    noel:      { blue:'#b3261e', light:'#e0605a', orange:'#f2c14e', msg:'🎄 Joyeuses fêtes de fin d\'année ! L\'équipe Technik-Home vous souhaite de belles fêtes.', flocons:'❄', bandeau:'#7f1d1d' },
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
      + '#theme-bandeau{position:fixed;left:50%;bottom:0.8rem;transform:translateX(-50%);z-index:90;width:max-content;max-width:min(92vw,560px);background:' + t.bandeau + ';color:#fff;text-align:center;font-size:0.82rem;padding:0.5rem 2.4rem 0.5rem 1rem;line-height:1.35;font-family:inherit;border-radius:999px;box-shadow:0 4px 16px rgba(0,0,0,0.35);}'
      + '#theme-bandeau button{position:absolute;right:0.7rem;top:50%;transform:translateY(-50%);background:none;border:none;color:#fff;font-size:1rem;cursor:pointer;opacity:0.7;padding:0.2rem 0.4rem;}'
      + '.theme-flocon{position:fixed;top:-2rem;z-index:5;pointer-events:none;opacity:0.55;user-select:none;animation:theme-chute linear infinite;}'
      + '@keyframes theme-chute{to{transform:translateY(110vh) rotate(180deg);}}'
      + '@media (prefers-reduced-motion:reduce){.theme-flocon{display:none;}}';
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    function init(){
      // 2) Message discret en bas de page, au-dessus du contenu (fermable pour la visite en cours) — ne gêne ni l'en-tête ni la bannière de fermeture
      if(!sessionStorage.getItem('theme-bandeau-ferme')){
        var b = document.createElement('div');
        b.id = 'theme-bandeau';
        b.textContent = t.msg;
        var x = document.createElement('button');
        x.type = 'button'; x.setAttribute('aria-label', 'Fermer'); x.textContent = '✕';
        x.onclick = function(){ b.remove(); try{ sessionStorage.setItem('theme-bandeau-ferme', '1'); }catch(e){} };
        b.appendChild(x);
        document.body.appendChild(b);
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
