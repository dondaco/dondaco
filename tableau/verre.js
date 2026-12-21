/* STUDIO OS · verre liquide (validé par Donda le 17/12/2026). À charger en fin de <body>, après verre.css.
   Réglages facultatifs, AVANT ce script :
     window.VERRE = {
       fonds:  'fonds/',        // dossier des 8 images (par défaut : dossier « fonds/ » à côté de verre.js)
       verre:  '.panneau,.carte', // éléments qui deviennent des fenêtres de verre (classe .verre)
       vivant: '.btn,.tuile',   // éléments cliquables qui bougent au survol et au clic (classe .vivant)
       theme:  'sombre',        // forcer le foncé (Studio OS) ; sinon il suit la classe « sombre » de <html>
       cascade: true            // apparition en cascade à l'ouverture
     };
   Le choix du fond est gardé sur l'appareil (localStorage « verre_fond »). */
(function(){
  if(window.__verre)return;window.__verre=1;
  var C=window.VERRE||{},H=document.documentElement,D=document;
  var FONDS=[["fond_halo","Halo"],["fond_grille","Grille"],["lave_floue","Lave floue"],["halo_bas","Halo bas"],["aura_verticale","Aura"],["prisme_effiloche","Prisme"],["marbre_ondule","Marbre"],["halo_haut_creme","Halo crème"],["creme_orange_grain","Crème grain"]];
  var KEY='verre_fond_v5';
  /* dossier des fonds : réglage, sinon à côté de ce script */
  var base=C.fonds;
  if(!base){var s=D.currentScript&&D.currentScript.getAttribute('src');base=(s&&s.indexOf('/')>-1?s.replace(/[^\/]*$/,''):'')+'fonds/'}
  if(base&&base.slice(-1)!=='/')base+='/';
  var url=function(n){return base+n+'.jpg'};
  /* grand écran en paysage : fonds 2560×1600 (« nom-l.jpg »), sinon les fonds 9:16 (Donda, 18/12 : pixelisés sur ordinateur) */
  var MQ=window.matchMedia?matchMedia('(min-width:900px) and (min-aspect-ratio:1/1)'):null;
  var urlFond=function(n){return base+n+(MQ&&MQ.matches?'-l':'')+'.jpg'};
  var sombre=function(){return H.classList.contains('sombre')||H.classList.contains('verre-sombre')};
  var lire=function(){try{var v=localStorage.getItem(KEY);return v==='lueur_grille'?'fond_grille':v}catch(e){return null}};
  var ecrire=function(v){try{localStorage.setItem(KEY,v)}catch(e){}};
  var connu=function(n){return FONDS.some(function(f){return f[0]===n})};

  if(C.theme==='sombre')H.classList.add('verre-sombre');
  H.classList.add('verre-on');

  /* DA de l'accueil (VERRE.da, Donda 18/12 : « on n'a pas du tout la même DA que sur la page d'accueil ») :
     le fond = celui de l'accueil tel quel (halo crème → orange → rouge, voile du haut, tache claire, grain), rien d'autre :
     ni voile, ni nuages, ni étoiles, ni sélecteur de fond. Images : fonds/fond-halo.jpg (+ -l.jpg sur grand écran). */
  var vig=null;
  if(C.da){
    var deco=D.createElement('div');deco.className='verre-decor vd-decor';deco.setAttribute('aria-hidden','true');
    deco.innerHTML='<div class="vd-halo"></div><div class="vd-blob"></div><div class="vd-grain"></div>';
    D.body.insertBefore(deco,D.body.firstChild);
    var fondEl=deco.firstChild;
    var poserHalo=function(){fondEl.style.backgroundImage='url('+urlFond('fond-halo')+')'};
    poserHalo();
    if(MQ){if(MQ.addEventListener)MQ.addEventListener('change',poserHalo);else if(MQ.addListener)MQ.addListener(poserHalo)}
  } else {
  /* décor : fond, voile, 3 nuages, étoiles */
    var deco=D.createElement('div');deco.className='verre-decor';deco.setAttribute('aria-hidden','true');
    var et='';for(var i=0;i<22;i++)et+='<span class="verre-etoile" style="left:'+((i*37)%100)+'vw;top:'+((i*53)%100)+'vh;animation-delay:'+((i%7)*.5)+'s"></span>';
    deco.innerHTML='<div id="verre-fond"></div><div class="verre-voile"></div><div class="verre-nuage verre-n1"></div><div class="verre-nuage verre-n2"></div><div class="verre-nuage verre-n3"></div>'+et;
    D.body.insertBefore(deco,D.body.firstChild);
    var fondEl=deco.firstChild;

    /* sélecteur de fond : pastille + 8 vignettes */
    var box=D.createElement('div');box.className='verre-choix';
    box.innerHTML='<button type="button" class="verre-pastille" aria-expanded="false" aria-controls="verre-vignettes" title="Changer le fond" aria-label="Changer le fond d\'écran"></button>'+
      '<div class="verre-vignettes verre" id="verre-vignettes" role="group" aria-label="Fonds d\'écran" hidden><p>Ton fond d\'écran</p>'+
      FONDS.map(function(f){return '<button type="button" data-f="'+f[0]+'" aria-pressed="false"><span>'+f[1]+'</span></button>'}).join('')+'</div>';
    D.body.appendChild(box);
    var past=box.firstChild,vigOk=false;vig=box.lastChild;
    function ouvrir(o){
      if(o&&!vigOk){vigOk=true;vig.querySelectorAll('button').forEach(function(b){b.style.backgroundImage='url('+url(b.dataset.f)+')'})}
      vig.hidden=!o;past.setAttribute('aria-expanded',String(o));
    }
    past.addEventListener('click',function(e){e.stopPropagation();ouvrir(vig.hidden)});
    vig.addEventListener('click',function(e){e.stopPropagation();var b=e.target.closest('button[data-f]');if(!b)return;ecrire(b.dataset.f);poser(b.dataset.f)});
    D.addEventListener('click',function(e){if(!vig.hidden&&!box.contains(e.target))ouvrir(false)});
    D.addEventListener('keydown',function(e){if(e.key==='Escape'&&!vig.hidden){ouvrir(false);past.focus()}});

    var actuel=null;
    function poser(n){
      if(!connu(n))n=sombre()?'fond_grille':'fond_halo';
      if(n!==actuel){var avant=actuel;actuel=n;var img=new Image();
        if(avant)fondEl.classList.add('charge'); /* fondu seulement quand on change de fond */
        var u=urlFond(n);
        img.onload=img.onerror=function(){if(actuel!==n)return;fondEl.style.backgroundImage='url('+u+')';fondEl.classList.remove('charge')};
        img.src=u;
        past.style.backgroundImage='url('+url(n)+')';
      }
      vig.querySelectorAll('button[data-f]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.f===n))});
    }
    poser(lire());
    /* fenêtre redimensionnée (portrait ↔ paysage) : on reprend la bonne taille de fond */
    if(MQ){var maj=function(){var n=actuel;actuel=null;poser(n)};if(MQ.addEventListener)MQ.addEventListener('change',maj);else if(MQ.addListener)MQ.addListener(maj)}
    /* sans choix gardé, le fond par défaut suit le thème (clair / foncé) */
    new MutationObserver(function(){if(!connu(lire()))poser(null)}).observe(H,{attributes:true,attributeFilter:['class']});
  }

  /* classes .verre / .vivant posées sur les éléments de la page, même ceux créés plus tard */
  var premier=true,attente=false;
  function marquer(){
    attente=false;var nouveaux=[];
    if(C.verre)D.querySelectorAll(C.verre).forEach(function(el){if(!el.classList.contains('verre')){el.classList.add('verre');nouveaux.push(el)}});
    if(C.vivant)D.querySelectorAll(C.vivant).forEach(function(el){if(!el.classList.contains('vivant'))el.classList.add('vivant')});
    if(premier){premier=false;
      if(C.cascade!==false&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)){
        var n=0,hV=innerHeight;
        D.querySelectorAll('.verre').forEach(function(el){
          if(el===vig||n>=14)return;var r=el.getBoundingClientRect();if(!r.height||r.top>hV)return;
          el.style.animationDelay=(.04+n*.06).toFixed(2)+'s';el.classList.add('verre-monte');n++;
          el.addEventListener('animationend',function f(e){if(e.target!==el)return;el.classList.remove('verre-monte');el.style.animationDelay='';el.removeEventListener('animationend',f)});
        });
      }
    }
  }
  /* DA « liste d'attente » (VERRE.da, 18/12) : titres Anton → Inter léger, Courier → Plex Mono, boutons en pilule, champs creusés.
     Rien n'est réécrit : seulement des classes (vd-*) et, pour les grands titres, une taille un peu plus petite (Inter est plus large qu'Anton). */
  if(C.da){
    H.classList.add('verre-da');
    if(!D.getElementById('verre-polices')){var lk=D.createElement('link');lk.id='verre-polices';lk.rel='stylesheet';
      lk.href='https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap';D.head.appendChild(lk)}
  }
  var GARDE='.verre-decor,.verre-choix'+(C.garder?','+C.garder:'');
  function da(){
    if(!C.da)return;
    var tag=function(sel,c){if(sel)D.querySelectorAll(sel).forEach(function(el){if(!el.closest(GARDE))el.classList.add(c)})};
    tag(C.cartes,'vd-carte');tag(C.boutons,'vd-go');tag(C.boutons2,'vd-pill');
    /* texte posé directement sur le fond (hors cartes) : brun sur le haut crème/orange du halo, crème sur le bas rouge (voir suivreFond) */
    D.body.querySelectorAll('h1,h2,h3,h4,p,li,label,small,figcaption,.vd-mono,.vd-titre').forEach(function(el){if(el.__vl)return;el.__vl=1;
      if(el.closest(GARDE+',.verre,.vd-carte,.mtdb,.mtdb-bas,.vd-plateau,button,a.vd-go,input,select,textarea'))return;
      /* seulement si rien n'est peint derrière (une boîte de la page avec son propre fond = pas « sur le halo ») */
      for(var a=el;a&&a!==D.body&&a!==H;a=a.parentElement){var c=getComputedStyle(a);
        if(c.backgroundImage!=='none'||!/^(transparent|rgba\(0, 0, 0, 0\))$/.test(c.backgroundColor))return;}
      el.classList.add('vd-libre')});
    /* bouton principal posé dans son plateau de verre, comme « Continuer » dans la barre de l'accueil (.bar.lg : 8 px autour, rayon 26) */
    D.querySelectorAll('.vd-go').forEach(function(b){
      if(b.closest(GARDE)||b.closest('.mtdb,.mtdb-bas')||(b.parentElement&&b.parentElement.classList.contains('vd-plateau')))return;
      var cs=getComputedStyle(b),p=D.createElement('span');p.className='vd-plateau';
      var bloc=/^(block|flex|grid|table|list-item)$/.test(cs.display)||cs.width===(b.parentElement?getComputedStyle(b.parentElement).width:'');
      p.style.display=bloc?'flex':'inline-flex';
      ['flex','alignSelf','justifySelf','gridColumn','gridRow','order','marginTop','marginRight','marginBottom','marginLeft'].forEach(function(k){if(cs[k])p.style[k]=cs[k]});
      if(cs.position==='absolute'||cs.position==='fixed'||cs.position==='sticky'||cs.display==='none'||b.hidden)return;
      b.parentNode.insertBefore(p,b);p.appendChild(b);b.classList.add('vd-dans-plateau');
    });
    tag('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=hidden]):not([type=button]):not([type=submit]),select,textarea','vd-champ');
    var a=[];D.body.querySelectorAll('*:not([data-vd])').forEach(function(el){
      if(el.closest(GARDE)||/^(SCRIPT|STYLE|SVG|svg|path|BR)$/.test(el.tagName))return;
      var cs=getComputedStyle(el),f=(cs.fontFamily.split(',')[0]||'').replace(/["']/g,'').trim().toLowerCase();
      var p=el.parentElement,pf=p?(getComputedStyle(p).fontFamily.split(',')[0]||'').replace(/["']/g,'').trim().toLowerCase():'';
      a.push([el,f,pf,parseFloat(cs.fontSize)]);
    });
    /* texte secondaire gris des pages dans les cartes → le brun atténué de l'accueil (rgba(42,20,6,.74)), lisible sur le verre au-dessus du rouge */
    var lum=function(c){return (.2126*c[0]+.7152*c[1]+.0722*c[2])/255};
    a.forEach(function(x){var el=x[0];if(!el.closest('.vd-carte,.verre,.mtdb-bas'))return;
      var c=(getComputedStyle(el).color.match(/[\d.]+/g)||[]).map(Number);if(c.length<3)return;
      var l=lum(c),sat=Math.max(c[0],c[1],c[2])-Math.min(c[0],c[1],c[2]);
      if(l>.12&&l<.62&&sat<70&&(c.length<4||c[3]>.3))el.classList.add('vd-dim')});
    a.forEach(function(x){var el=x[0];el.setAttribute('data-vd','');
      if(x[1]==='anton'){el.classList.add('vd-titre');
        if(x[2]!=='anton'&&!el.matches('button,a,.vd-go,.vd-pill')){
          /* grand titre = h1 de l'accueil (« Bienvenue. / Quel est ton prénom ? ») : Inter 400, 52 px max, brun foncé, mot en couleur → brun-olive */
          if(x[3]>=34)el.classList.add('vd-h1');
          else{el.style.setProperty('--vd-w',x[3]>=26?'300':'500');
            if(x[3]>=18)el.style.fontSize=(x[3]*.88).toFixed(1)+'px';}}
      } else if(x[1].indexOf('courier')===0){
        /* Courier : petites étiquettes → Plex Mono façon accueil (.lab : 11 px, très espacé, brun) ; vrai texte (phrases) → Inter (18/12) */
        var cs2=getComputedStyle(el),txt=(el.textContent||'').trim();
        if(x[3]>=13&&cs2.textTransform!=='uppercase'&&txt.length>60&&txt!==txt.toUpperCase()&&!el.matches('button,a,label,small,code,kbd'))el.classList.add('vd-texte');
        else if(!(x[2].indexOf('courier')===0&&el.parentElement.classList.contains('vd-mono'))){el.classList.add('vd-mono');
          var maj=cs2.textTransform==='uppercase'||(txt&&txt===txt.toUpperCase()&&/[A-Z]/.test(txt));
          if(maj){if(x[3]>11.5)el.style.fontSize='11px';el.classList.add('vd-lab')}
          else if(x[3]>13)el.style.fontSize='12.5px';
          /* couleur : l'ambre/orange des étiquettes → brun de l'accueil ; le rouge d'alerte (ex. « doit faire 100 ») reste */
          var c=(cs2.color.match(/[\d.]+/g)||[]).map(Number);
          if(c.length>=3&&!(c[0]>150&&c[1]<80))el.classList.add('vd-lab-c');}
      }
    });
  }
  /* texte hors cartes lisible partout : le fond de l'accueil est fixe et devient rouge foncé sous ~53 % de sa hauteur
     (mesuré sur fond-halo.jpg et -l.jpg : brun #2a1c10 lisible au-dessus, crème lisible en dessous).
     Chaque texte hors carte prend la couleur qui se lit à l'endroit de l'écran où il se trouve (classe vd-sur-rouge). */
  var suivreAttente=false;
  function suivreFond(){suivreAttente=false;
    var vw=innerWidth,vh=innerHeight,paysage=MQ&&MQ.matches,ratio=paysage?1600/2560:1600/900;
    var limite=.53*Math.max(vh,vw*ratio);
    D.querySelectorAll('.vd-libre').forEach(function(el){var r=el.getBoundingClientRect();if(!r.height)return;
      el.classList.toggle('vd-sur-rouge',(r.top+r.bottom)/2>limite)});
  }
  if(C.da){var suivre=function(){if(!suivreAttente){suivreAttente=true;requestAnimationFrame(suivreFond)}};
    addEventListener('scroll',suivre,{passive:true});addEventListener('resize',suivre);}
  var marquer0=marquer;marquer=function(){marquer0();da();if(C.da)suivreFond()};
  marquer();
  if(C.da&&!(C.verre||C.vivant))new MutationObserver(function(){if(!attente){attente=true;requestAnimationFrame(marquer)}}).observe(D.body,{childList:true,subtree:true});
  if(C.verre||C.vivant)new MutationObserver(function(){if(!attente){attente=true;requestAnimationFrame(marquer)}}).observe(D.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});

  /* reflet qui suit la souris + onde de lumière au clic */
  D.addEventListener('pointermove',function(e){var el=e.target.closest&&e.target.closest('.vivant');if(!el)return;
    var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
  D.addEventListener('pointerdown',function(e){var el=e.target.closest&&e.target.closest('.vivant');if(!el||el.disabled)return;
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    var r=el.getBoundingClientRect(),s=Math.max(r.width,r.height)*1.6;
    if(getComputedStyle(el).position==='static')el.style.position='relative';
    var w=D.createElement('span');w.className='verre-ondes';w.setAttribute('aria-hidden','true');
    var o=D.createElement('span');o.className='verre-onde';o.style.cssText='left:'+(e.clientX-r.left)+'px;top:'+(e.clientY-r.top)+'px;width:'+s+'px;height:'+s+'px';
    w.appendChild(o);el.appendChild(w);setTimeout(function(){w.remove()},650)},{passive:true});
})();
