/* Challenges en 4 semaines (Donda, 18/12 : « une grande tâche par semaine, des sous-tâches qu'ils cochent quand ils veulent,
   et chaque jour où ils font quelque chose se coche dans le calendrier »).
   4 challenges : REC, MIX, POST, DROP. LIVE = la Résidence (pas de challenge).
   Chaque sous-étape : t = texte, puis UN lien :
     L(cours, id)  → la bonne leçon de la Skool (cours = nom court du cours dans l'adresse, id = identifiant de la leçon)
     O(id)         → un outil du tableau de bord (labo, eq, plan, checklist, release, split, guide500, contrats)
     A('…')        → une action à faire de son côté (pas de lien)
     S('…')        → un post à faire dans la Skool (wins, démo du vendredi)
   Les leçons ont été relevées dans la Salle de classe le 18/12 (cours en ligne seulement). Si Donda réorganise la Skool,
   les identifiants des leçons restent les mêmes tant que la leçon n'est pas supprimée. */
(function(){
var SKOOL='https://www.skool.com/studio-virtuel-8936/classroom/';
var CRS={rec:'500a3b65',mix:'51c06346',stream:'a5081379',reels:'ffd23a9a',master:'12af4dba',accueil:'8229ce50'};
function L(c,id,nom){return {t:'cours',nom:nom,url:SKOOL+CRS[c]+'?md='+id.replace(/ /g,'')}}
function O(id,m){return {t:'outil',id:id,m:m}}
function A(n){return {t:'action',n:n}}
function S(n){return {t:'skool',n:n,url:'https://www.skool.com/studio-virtuel-8936'}}

window.DEFIS4={
rec:{nom:'Challenge REC',pour:'Tu ne t\'es jamais enregistré',but:'Ta première démo, finie et partagée',semaines:[
 {titre:'Ton home studio est prêt',pourquoi:'Pas besoin de matériel cher : le minimum, bien installé.',etapes:[
  ['Choisis ton matériel (micro, carte son, casque)',L('rec','ae5d dc21 a661 4a29 861c 2abf e451 4bcc','Matériel')],
  ['Installe ton logiciel de musique',L('rec','6dc5 38a2 acf9 4af4 b6c7 05d9 82c1 ccad','Logiciel')],
  ['Règle ta pièce avec ce que tu as',L('rec','7067 724c f2e7 49d3 a554 0eda 392e 9e24','Acoustique')],
  ['Branche tout et enregistre 10 secondes',L('rec','3882 c633 10ae 4f52 9ae7 fc38 99d3 d4e6','Installe-toi')]]},
 {titre:'Ta première prise',pourquoi:'On ne cherche pas la perfection : on lance la démo.',etapes:[
  ['Configure ton logiciel',L('rec','4f9d 93b7 e807 4a28 b10f 20bd beb2 749f','Configuration')],
  ['Fais le tour de l\'écran',L('rec','2ddd 5b80 d8f7 4ca8 97a6 825f fbc5 59fc','L\'interface')],
  ['Importe une prod et enregistre un couplet',L('rec','da2f 2154 fb9d 48bc 9831 8373 4bb8 6c95','Importer et enregistrer')],
  ['Ton premier enregistrement, en entier',L('rec','810a 4baa bc03 45d4 beb9 571e 12c7 e37e','Ton premier enregistrement')]]},
 {titre:'Ta démo prend forme',pourquoi:'Un refrain qu\'on retient, des couplets avec la même énergie.',etapes:[
  ['Écris ou finis ton refrain',L('rec','58b8 561a 24b0 467d 936f fe4d 1242 dea1','Architecture du hook')],
  ['Cale ta structure sur les mesures',L('rec','f313 d38d 22b0 427f 893b 7b36 7f0f f613','Les mesures')],
  ['Enregistre refrain et couplets, en 3 prises chacun',L('rec','cf09 32a3 f04a 4f2d 985c 7dd5 9195 3ac9','Les voix')],
  ['Ajoute tes doublures et tes ad-libs',L('rec','a607 7e72 1be4 4e17 9874 ef16 ae4a 504b','Produis ta voix')]]},
 {titre:'Ta démo est finie et partagée',pourquoi:'Une démo finie vaut mieux que dix commencées.',etapes:[
  ['Nettoie : coupe les blancs et les bruits',L('rec','7975 4e02 44a5 430e a589 4509 a0fc 7a23','Édition avancée')],
  ['Essaie les 7 outils du Labo sur ta voix',O('labo')],
  ['Exporte ta démo',L('rec','ae3c 613f 5dca 4e6e 9d02 5e7b cd1c aee5','L\'export')],
  ['Poste-la vendredi dans la DONDA⁺ Skool',S('Démo du vendredi')]]}
]},
mix:{nom:'Challenge MIX',pour:'Tu t\'enregistres, mais ça ne sonne pas propre',but:'Une démo qui sonne propre, avant / après à l\'appui',semaines:[
 {titre:'Une prise de voix propre',pourquoi:'Un bon mix commence à l\'enregistrement.',etapes:[
  ['Règle le niveau d\'entrée de ton micro',L('master','cdb7 e713 146d 43b2 abda 475d dc19 aa3e','Gainstage')],
  ['Enregistre 3 prises et garde la plus vivante',A('Dans ta session')],
  ['Écoute ta démo comme un ingé son',L('mix','9e61 d7a8 69c9 48af 9587 c545 9513 905c','Intro et analyse')],
  ['Choisis un son de référence dans ton style',A('Un titre que tu aimes')]]},
 {titre:'Ta voix tient debout',pourquoi:'Les volumes d\'abord, les effets ensuite.',etapes:[
  ['La balance voix et prod',L('mix','8d7a 4f88 6f67 471e 810e eeb1 95c0 f115','Balance')],
  ['L\'EQ sur ta voix',L('mix','f9ae a807 f9a9 4eae ac0e d283 57d6 ff29','EQ')],
  ['La compression sur ta voix',L('mix','5827 940e b015 43d7 884d a61d 9c65 e0fc','Compression')],
  ['Entraîne ton oreille avec le Labo',O('labo')]]},
 {titre:'Ta voix trouve sa place',pourquoi:'Assez d\'espace pour l\'ambiance, assez près pour qu\'on comprenne les mots.',etapes:[
  ['Reverb et délai',L('mix','ec69 94da f749 4dab b764 cbc7 176c 7394','Reverb et délai')],
  ['Les derniers réglages',L('mix','89ba 66ea af07 4914 bfc0 cc51 4a5f f035','Derniers conseils')],
  ['Les 10 cheatcodes du mix',L('master','dd36 7235 eba6 4cb2 ba52 12df 5249 8e11','10 cheatcodes du mix')],
  ['Compare à ta référence, à bas volume',A('Ta référence de la semaine 1')]]},
 {titre:'Ta démo sonne propre',pourquoi:'On finit, on compare, on montre le chemin parcouru.',etapes:[
  ['Passe la checklist de mix',L('mix','a0e4 78d9 4008 4d78 bbed 94f7 67cb c482','Checklist de mix')],
  ['Master et export',L('mix','a9e3 984c 3e33 494c 8281 2fec d612 7ad1','Mastering et export')],
  ['Écoute-la sur ton téléphone et en voiture, corrige 3 choses',A('Note-les dans ton téléphone')],
  ['Poste ton avant / après dans la DONDA⁺ Skool',S('Démo du vendredi')]]}
]},
post:{nom:'Challenge POST',pour:'Tu as des sons finis, mais tu postes peu',but:'Un rythme de posts que tu tiens',semaines:[
 {titre:'Tes formats',pourquoi:'Mieux vaut 3 posts que tu tiens que 7 que tu lâches.',etapes:[
  ['Comprends comment l\'algorithme te montre',L('reels','032f 826b ad22 41af 9c43 847d 707d e391','L\'algorithme')],
  ['Trouve 3 formats qui te ressemblent',L('reels','ee5e 3d54 6467 4d3a 898f ec8d ea4c 1491','Trouve tes formats')],
  ['Crée ton personnage et son moodboard : 10 images, 3 couleurs, une tenue',A('Un album dans ton téléphone')],
  ['Choisis tes 3 jours dans ton calendrier de posts',O('plan')]]},
 {titre:'Tes 3 premiers posts',pourquoi:'Le premier est le plus dur. Après, ça roule.',etapes:[
  ['Passe la checklist avant de tourner',L('reels','7698 d5f4 16f2 499e 8f90 bd7d bec1 ba02','Checklist des réels')],
  ['Tourne 3 vidéos',L('reels','24e0 4c05 2705 4569 8b3d 2873 4a6d dff5','C\'est le moment de créer')],
  ['Monte-les simplement',L('reels','a65d 4395 ae54 4c64 8cb8 a964 b257 d37f','Montage')],
  ['Poste-les',L('reels','b62f 6123 857d 4e78 ba93 f799 ac57 5123','Poster')]]},
 {titre:'Les gens réagissent',pourquoi:'Ceux qui commentent ta musique sont tes premiers fans.',etapes:[
  ['Crée de l\'engagement',L('reels','d22c a4ef 2c66 4c6c 92c3 b34b f752 b244','Crée de l\'engagement')],
  ['Réponds à chaque commentaire, comme à un pote',A('Sur tes posts')],
  ['Laisse un vrai commentaire chez 5 artistes',A('Sur Instagram ou TikTok')],
  ['Poste 3 nouvelles vidéos',O('plan')]]},
 {titre:'Ton rythme tient',pourquoi:'On regarde ce qui a parlé, et on garde le rythme.',etapes:[
  ['Note le post qui a le plus parlé, et pourquoi',A('Une phrase')],
  ['Pense aux collaborations',L('reels','b0be d206 f2d4 4ee5 8cf6 3fbf 0080 4af6','Partenariats')],
  ['Prépare le mois prochain',L('reels','bfe9 caa2 9013 4166 8d96 20a8 04e5 1fb9','Passe à l\'action')],
  ['Partage ton bilan dans la DONDA⁺ Skool',S('Tes victoires')]]}
]},
drop:{nom:'Challenge DROP',pour:'Tu postes, tu veux sortir tes sons',but:'Ton son sort pour de vrai, avec une date',semaines:[
 {titre:'Ton son est prêt à sortir',pourquoi:'Avant la date, les papiers : qui a fait quoi, où ça part.',etapes:[
  ['Comprends la distribution',L('stream','574a ef86 1130 4600 bb70 2987 4087 69d2','Les fondamentaux')],
  ['Choisis ton distributeur',L('stream','84cf b92c be26 49ae ab69 34e6 7086 02ac','Choisir le bon distributeur')],
  ['Signe ta split sheet',O('split')],
  ['Coche ta checklist pré-release',O('checklist')]]},
 {titre:'Ta sortie a une date',pourquoi:'Une date posée, et tout s\'organise autour.',etapes:[
  ['Pose ta date et ton pré-save',L('stream','7623 1691 96b4 4ff5 a85b 30df bbee fc5e','Calendrier et pré-save')],
  ['Ouvre ton plan release',O('release')],
  ['Remplis tes métadonnées',L('stream','44bd 42a8 e193 4cc1 9d31 36a7 3d65 de2b','Métadonnées')],
  ['Envoie ton titre',L('stream','f8a8 eb04 64df 4f2a 9211 51aa a133 ab03','Tutoriel DistroKid')]]},
 {titre:'Tes droits sont en ordre',pourquoi:'Ce que ton son rapporte doit arriver chez toi.',etapes:[
  ['Comprends tes droits d\'auteur',L('stream','2b2b 41cc a5ac 4faa a444 e31f eb4b 63ed','Droits d\'auteur')],
  ['Inscris-toi là où il faut',L('stream','0e9d 74be c753 454a b81e 632a ebd4 2626','Où s\'inscrire')],
  ['Les bonnes pratiques',L('stream','9fbd d313 7a27 41a2 9425 61cb 73d8 5c81','Bonnes pratiques')],
  ['Lis le guide « Tes 500 premiers euros »',O('guide500')]]},
 {titre:'Le jour J',pourquoi:'Le jour J, tu sais quoi faire. Et le lendemain aussi.',etapes:[
  ['Suis le jour J de ton plan release',O('release')],
  ['Poste ta sortie partout',O('plan')],
  ['Regarde tes premiers chiffres',L('stream','03ef c0a4 fa73 4bfd 8d27 7d78 9806 328b','Et après')],
  ['Partage ta sortie dans la DONDA⁺ Skool',S('Tes victoires')]]}
]}
};
window.DEFIS4_ORDRE=['rec','mix','post','drop'];
})();
