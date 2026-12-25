/* Présence d'un adulte. lv 2 = obligatoire, 1 = coup de main conseillé. at = étapes où le rappel s'affiche. */
const ADULT={
 logiciel:{lv:2,why:'Il faut installer un logiciel et accepter des pilotes sur l’ordinateur.',at:['Découvrir']},
 premier:{lv:1,why:'C’est le premier branchement de la carte. Si l’ordinateur ne la reconnaît pas, un adulte pourra aider.',at:['Découvrir']},
 alim:{lv:2,why:'Le module se branche sur un adaptateur ou une pile 9 V. Un adulte choisit la bonne alimentation et fait le premier branchement avec toi.',at:['Découvrir']},
 1:{lv:1,why:'C’est ton premier circuit : fais-le vérifier avant de brancher l’USB.',at:['Montage']},
 13:{lv:1,why:'La puce a des pattes fragiles, et elle chauffe si elle est à l’envers. Fais vérifier son sens avant de brancher.',at:['Montage']},
 21:{lv:2,why:'La télécommande contient une pile bouton, très dangereuse si on l’avale. C’est l’adulte qui touche à la pile et qui vérifie que son couvercle est bien fermé. Il peut aussi aider à installer la bibliothèque.',at:['Matériel','Essai']},
 22:{lv:1,why:'Le capteur chauffe si le + et le − sont inversés. Fais vérifier les fils avant de brancher, et demande de l’aide pour la bibliothèque.',at:['Matériel','Montage']},
 24:{lv:2,why:'Il y a de l’eau près de l’électricité. L’adulte reste à côté de toi pendant tout l’essai.',at:['Montage','Essai']},
 27:{lv:2,why:'L’hélice tourne très vite. L’adulte vérifie le montage, allume le module avec toi et reste jusqu’à l’arrêt.',at:['Montage','Essai']},
 29:{lv:1,why:'Demande de l’aide pour installer la bibliothèque du clavier.',at:['Matériel']}
};
const PAIR=`<svg viewBox="0 0 26 24" width="26" height="24" aria-hidden="true" fill="currentColor"><circle cx="9" cy="5" r="4"/><path d="M2 23v-7a7 7 0 0 1 14 0v7z"/><circle cx="20" cy="11" r="3"/><path d="M17.5 23v-5.500a3.500 3.500 0 0 1 7 1V23z"/></svg>`;
const adultOf=m=>ADULT[m.id||m.key];
const adultBox=(a,extra='')=>`<div class="adult lv${a.lv}">${PAIR}<div><b>${a.lv===2?'Un adulte doit être avec toi':'Demande un coup de main à un adulte'}</b>${a.why}${extra}</div></div>`;
