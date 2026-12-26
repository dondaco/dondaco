/* Visite guidée de la première visite (Donda, 26/12 : « le tableau de bord en fond, tu cliques et ça t'illumine les parties »).
   Page normale : ouvre par-dessus une copie d'exemple du tableau (iframe « visite »). Cette copie a une mémoire à elle (script en tête de index.html) :
   rien n'est lu ni écrit dans la progression du membre. Si elle ne s'ouvre pas en 6 s, la carte de texte « Comment lire ton tableau » reste. */
(function(){
const q=s=>document.querySelector(s);
if(!window.VISITE){
 let cadre=null,garde=0,avant=null;
 const range=()=>{clearTimeout(garde);if(cadre)cadre.remove();cadre=null;document.body.classList.remove('vg-attend','vg-la');const w=q('.wrap');if(w)w.inert=false};
 window.visiteOuvre=()=>{range();avant=document.activeElement;document.body.classList.add('vg-attend');
  let nom='';try{nom=((typeof profil!=='undefined'&&profil&&profil.nom)||(typeof acctName!=='undefined'&&acctName)||'').trim().split(/\s+/)[0]||''}catch(e){}
  cadre=document.createElement('iframe');cadre.className='vg-cadre';cadre.name='visite:'+encodeURIComponent(nom);cadre.title='Visite guidée de ton tableau de bord';cadre.src='index.html';document.body.appendChild(cadre);
  garde=setTimeout(range,6000)};
 window.visiteFerme=range;
 addEventListener('message',e=>{if(!cadre||e.source!==cadre.contentWindow||!e.data)return;
  if(e.data.visite==='prete'){clearTimeout(garde);document.body.classList.remove('vg-attend');document.body.classList.add('vg-la');const w=q('.wrap');if(w)w.inert=true;cadre.focus()}
  if(e.data.visite==='fin'){range();q('#tutoOk').click();if(avant&&avant.id==='tutoBtn2')avant.focus()}});
 if(q('#tuto')&&!q('#tuto').hidden)visiteOuvre();
 return;
}
/* ===== dans la copie d'exemple ===== */
const grand=()=>innerWidth>=1000,doux=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PAS=[
 {c:()=>grand()?'#hTask':'#hTask2',t:'Ta prochaine étape',x:'Une seule chose à faire, toujours en haut. Tu cliques dessus et tu y es.'},
 {c:()=>'#wsteps',t:'Ta semaine',x:'Un objectif, 4 petites étapes. Tu les coches dans l\'ordre que tu veux.',essai:'Essaie : coche une case.',fait:'Voilà, c\'est tout ce que t\'as à faire. Tes points montent tout seuls.'},
 {c:()=>'#actv',t:'Ton calendrier',x:'Chaque jour où tu avances, une case s\'allume.'},
 {c:()=>grand()?'#haut .apath':'#track',t:'Ton parcours',x:'4 étapes, de ta première démo à tes premiers euros. Elles s\'ouvrent une par une.'},
 {p:'outils',c:()=>grand()?'#cote':'#dock',t:'Tes pages et tes outils',x:'Tout est dans ce menu, et tes outils gardent ce que tu fais. Un cadenas ? Touche-le : on te dit comment l\'ouvrir.'}];
let n=0,coche=false,tard=0;
const lum=document.createElement('div');lum.className='vg-lum';
const bul=document.createElement('section');bul.className='vg-bul';bul.setAttribute('role','dialog');bul.setAttribute('aria-label','Visite guidée');
bul.innerHTML='<div class="vg-h"><span class="vg-k">Exemple</span><button type="button" class="vg-x">Passer</button></div><h2 tabindex="-1"></h2><p class="vg-t" aria-live="polite"></p><p class="vg-e"></p><div class="vg-b"><div class="vg-pts"></div><button type="button" class="vg-r">Retour</button><button type="button" class="vg-s">Suivant</button></div>';
const b=s=>bul.querySelector(s);
PAS.forEach((p,i)=>{const d=document.createElement('button');d.type='button';d.setAttribute('aria-label',(i+1)+'. '+p.t);d.onclick=()=>va(i);b('.vg-pts').appendChild(d)});
document.body.append(lum,bul);
const fin=()=>parent.postMessage({visite:'fin'},'*');
function pose(){
 const e=q(PAS[n].c());if(!e)return;let r=e.getBoundingClientRect();const H=innerHeight,W=innerWidth,m=10,g=16,bh=bul.offsetHeight,bw=bul.offsetWidth;
 let x=Math.max(6,r.left-m),y=Math.max(6,r.top-m),x2=Math.min(W-6,r.right+m),y2=Math.min(H-6,r.bottom+m),bx,by;
 if(W-x2>bw+2*g&&x2-x<W*.4&&y2-y>H*.5){bx=x2+g;by=Math.min(H-bh-g,Math.max(g,H*.3))} /* colonne : la bulle à côté */
 else{bx=Math.min(W-bw-12,Math.max(12,x));
  if(H-y2>bh+g+8)by=y2+g;else if(y>bh+g+8)by=y-bh-g;else{by=H-bh-12;y2=Math.min(y2,by-g)}}
 lum.style.cssText=`left:${x}px;top:${y}px;width:${x2-x}px;height:${Math.max(40,y2-y)}px`;bul.style.left=bx+'px';bul.style.top=by+'px';
}
function va(i){
 n=Math.max(0,Math.min(PAS.length-1,i));const p=PAS[n];goPage(p.p||'accueil');
 b('h2').textContent=p.t;const f=p.essai&&coche;b('.vg-t').textContent=f?p.fait:p.x;b('.vg-e').textContent=f?'':p.essai||'';b('.vg-e').hidden=!b('.vg-e').textContent;
 b('.vg-r').hidden=!n;b('.vg-s').textContent=n===PAS.length-1?'C\'est parti':'Suivant';b('.vg-x').hidden=n===PAS.length-1;
 bul.querySelectorAll('.vg-pts button').forEach((d,k)=>d.setAttribute('aria-current',k===n?'step':'false'));
 document.body.classList.toggle('vg-essai',!!p.essai&&!coche);
 const e=q(p.c());if(e&&!p.p){const r=e.getBoundingClientRect(),place=innerHeight-bul.offsetHeight-60;window.scrollTo(0,Math.max(0,scrollY+r.top-Math.max(24,(place-r.height)/2)))}
 pose();requestAnimationFrame(pose);clearTimeout(tard);tard=setTimeout(pose,250);b('h2').focus({preventScroll:true});
}
b('.vg-s').onclick=()=>n===PAS.length-1?fin():va(n+1);b('.vg-r').onclick=()=>va(n-1);b('.vg-x').onclick=fin;
/* derrière, rien ne se clique, sauf une case de la semaine quand on la propose */
['click','pointerdown','submit'].forEach(t=>addEventListener(t,e=>{if(bul.contains(e.target))return;
 const c=e.target.closest&&e.target.closest('.wck');if(c&&PAS[n].essai&&!coche&&c.getAttribute('aria-checked')!=='true'&&c.getAttribute('aria-pressed')!=='true'){if(t==='click'){coche=true;setTimeout(()=>{va(n)},60)}return}
 e.preventDefault();e.stopImmediatePropagation()},true));
addEventListener('keydown',e=>{if(e.key==='Escape')return fin();if(e.key==='ArrowRight'&&n<PAS.length-1)return va(n+1);if(e.key==='ArrowLeft')return va(n-1);
 if(e.key==='Tab'){const l=[...bul.querySelectorAll('button')].filter(x=>x.offsetWidth),i=l.indexOf(document.activeElement);e.preventDefault();l[(i+(e.shiftKey?-1:1)+l.length)%l.length].focus()}},true);
addEventListener('resize',()=>va(n));
const pret=()=>{va(0);requestAnimationFrame(()=>{document.body.classList.add('vg-on');parent.postMessage({visite:'prete'},'*')})};
const go=()=>{(document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).then(()=>setTimeout(pret,80))};
document.readyState==='complete'?go():addEventListener('load',go);
})();
