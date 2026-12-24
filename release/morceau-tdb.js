/* STUDIO OS · « Un morceau de ton tableau de bord » (Donda, 18/12), le même sur tous les outils gratuits.
   En haut : un petit bout du tableau de bord (onglets des autres outils grisés « Premium »).
   Un clic sur ce bandeau fait défiler vers le bloc du bas qui explique : l'outil est gratuit et marche en entier ;
   la version complète (Premium) réunit tous les outils au même endroit, avec le suivi. Jamais d'idée d'« essai ».
   Réglages, AVANT ce script :
     window.MORCEAU = {
       onglet: 'Split sheet',     // l'onglet allumé (cet outil)
       haut:   '.w',              // le bandeau se place au début de cet élément (sinon au début de <body>)
       bas:    '.w',              // le bloc du bas se place à la fin de cet élément…
       avant:  '#labcta',         // …ou juste AVANT cet élément (pages qui ont déjà l'aperçu des 4 étapes)
       apercu: true,              // aperçu des 4 étapes (lu dans etapes.js) + bouton ; false si la page l'a déjà
       plus:   '#mtdb-plus'       // ce que cet outil ajoute (bloc de la page déplacé ici, après la phrase Premium) : un seul cadre en bas (Donda 19/12)
     };
   Publié à côté de la page avec morceau-tdb.css et etapes.js. Ne s'affiche pas dans le tableau de bord (window.IN_TDB). */
(function(){
  if(window.__morceau||window.IN_TDB)return;window.__morceau=1;
  var C=window.MORCEAU||{},D=document;
  var ONGLETS=['Accueil','Le Labo','Guide EQ','Planning de posts','Checklists','Split sheet','500 premiers euros','Budget','Contrats','Pitch de marque'];
  var esc=function(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var q=function(s){return s?D.querySelector(s):null};

  /* bandeau du haut */
  var haut=D.createElement('a');haut.className='mtdb';haut.href='#tdb-complet';
  haut.setAttribute('aria-label','Ceci est un morceau de ton tableau de bord. Voir la version complète en bas de page.');
  haut.innerHTML='<span class="mtdb-l1"><span class="mtdb-logo" aria-hidden="true">D<sup>+</sup></span><span class="mtdb-nom">Ton tableau de bord</span>'+
    '<span class="mtdb-plus">Version complète ↓</span></span>'+
    '<span class="mtdb-tabs" aria-hidden="true">'+ONGLETS.map(function(o){return '<span class="'+(o===C.onglet?'on':'lock')+'">'+esc(o)+'</span>'}).join('')+'</span>'+
    '<span class="mtdb-msg">Ceci est un morceau de ton tableau de bord.</span>';
  var h=q(C.haut);if(h)h.insertBefore(haut,h.firstChild);else D.body.insertBefore(haut,D.body.firstChild);
  /* l'onglet allumé visible dans la barre qui défile */
  var on=haut.querySelector('.mtdb-tabs .on');if(on){var tb=on.parentNode,r=on.offsetLeft-tb.offsetLeft+on.offsetWidth+40-tb.clientWidth;if(r>0)tb.scrollLeft=r}

  /* bloc du bas */
  var bas=D.createElement('section');bas.className='mtdb-bas';bas.id='tdb-complet';bas.setAttribute('aria-labelledby','mtdb-t');
  bas.innerHTML='<p class="mtdb-k">&gt; TON TABLEAU DE BORD</p>'+
    '<h2 id="mtdb-t">Cet outil est gratuit, en entier.</h2>'+
    '<p>Tu as entre les mains un morceau de ton tableau de bord : il marche en entier, sans compte.</p>'+
    '<p>La version complète (Premium) réunit tous les outils au même endroit, avec le suivi : ta progression gardée d’une fois à l’autre, et la prochaine chose à faire à ton étape.</p>'+
    (C.apercu===false?'':
    '<p class="mtdb-hint">Le parcours en 4 étapes, dans la DONDA<sup>+</sup> Skool : touche une étape pour voir ce qu’on y fait.</p>'+
    '<div class="mtdb-trk" role="tablist" aria-label="Les 4 étapes"></div><div class="mtdb-stg" role="tabpanel"></div>'+
    '')+
    /* Donda 21/12 : le bas des outils mène à la page d'accueil (inscription au live), plus à la page À propos */
    (C.apercu===false&&C.avant!=='#labcta'?'':'<a class="mtdb-cta" href="https://dondaco.github.io/dondaco/acces/" target="_blank" rel="noopener"><span>Recevoir ton invitation gratuite</span></a>');
  var pl=q(C.plus);if(pl){pl.classList.remove('win');pl.classList.add('mtdb-pl');var ps=bas.querySelectorAll('p')[2];ps.parentNode.insertBefore(pl,ps.nextSibling)}
  var av=q(C.avant),b=q(C.bas);
  if(av)av.parentNode.insertBefore(bas,av);else if(b)b.appendChild(bas);else D.body.appendChild(bas);

  /* défilement doux vers le bloc du bas */
  haut.addEventListener('click',function(e){e.preventDefault();
    var r=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
    bas.scrollIntoView({behavior:r?'auto':'smooth',block:'start'});
    bas.classList.remove('mtdb-vu');void bas.offsetWidth;bas.classList.add('mtdb-vu');
    try{history.replaceState(null,'','#tdb-complet')}catch(x){}});

  /* aperçu des 4 étapes (etapes.js) */
  if(C.apercu===false)return;
  function rendre(){
    var ET=window.ETAPES||[],trk=bas.querySelector('.mtdb-trk'),stg=bas.querySelector('.mtdb-stg'),sel=0;
    if(!ET.length){trk.hidden=stg.hidden=true;bas.querySelector('.mtdb-hint').hidden=true;return}
    function dessiner(){
      trk.innerHTML=ET.map(function(e,i){return '<button type="button" role="tab" aria-selected="'+(i===sel)+'"'+(i===sel?' class="on"':'')+' data-i="'+i+'"><b>'+esc(e.name)+'</b><span>'+esc(e.goal||'')+'</span></button>'}).join('');
      var e=ET[sel];
      stg.innerHTML='<ul>'+(e.items||[]).map(function(it){return '<li><span>'+esc(it.t)+'</span>'+(it.hint?'<small>'+esc(it.hint)+'</small>':'')+'</li>'}).join('')+'</ul>';
    }
    trk.addEventListener('click',function(ev){var bt=ev.target.closest('button[data-i]');if(!bt)return;sel=+bt.dataset.i;dessiner();var n=trk.querySelector('[data-i="'+sel+'"]');if(n)n.focus()});
    dessiner();
  }
  if(window.ETAPES)rendre();
  else{var s=D.createElement('script');s.src='etapes.js';s.onload=s.onerror=rendre;D.body.appendChild(s)}
})();
