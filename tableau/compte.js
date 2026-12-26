/* Compte du membre (Donda, 21/12) : connexion par e-mail + code, progression gardée sur le serveur (livrables/liste-attente/serveur/membres.js).
   Actif seulement sur dondaco.github.io. Ailleurs (aperçu claude.ai, fichier ouvert), COMPTE.actif = false et rien ne change.
   Chargé dans <head> : sans session, l'écran de connexion passe avant le tableau.

   Règle de fusion : on garde « base », le dernier état connu du serveur, et on compare trois versions (base, appareil, serveur).
   Ce qui n'a changé que d'un côté l'emporte ; si les deux ont changé, on réunit. Un état vide n'efface donc jamais une progression,
   et une case décochée reste décochée. Le serveur refuse tout enregistrement fait à partir d'une version dépassée. */
(function(G){
/* ===== fusion (sans page ni réseau : testée par tests/fusion.test.mjs) ===== */
const objet=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const vide=x=>x==null||x===''||(typeof x==='object'&&!Object.keys(x).length);
/* enlève le vide (null, '', {}, []) et range les clés : deux états égaux donnent le même texte */
function net(x){
 if(Array.isArray(x))return x.map(net);
 if(!objet(x))return x;
 const o={};Object.keys(x).sort().forEach(k=>{const v=net(x[k]);if(!vide(v))o[k]=v});return o;
}
const egal=(a,b)=>a===b||JSON.stringify(net(a))===JSON.stringify(net(b));
function liste(b,l,r){
 const cles=t=>{const vus={};return (Array.isArray(t)?t:[]).map(x=>{const k=objet(x)&&x.id!=null?'id:'+x.id:JSON.stringify(net(x));vus[k]=(vus[k]||0)+1;return [k+'#'+vus[k],x]})};
 const B=new Set(cles(b).map(e=>e[0])),L=new Map(cles(l)),R=new Map(cles(r)),out=[];
 R.forEach((x,k)=>{if(L.has(k)||!B.has(k))out.push(x)});
 L.forEach((x,k)=>{if(!R.has(k)&&!B.has(k))out.push(x)});
 return out;
}
function fus(b,l,r,ch,recent){
 if(egal(l,r))return l;
 if(egal(l,b)||(vide(l)&&vide(b)))return r;
 if(egal(r,b)||(vide(r)&&vide(b)))return l;
 const p=ch.join('.');
 /* effacé d'un côté, modifié de l'autre : un texte reste ; dans un groupe ou une liste, seul ce qui a bougé reste */
 if(vide(l)){if(typeof r!=='object'||p==='fol')return r;l=Array.isArray(r)?[]:{}}
 if(vide(r)){if(typeof l!=='object'||p==='fol')return l;r=Array.isArray(l)?[]:{}}
 if(p==='fol')return String(l.d||'')>=String(r.d||'')?l:r;
 if(p==='pts'){ /* semaine du classement : la plus récente, avec comme départ le plus haut total déjà connu */
  const o=objets(b,l,r,ch,recent),wl=String(l.wk||''),wr=String(r.wk||''),nv=wl>wr?l:r,vx=wl>wr?r:l;
  o.wk=nv.wk;o.base=wl===wr?(r.base??l.base):Math.max(Number(nv.base)||0,Number(vx.lastPts)||0);return o;
 }
 if(objet(l)&&objet(r))return objets(b,l,r,ch,recent);
 if(Array.isArray(l)&&Array.isArray(r))return liste(b,l,r);
 if(typeof l==='boolean'&&typeof r==='boolean')return l||r;
 if(/^(checks|d4\.s)\./.test(p))return String(l)<String(r)?l:r; /* la première fois que c'était fait */
 if(/^d4\.days\.|^pts\.(winPts|lastPts)$/.test(p))return Math.max(Number(l)||0,Number(r)||0);
 return recent==='l'?l:r;
}
function objets(b,l,r,ch,recent){
 const o={},B=objet(b)?b:{};
 new Set([...Object.keys(l),...Object.keys(r)]).forEach(k=>{const v=fus(B[k],l[k],r[k],ch.concat(k),recent);if(!vide(v))o[k]=v});
 return o;
}
/* base = dernier état commun, l = appareil, r = serveur, recent = 'l' ou 'r' (qui a bougé en dernier, seulement pour un texte changé des deux côtés) */
const fusion=(b,l,r,recent)=>net(fus(net(b||{}),net(l||{}),net(r||{}),[],recent)||{});

/* deux listes gardées à deux endroits (devis, anciens montants) : tout est réuni ; pour un même devis, le plus récent */
function reunir(a,b){
 if(Array.isArray(a)&&Array.isArray(b)){const d=new Map(a.filter(x=>objet(x)&&x.id!=null).map(x=>[x.id,x]));
  return liste([],a,b).map(x=>{const y=objet(x)&&d.get(x.id);return y&&String(y.date||'')>String(x.date||'')?y:x}).sort((x,y)=>String((y||{}).date||'').localeCompare(String((x||{}).date||'')))}
 if(objet(a)&&objet(b)){const o={...a};Object.keys(b).forEach(k=>{if(!vide(b[k]))o[k]=b[k]});return o}
}

const C=G.COMPTE={reunir,actif:false,fusion,egal,net,vide,change(){},ferme:()=>false};
if(typeof document==='undefined')return;

/* ===== où on est ===== */
let API='';
if(location.hostname==='dondaco.github.io')API='https://donda-liste.dacruzr2011.workers.dev';
else if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)){ /* tests en local : serveur choisi à la main, jamais ailleurs que sur ce Mac */
 try{const t=localStorage.getItem('sos_api_test')||'';if(/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(t))API=t}catch(e){}
}
if(!API||G.VISITE)return; /* VISITE : la copie d'exemple de la visite guidée n'a pas de compte */
C.actif=true;

const CLE='sos_compte'; /* {jeton, moi, v, base, maj, geste} ; geste = le membre a changé quelque chose depuis le dernier enregistrement */
const ETAT=['sos_checks','sos_defis4','sos_followers','sos_pf','sos_points'];
const OUTILS=['guide500-v2','planposts','prerelease','checklist-release','split-sheets','pitch_marque'];
const LOCAUX=['sos_profil','sos_devis','sos_money']; /* contrats et devis (coordonnées de clients) : jamais envoyés, rangés à part à la déconnexion */
C.ETAT=ETAT;C.OUTILS=OUTILS;
const lit=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const ecrit=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v));return true}catch(e){return false}};
/* v et base sont propres à CHAQUE onglet (24/12) : avec le « base » d'un autre onglet, une case pas encore reçue ici passait pour décochée */
let suivi=null;
const meta=()=>{const m=lit(CLE)||{};return suivi&&m.jeton?{...m,...suivi}:m};
const suivre=m=>{suivi={v:m.v||0,base:m.base||{}}};
const metaPlus=o=>{const m={...meta(),...o};if(m.jeton)suivre(m);return ecrit(CLE,m)};
const $=s=>document.querySelector(s);
const porte=on=>document.documentElement.classList.toggle('cx-on',on);
porte(!meta().jeton);if(meta().jeton)suivre(meta());
const brut=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
/* mémoire de l'appareil effacée en partie : ce qui manque n'a pas été décoché, on repart de zéro et on réunit (avant que la page n'écrive) */
if(meta().v&&ETAT.some(k=>brut(k)===null))metaPlus({v:0,base:{},geste:false});

async function api(methode,route,corps){
 const txt=corps===undefined?undefined:JSON.stringify(corps),j=meta().jeton;
 const r=await fetch(API+'/membre'+route,{method:methode,headers:{...(txt?{'Content-Type':'application/json'}:{}),...(j?{Authorization:'Bearer '+j}:{})},body:txt,
  keepalive:!!txt&&txt.length<20000,signal:AbortSignal.timeout(20000)});
 const d=await r.json();d._s=r.status;return d;
}

/* ===== enregistrement ===== */
let h=null,frais=false,encours=null,encore=false,minuteur=null,attend=0,ferme=false;
const DIT={ok:'Enregistré',va:'Enregistrement…',lit:'On récupère ta progression…',hors:'Hors ligne, gardé sur ton appareil',ici:'Gardé sur ton appareil',refus:'Pas pu enregistrer en ligne. Tout reste sur ton appareil. Si ça dure, préviens Donda.',pause:'Beaucoup de changements d\'un coup. Gardé sur ton appareil, on réessaie dans 5 minutes.',place:'Plus de place sur cet appareil. Garde cette page ouverte et libère de la place.',gros:'Trop de contenu pour l\'enregistrer. Tout reste sur ton appareil.'};
const statut=s=>h&&h.statut(DIT[s],s);

/* reçoit l'état du serveur et le réunit avec celui de l'appareil. Tout se fait d'un coup, sans attente au milieu. */
function integrer(r){
 const m=meta(),loin=r.data||{};
 /* serveur neuf ou revenu en arrière : ce qui manque là-bas n'a pas été effacé exprès, on réunit tout */
 const base=(r.v===0||r.v<(m.v||0)||r._s===422)?{}:(m.base||{});
 /* progression effacée par le membre depuis la dernière visite de cet appareil : l'effacement gagne, l'ancienne copie ne revient pas */
 const efface=(m.v||0)>0&&(r.ev||0)>m.v;
 const ici=h.lire(),out=efface?net(loin):fusion(base,ici,loin,(m.maj||'')>(r.maj||'')?'l':'r');
 const garde=egal(out,ici)||h.poser(out);
 /* appareil plein : on n'avance ni « v » ni « base », sinon ce qui n'a pas pu s'écrire ici passerait pour effacé */
 if(!garde)return false;
 metaPlus({v:r.v,base:net(loin),...(r._s===422||efface?{geste:false}:{}),...(r.moi?{moi:{...m.moi,...r.moi}}:{})});
 return true;
}
const nCases=e=>Object.keys(e.checks||{}).length+Object.keys((e.d4||{}).s||{}).length;
/* rend : ok | attente (un outil est ouvert, on ne change rien sous les doigts) | session | gros | trop ; lance une erreur si le réseau ne répond pas */
async function tour(){
 for(let i=0;i<8;i++){
  if(ferme||!meta().jeton)return 'session';
  if(!frais){
   statut('lit');const r=await api('GET','/progres');if(ferme)return 'session';
   if(r._s===401)return 'session';if(!r.ok)throw new Error('serveur');
   if(r.v!==meta().v||!r.v){if(!h.libre())return 'attente';if(!integrer(r))return 'place'} /* même version : rien de neuf à réunir */
   frais=true;
   if(r.moi){metaPlus({moi:{...meta().moi,...r.moi}});h.valide(r.moi.valide)} /* une étape ouverte par Donda arrive même si la progression n'a pas bougé */
  }
  const e=h.lire(),m=meta();if(egal(e,m.base))return 'ok';
  statut('va');const r=await api('PUT','/progres',{v:m.v||0,data:e,...(!nCases(e)&&m.geste?{vide:true}:{})});if(ferme)return 'session';
  if(r.ok){metaPlus({v:r.v,base:e,...(meta().maj===m.maj?{geste:false}:{})});continue}
  if(r._s===401)return 'session';
  if(r._s===409||r._s===422){if(!h.libre()){frais=false;return 'attente'}if(!integrer(r))return 'place';continue}
  if(r._s===413)return 'gros';if(r._s===400)return 'refus';if(r._s===429)return 'pause';
  throw new Error('serveur');
 }
 return 'trop';
}
const verrou=f=>navigator.locks?navigator.locks.request('sos_compte',f):f(); /* un seul onglet enregistre à la fois */
function synchro(){
 clearTimeout(minuteur);minuteur=null;
 if(!h||ferme||!meta().jeton)return Promise.resolve('session');
 if(encours){encore=true;return encours}
 encours=(async()=>{
  let r;try{r=await verrou(tour)}catch(e){r='hors'}
  encours=null;
  if(ferme)return r;
  if(r==='session'){metaPlus({jeton:undefined});h.fermerOutil();ecran('Reconnecte-toi. Ta progression est gardée sur cet appareil.');return r}
  if(r==='hors'||r==='trop'){statut(navigator.onLine===false||r==='hors'?'hors':'ici');attend=Math.min(300,attend?attend*2:5);minuteur=setTimeout(synchro,attend*1000)}
  else if(r==='pause'||r==='place'){statut(r);minuteur=setTimeout(synchro,300000)}
  else{attend=0;statut(r==='attente'?'ici':r)}
  if(encore){encore=false;if(r==='ok')bientot()}
  return r;
 })();
 return encours;
}
const bientot=(ms=1000)=>{clearTimeout(minuteur);minuteur=setTimeout(synchro,ms)};
/* appelé à chaque changement ; geste = true quand c'est le membre qui vient de faire quelque chose */
C.change=geste=>{if(!h||ferme||!meta().jeton)return;if(geste)metaPlus({maj:new Date().toISOString(),geste:true});if(!encours&&!egal(h.lire(),meta().base))statut(attend?'hors':'va');bientot()};
C.synchro=()=>{frais=false;return synchro()};
C.ferme=()=>ferme||!localStorage.getItem(CLE); /* vrai = ne plus rien écrire sur l'appareil (déconnexion, ou pas encore connecté) */
const reste=()=>!egal(h.lire(),meta().base||{}); /* quelque chose n'est pas encore sur le serveur */

/* ===== changer de personne sur le même appareil : jamais de mélange ===== */
const TOUT=[...ETAT,...OUTILS,...LOCAUX],cleGarde=id=>'sos_garde_'+id;
/* deux textes gardés pour la même clé → un seul ; null si on ne sait pas les réunir */
const joindre=(a,b)=>{try{const x=reunir(JSON.parse(a),JSON.parse(b));return x===undefined?null:JSON.stringify(x)}catch(e){return null}};
function ranger(tout){ /* met de côté ce qui n'est pas sur le serveur, au nom de son propriétaire ; rend false si l'appareil est plein */
 const m=meta(),id=m.moi&&m.moi.id;if(!id)return true;
 const vieux=lit(cleGarde(id))||{},k={...(vieux.k||{})};
 (tout?TOUT:LOCAUX).forEach(c=>{const v=brut(c);if(v!==null)k[c]=LOCAUX.includes(c)&&k[c]&&joindre(k[c],v)||v});
 return !Object.keys(k).length||ecrit(cleGarde(id),{...vieux,k,...(tout?{v:m.v,base:m.base,maj:m.maj}:{})});
}
const vider=()=>TOUT.forEach(k=>ecrit(k,null));
/* remet ce qui était de côté ; n'enlève de la garde que ce qui est vraiment revenu. Rend false si la progression n'a pas pu revenir. */
function remettre(id){
 const g=lit(cleGarde(id));if(!g)return null;
 const k={...(g.k||{})},suivi=[...ETAT,...OUTILS],avant={};suivi.forEach(c=>{avant[c]=brut(c)});
 const ok=suivi.every(c=>!(c in k)||ecrit(c,k[c]));
 if(ok)suivi.forEach(c=>{delete k[c]});else suivi.forEach(c=>ecrit(c,avant[c]));
 LOCAUX.forEach(c=>{if(!(c in k))return;const ici=brut(c),t=ici===null?k[c]:joindre(k[c],ici);if(t!==null&&ecrit(c,t))delete k[c]});
 return {ok,base:g.base,v:g.v,maj:g.maj,suivi:'base' in g,fini(){Object.keys(k).length?ecrit(cleGarde(id),ok?{k}:{...g,k}):ecrit(cleGarde(id),null)}};
}
function installer(r){ /* après un code juste ; rend false si l'appareil est plein (rien n'est effacé) */
 const m=meta(),avant=m.moi&&m.moi.id;let base=m.base,v=m.v,maj=m.maj,geste=m.geste,sans={},g=null;
 if(avant!==r.moi.id){
  if(avant){if(!ranger(true))return false;vider();base=undefined;v=0;maj='';geste=false}
  else if(lit(cleGarde(r.moi.id)))sans=h.lire(); /* progression faite avant d'avoir un compte */
  g=remettre(r.moi.id);if(g&&g.ok&&g.suivi){base=g.base;v=g.v;maj=g.maj}
 }
 if(!ecrit(CLE,{jeton:r.jeton,moi:r.moi,v:v||0,base:base||{},maj:maj||'',geste:!!geste})){if(avant&&avant!==r.moi.id)vider();return false}
 suivre({v,base});if(g)g.fini();
 h.recharger();
 frais=integrer(r);
 if(!vide(sans))h.poser(fusion({},sans,h.lire(),'r'));
 h.valide(r.moi.valide);
 return true;
}
const PLACE='Il n\'y a plus de place sur cet appareil. Rien n\'a été effacé. Libère de la place et réessaie.';
/* rend un message si on n'est pas sorti ; sinon la page repart de zéro sur l'écran de connexion */
C.sortir=async partout=>{
 await Promise.race([synchro(),new Promise(r=>setTimeout(r,8000))]);if(!meta().jeton)return ''; /* session déjà fermée : l'écran de connexion est là */
 const id=(meta().moi||{}).id,vieux=brut(cleGarde(id));ferme=true;
 const rate=t=>{ecrit(cleGarde(id),vieux);ferme=false;bientot();return t};
 if(!ranger(reste()))return rate(PLACE);
 let r;try{r=await api('POST','/sortir',{partout:!!partout})}catch(e){r={}}
 if(partout&&!r.ok)return rate('Pas de connexion, réessaie. Tes appareils sont encore connectés.');
 ecrit(CLE,null);vider();location.reload();return null;
};
C.effacer=async()=>{
 if(encours)await encours;ferme=true;let r;try{r=await api('POST','/effacer',{oui:true})}catch(e){r={}}
 if(!r.ok){ferme=false;bientot();return 'Pas de connexion, réessaie. Rien n\'a été effacé.'}
 const id=(meta().moi||{}).id;ecrit(CLE,null);vider();ecrit(cleGarde(id),null);ecrit('sos_v4_ui',null);location.reload();return null;
};

/* ===== écran de connexion ===== */
const MSG={email:'Cette adresse ne semble pas valide.',trop:'Trop d\'essais. Réessaie dans une heure.',plein:'Trop de demandes aujourd\'hui. Réessaie demain.',expire:'Ce code a expiré. Demande-en un nouveau.',essais:'Trop d\'essais avec ce code. Demande-en un nouveau.',code:'Ce n\'est pas le bon code.',reseau:'Pas de connexion. Vérifie ton réseau et réessaie.',serveur:'Petit souci de notre côté. Réessaie dans un instant.'};
let adresse='',demande='',occupe=false,renvoi=null;
const erreur=t=>{$('#cxErr').textContent=t||''};
const cases=()=>[...document.querySelectorAll('#cxCode input')];
function etape(n){
 $('#cx1').hidden=n!==1;$('#cx2').hidden=n!==2;erreur('');
 $('#cxT').textContent=n===1?'Ouvre ton tableau.':'Tes 6 chiffres.';
 if(n===2){$('#cxAdr').textContent=adresse;cases().forEach(c=>{c.value=''});cases()[0].focus();
  const b=$('#cxRe');b.disabled=true;clearTimeout(renvoi);renvoi=setTimeout(()=>{b.disabled=false},30000)}
 else if(matchMedia('(pointer:fine)').matches)$('#cxMail').focus();
}
function ecran(info){porte(true);$('#cx').hidden=false;$('#cxInfo').textContent=info||'Entre l\'e-mail de ton inscription. Tu reçois un code, pas besoin de mot de passe.';const m=meta().moi;if(m&&!$('#cxMail').value)$('#cxMail').value=m.email;etape(1)}
async function agir(f){if(occupe)return;occupe=true;erreur('');$('#cx').setAttribute('aria-busy','true');try{await f()}catch(e){erreur(MSG.reseau)}finally{occupe=false;$('#cx').removeAttribute('aria-busy')}}
const demander=()=>agir(async()=>{adresse=$('#cxMail').value.trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adresse))return erreur(MSG.email);
 const r=await api('POST','/code',{email:adresse});if(r.ok){demande=r.demande;etape(2)}else erreur(MSG[r.error]||MSG.serveur)});
const valider=()=>agir(async()=>{const code=cases().map(c=>c.value).join('');if(!/^\d{6}$/.test(code))return erreur('Il manque des chiffres.');
 const r=await api('POST','/entrer',{email:adresse,demande,code});
 if(r.ok){if(!installer(r))return erreur(PLACE);$('#cx').hidden=true;porte(false);h.ouvert(r.moi);synchro();return}
 cases().forEach(c=>{c.value=''});cases()[0].focus();erreur((MSG[r.error]||MSG.serveur)+(r.reste?' Encore '+r.reste+' essai'+(r.reste>1?'s':'')+'.':''))});
function brancher(){
 const z=$('#cxCode');for(let i=0;i<6;i++){const c=document.createElement('input');c.className='inp';c.inputMode='numeric';c.autocomplete=i?'off':'one-time-code';c.setAttribute('aria-label','Chiffre '+(i+1)+' sur 6');z.append(c)}
 const T=cases();T.forEach((c,i)=>{
  c.addEventListener('input',()=>{const d=c.value.replace(/\D/g,'');c.value='';d.slice(0,6-i).split('').forEach((x,j)=>{T[i+j].value=x});if(d)T[Math.min(5,i+d.length)].focus();if(T.every(x=>x.value))valider()});
  c.addEventListener('focus',()=>c.select());
  c.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!c.value&&T[i-1]){T[i-1].value='';T[i-1].focus();e.preventDefault()}});
 });
 $('#cx1').addEventListener('submit',e=>{e.preventDefault();demander()});
 $('#cx2').addEventListener('submit',e=>{e.preventDefault();valider()});
 $('#cxRe').addEventListener('click',demander);$('#cxAutre').addEventListener('click',()=>etape(1));
}

/* le tableau se branche ici : {lire, poser, recharger, libre, fermerOutil, statut, ouvert} */
C.demarrer=x=>{
 h=x;brancher();
 if(meta().jeton){h.ouvert(meta().moi||{});synchro()}else ecran(meta().moi?'Reconnecte-toi. Ta progression est gardée sur cet appareil.':'');
 addEventListener('online',()=>{attend=0;C.synchro()});
 addEventListener('offline',()=>{if(meta().jeton)statut('hors')});
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 let vuLe=Date.now();
 document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='hidden'){if(minuteur&&meta().jeton&&reste())synchro();return}
  if(Date.now()-vuLe>15000){vuLe=Date.now();C.synchro()} /* retour sur la page : on prend ce que l'autre appareil a fait */
 });
 addEventListener('storage',e=>{ /* un autre onglet, ou un outil ouvert dans le tableau */
  if(e.key===CLE&&!ferme){const a=lit(CLE);if(!a||!a.jeton)location.reload();else if($('#cx').hidden===false)location.reload();return}
  if(OUTILS.includes(e.key))C.change(true);
 });
};
})(globalThis);
