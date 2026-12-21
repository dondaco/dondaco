/* Les 4 étapes du parcours : SOURCE UNIQUE, partagée par le Labo (aperçu) et le tableau de bord artiste (cases à cocher).
   Chaque case : k (identifiant, ne pas changer), t (texte), hint (explication), cours (cours de la DONDA⁺ Skool qui accompagne), cle (case mise en avant), appel (appel de groupe avec Donda), do (la même chose dite comme une action, pour « Ta prochaine action »), labo / join (liens). */
window.SKOOL_URL='https://www.skool.com/studio-virtuel-8936';
/* Lien pour REJOINDRE : toujours la page « À propos » (Skool donne un bonus de classement au trafic que le propriétaire y envoie). */
window.SKOOL_JOIN=window.SKOOL_URL+'/about';
/* Liens des chapitres de la DONDA⁺ Skool (à compléter avec les vrais liens ; sinon : l'onglet Classroom). */
window.COURS_URL={};
window.coursUrl=n=>(window.COURS_URL&&window.COURS_URL[n])||(window.SKOOL_URL+'/classroom');
window.LABO_URL='https://claude.ai/artifact/MXmV8J2dmS6K9XUcKZLkbz';
window.ETAPES=[
 {id:'rec',name:'REC',goal:'Finir un son',items:[
   {k:'rec1',t:'Mon logiciel de musique est installé',do:'Installer un logiciel de musique',cours:'Installer ton logiciel'},
   {k:'recl',t:'Je sais utiliser les 7 outils du Labo',do:'Apprendre les 7 outils du Labo',hint:'EQ, compression, saturation, reverb, delay, clipping, de-esser : les bases pour t\'enregistrer et te mixer. Tu préfères que Donda t\'explique ? Le chapitre est aussi dans la DONDA⁺ Skool.',labo:true,cours:'Mixe tes propres sons'},
   {k:'rec2',t:'J\'ai fini une démo, du début à la fin',do:'Finir une démo, du début à la fin',hint:'C\'est le devoir de fin du chapitre mix : tu reçois le template et tu finis ta première démo.',cours:'Mixe tes propres sons'},
   {k:'rec3',t:'J\'ai posté ma démo dans la DONDA⁺ Skool',do:'Poster ta démo dans la DONDA⁺ Skool',hint:'La communauté gratuite : tu y retrouves les cours, les autres artistes et Donda, qui écoute ta démo.',join:true}]},
 {id:'loop',name:'POST',goal:'Poster régulièrement',items:[
   {k:'loop0',t:'J\'ai rejoint l\'appel de lancement POST',do:'Rejoindre l\'appel de lancement POST',appel:'Lancement',hint:'Donda organise tes 4 semaines avec toi : quoi poster, et quand.'},
   {k:'loopv',t:'J\'ai fini mon premier reel viral',do:'Finir ton premier reel viral',cours:'Viral TikTok & Reel'},
   {k:'loop1',t:'Semaine 1 : j\'ai posté comme prévu',do:'Semaine 1 : poster comme prévu'},
   {k:'loop2',t:'Semaine 2 : j\'ai posté comme prévu',do:'Semaine 2 : poster comme prévu'},
   {k:'loop3',t:'Semaine 3 : j\'ai posté comme prévu',do:'Semaine 3 : poster comme prévu'},
   {k:'loop4',t:'Semaine 4 : j\'ai posté comme prévu',do:'Semaine 4 : poster comme prévu'},
   {k:'loopb',t:'Appel bilan : on a analysé l\'évolution de mes chiffres',do:'Rejoindre l\'appel bilan de tes 4 semaines',appel:'Bilan',hint:'Fin des 4 semaines : on regarde ensemble ce qui a marché, et ce qui a grandi.'}]},
 {id:'drop',name:'DROP',goal:'Sortir un vrai single',items:[
   {k:'drops',t:'J\'ai configuré mes plateformes de streaming pour ma sortie',do:'Configurer tes plateformes de streaming',cours:'Plateformes de streaming'},
   {k:'drop1',t:'Mon single est prêt',do:'Finir ton single',cours:'Sortir un single'},
   {k:'dropm',t:'Mon moodboard est prêt',do:'Faire ton moodboard',hint:'L\'univers visuel de ta sortie : couleurs, photos, ambiance.',cours:'Moodboard'},
   {k:'dropc',t:'Mon single est livré et ma date est fixée',do:'Livrer ton single et fixer ta date',hint:'Tu envoies ton single à ta plateforme de distribution et tu choisis ta date de sortie. Vérifie le délai demandé chez la tienne.',cle:true},
   {k:'drop4',t:'J\'ai sorti mon single',do:'Sortir ton single'}]},
 {id:'era',name:'LIVE',goal:'Financer ta campagne, jusqu\'à la Résidence',items:[
   {k:'era0',t:'J\'ai fait mon bilan d\'entrée',do:'Faire ton bilan d\'entrée LIVE',hint:'Où ça coince encore : on te renvoie au bon cours avant d\'aller plus loin.',cours:'Le bilan'},
   {k:'erap',t:'Je sais fixer mon prix, faire un devis et un contrat',do:'Fixer ton prix et faire ton premier devis',hint:'Avec l\'outil contrats : ton profil, tes prix, un devis prêt à envoyer.',cours:'Ton prix, devis et contrats'},
   {k:'erab',t:'Le budget de ma campagne est prêt',do:'Préparer le budget de ta campagne',hint:'Ton plan EP sur 120 jours : chaque sortie, ce qu\'elle coûte et ce qu\'il te manque.',cours:'Plan EP 120 jours'},
   {k:'era1',t:'J\'ai envoyé ma candidature',do:'Envoyer ta candidature pour la Résidence',hint:'La Résidence, sur candidature : 4 jours en studio avec d\'autres artistes et des producteurs.',cours:'La Résidence'},
   {k:'era2',t:'J\'ai vécu la Résidence',do:'Vivre ta résidence'}]}
];
