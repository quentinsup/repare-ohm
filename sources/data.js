const R = String.raw;
const WORLDS = [
  {n:'Camp de base', s:'Prépare ton matériel', part:'les antennes'},
  {n:'Vallée des lumières', s:'LED et boutons', part:'les yeux'},
  {n:'Forêt des sons', s:'Buzzers, couleurs et capteurs', part:'la bouche'},
  {n:'Cité des chiffres', s:'Puces et afficheurs', part:'l’écran du ventre'},
  {n:'Atelier des moteurs', s:'Ça bouge !', part:'les bras'},
  {n:'Station d’exploration', s:'Mesurer le monde', part:'les capteurs'},
  {n:'Grand labo final', s:'Les derniers pouvoirs', part:'le cœur'}
];
// Raccourcis de câblage
const rails = [['w','5V','+b1'],['w','GND','-b1']];
const gnd = [['w','GND','-b1']];
const pot = (c, sig) => [['pot',c],['w','-b'+c,'A'+c],['w','+b'+(c+2),'A'+(c+2)],['w',sig,'A'+(c+1)]];
const ledAt = (col, c, pin, v='220') => [['led',col,'D'+c,'D'+(c+1)],['r',v,'B'+(c+1),'-b'+(c+1)],['w',pin,'A'+c]];
const lcd = [...rails,
  ['on','Écran LCD1602',10,['K','A','D7','D6','D5','D4','D3','D2','D1','D0','E','RW','RS','V0','VDD','VSS'],'L’écran dépasse vers l’extérieur de la platine. Pour lire le texte, tu feras faire un demi-tour à l’ensemble.'],
  ['w','G25','-b25'],['w','G24','+b24'],
  ['pot',4],['w','+b4','A4'],['w','-b6','A6'],['w','A5','G23'],
  ['w','D12','G22'],['w','G21','-b21'],['w','D11','G20'],
  ['w','D5','G15'],['w','D4','G14'],['w','D3','G13'],['w','D2','G12'],
  ['r','220','F11','E11'],['w','A11','+b11'],['w','G10','-b10']];

const MISSIONS = [
/* ---------- LUMIÈRES ---------- */
{w:1,id:1,t:'Le premier clin d’œil',sim:'blink',story:'Ohm essaie d’ouvrir un œil. Aide-le à faire clignoter sa toute première LED !',
 learn:'allumer et éteindre une LED avec un programme',
 know:'Une LED a un sens : sa patte longue va vers le + (la broche), sa patte courte vers le − (GND). Et elle a toujours besoin d’une résistance.',
 b:[...gnd,...ledAt('red',10,'D13')],
 code:R`int led = 13;               // la LED est sur la broche 13

void setup() {              // se lance une seule fois
  pinMode(led, OUTPUT);     // la broche 13 envoie du courant
}

void loop() {               // recommence sans arrêt
  digitalWrite(led, HIGH);  // allume
  delay(1000);              // attend 1 seconde
  digitalWrite(led, ⟦LOW|HIGH|OUTPUT⟧);   // éteint
  delay(1000);
}`,hint:'HIGH allume. Il faut le contraire pour éteindre.',
 ex:[['setup()','Les réglages du début. La carte les fait une seule fois.'],['loop()','La boucle. La carte la répète sans arrêt.'],['delay(1000)','Une pause de 1000 millièmes de seconde, donc 1 seconde.'],['int led = 13;','On donne un nom au nombre 13. Chaque ordre finit par un point-virgule.'],['// allume','Après //, c’est un commentaire : un petit mot pour toi. La carte ne le lit pas.']],
 see:'La LED s’allume 1 seconde, s’éteint 1 seconde, et recommence.',
 trouble:[['La LED reste éteinte','Retourne-la : la patte longue doit être du côté de D13. Vérifie aussi le câble USB.'],['Elle reste allumée','Il manque peut-être la ligne avec LOW. Téléverse à nouveau.'],['Elle est très faible','Ta résistance est sans doute trop grande : prends 220 Ω (rouge, rouge, marron).']],
 quiz:[['Quelle patte de la LED va vers le + ?',['La longue','La courte','N’importe laquelle'],'La longue patte, c’est l’anode : le côté +.'],['Que fait delay(500) ?',['Une pause d’une demi-seconde','500 clignotements','Une pause de 500 secondes'],'1000 = 1 seconde, donc 500 = une demi-seconde.']],
 defi:'Change les deux delay pour qu’Ohm cligne de l’œil très vite. À partir de quelle valeur ne vois-tu plus le clignotement ?'},
{w:1,id:2,t:'La vague de lumière',sim:'chase',story:'Six LED s’alignent sur le bras d’Ohm. Fais courir la lumière de l’une à l’autre !',
 learn:'répéter un ordre avec une boucle for',
 know:'Au lieu d’écrire six fois le même ordre, on utilise une boucle « for » : elle compte à ta place.',
 b:[...gnd,...ledAt('red',4,'D2'),...ledAt('yellow',8,'D3'),...ledAt('green',12,'D4'),...ledAt('red',16,'D5'),...ledAt('yellow',20,'D6'),...ledAt('green',24,'D7')],
 code:R`int premiere = 2;           // première broche
int nombre = 6;             // nombre de LED

void setup() {
  for (int i = premiere; i < premiere + nombre; i++) {
    pinMode(i, OUTPUT);
  }
}

void loop() {
  for (int i = premiere; i < premiere + nombre; i⟦++|--|==⟧) {
    digitalWrite(i, LOW);   // éteint une LED, puis la suivante
    delay(200);
  }
  for (int i = premiere; i < premiere + nombre; i++) {
    digitalWrite(i, HIGH);  // allume une LED, puis la suivante
    delay(200);
  }
}`,hint:'On veut passer de 2 à 3, puis à 4… donc ajouter 1.',
 ex:[['for (…; …; …)','Départ ; jusqu’où on va ; comment on avance.'],['i++','Ajoute 1 à i.'],['i','Un compteur : il vaut 2, puis 3, puis 4… C’est aussi le numéro de la broche.']],
 see:'Les LED s’éteignent une par une, puis se rallument une par une.',
 trouble:[['La vague saute dans le désordre','Vérifie l’ordre des fils : D2, D3, D4, D5, D6, D7, de gauche à droite.'],['Une LED reste éteinte','Vérifie son sens et sa résistance.']],
 quiz:[['À quoi sert une boucle for ?',['À répéter des ordres','À faire un nœud','À éteindre la carte'],'Elle évite de recopier dix fois la même ligne.'],['Si i vaut 4, que donne i++ ?',['5','3','44'],'++ ajoute 1.']],
 defi:'Remplace 200 par 60 : la vague devient une fusée. Pour la faire revenir en arrière, écris la deuxième boucle ainsi : for (int i = 7; i >= 2; i--).'},
{w:1,id:3,t:'Le feu tricolore',sim:'traffic',story:'Le quartier d’Ohm a besoin d’un feu de circulation. Te voilà chef du trafic !',
 learn:'enchaîner des actions au bon moment',
 know:'La carte lit les ordres du haut vers le bas. L’ordre des lignes, c’est l’ordre des lumières.',
 b:[...gnd,...ledAt('red',5,'D3'),...ledAt('yellow',12,'D5'),...ledAt('green',19,'D7')],
 code:R`int rouge = 3;
int jaune = 5;
int vert  = 7;

void setup() {
  pinMode(rouge, OUTPUT);
  pinMode(jaune, OUTPUT);
  pinMode(vert, OUTPUT);
}

void loop() {
  digitalWrite(vert, HIGH);       // on passe
  delay(5000);
  digitalWrite(vert, LOW);

  for (int i = 0; i < ⟦3|5|10⟧; i++) {   // le jaune clignote 3 fois
    delay(500);
    digitalWrite(jaune, HIGH);
    delay(500);
    digitalWrite(jaune, LOW);
  }

  delay(500);
  digitalWrite(rouge, HIGH);      // stop
  delay(5000);
  digitalWrite(rouge, LOW);
}`,hint:'Lis le petit mot après // au bout de la ligne : combien de fois ?',
 ex:[['i < 3','La boucle continue tant que i est plus petit que 3 : 0, 1, 2. Cela fait trois tours.'],['delay(5000)','Le feu reste allumé 5 secondes.']],
 see:'Vert 5 secondes, jaune qui clignote 3 fois, rouge 5 secondes, puis ça recommence.',
 trouble:[['Une seule LED ne marche pas','Vérifie sa broche : rouge D3, jaune D5, vert D7. Vérifie aussi que sa patte courte rejoint le rail −.']],
 quiz:[['La boucle « i = 0 ; i < 3 » fait combien de tours ?',['3','2','4'],'i prend les valeurs 0, 1 et 2 : trois tours.'],['Dans quel ordre la carte lit-elle les lignes ?',['De haut en bas','Au hasard','De bas en haut'],'Toujours du haut vers le bas.']],
 defi:'Ajoute un feu pour les piétons : il doit être vert quand le feu des voitures est rouge.'},
{w:1,id:4,t:'Le bouton qui tourne',sim:'potblink',story:'Le cœur d’Ohm bat trop vite… ou trop lentement. Construis un bouton pour régler son rythme.',
 learn:'lire une mesure avec analogRead',
 know:'Un potentiomètre est une résistance que l’on règle en tournant. Sa patte du milieu envoie une tension entre 0 et 5 volts (V) : c’est la force qui pousse l’électricité. La carte la transforme en nombre, de 0 à 1023.',
 b:[...rails,...ledAt('red',10,'D13'),...pot(20,'A0')],
 code:R`int bouton = A0;
int led = 13;

void setup() {
  pinMode(led, OUTPUT);
  Serial.begin(9600);                 // ouvre la messagerie
}

void loop() {
  int mesure = ⟦analogRead|digitalWrite|delay⟧(bouton);    // de 0 à 1023
  Serial.println(mesure);             // écrit le nombre

  int pause = map(mesure, 0, 1023, 50, 500);
  digitalWrite(led, HIGH);
  delay(pause);
  digitalWrite(led, LOW);
  delay(pause);
}`,hint:'« read » veut dire « lire » en anglais.',
 ex:[['analogRead(A0)','Mesure la tension et donne un nombre entre 0 et 1023.'],['map(…)','Une règle de conversion : 0 à 1023 devient 50 à 500.'],['Serial.println(…)','Écrit un message dans le moniteur série.']],
 see:'Tourne le bouton : la LED clignote plus vite ou plus lentement. Dans le moniteur série, les nombres changent.',
 trouble:[['La vitesse ne change pas','La patte du milieu doit aller sur A0, celles des côtés sur les rails − et +.'],['Les pattes ne tombent pas dans mes trous','Utilise trois colonnes différentes, et décale les fils avec elles.'],['Ça marche à l’envers','Ce n’est pas grave : échange les deux fils des côtés.']],
 quiz:[['Quel est le plus grand nombre donné par analogRead ?',['1023','255','100'],'La mesure va de 0 à 1023, donc 1024 valeurs possibles.'],['Où branche-t-on la patte du milieu ?',['Sur A0','Sur 5V','Sur GND'],'C’est elle qui envoie la mesure.']],
 defi:'Change 50 et 500 dans map(). Peux-tu créer un cœur tout calme ?'},
{w:1,id:5,first:1,t:'Le bouton-poussoir',sim:'button',story:'Ohm veut un interrupteur : il appuie, ça s’allume. Il lâche, ça s’éteint.',
 learn:'prendre une décision avec if et else',
 know:'Quand personne n’appuie, la broche ne sait pas quoi lire : on dit qu’elle « flotte ». La résistance de 10 kΩ la ramène doucement à 0.',
 b:[...rails,['btn',18],['w','+b18','A18'],['w','D2','J20'],['r','10k','H20','-t20'],['w','-b28','-t28'],...ledAt('red',8,'D13')],
 code:R`const int bouton = 2;
const int led = 13;

void setup() {
  pinMode(led, OUTPUT);
  pinMode(bouton, ⟦INPUT|OUTPUT|HIGH⟧);      // cette broche écoute
}

void loop() {
  int etat = digitalRead(bouton);

  if (etat == HIGH) {          // si on appuie
    digitalWrite(led, HIGH);
  } else {                     // sinon
    digitalWrite(led, LOW);
  }
}`,hint:'OUTPUT = sortie. Ici, la broche écoute : c’est une entrée.',
 ex:[['digitalRead(bouton)','Lit la broche : HIGH si on appuie, LOW sinon.'],['if … else','Si c’est vrai, fais ceci. Sinon, fais cela.'],['==','Deux signes égal pour comparer. Un seul signe = sert à ranger une valeur.'],['const','Une valeur qui ne changera jamais.']],
 see:'La LED s’allume seulement pendant que tu appuies. La petite LED « L » de la carte fait pareil.',
 trouble:[['Rien ne se passe','Le bouton doit être à cheval sur la rainure. Les deux fils partent de pattes en diagonale.'],['La LED s’allume toute seule','La broche flotte : vérifie la résistance de 10 kΩ entre D2 et le rail −, et le fil qui relie les deux rails −.']],
 quiz:[['Que veut dire « else » ?',['Sinon','Encore','Stop'],'if = si, else = sinon.'],['À quoi sert la résistance de 10 kΩ ?',['À ramener la broche à 0 quand on n’appuie pas','À rendre la LED rouge','À alimenter la carte'],'Sans elle, la broche lirait n’importe quoi.']],
 defi:'Inverse la magie : la LED doit s’éteindre quand tu appuies.'},
{w:1,id:6,t:'La lumière qui respire',sim:'fade',story:'Ohm s’endort. Sa lumière doit respirer tout doucement…',
 learn:'régler la force d’une lumière',
 know:'Les broches marquées ~ (3, 5, 6, 9, 10, 11) savent clignoter si vite que ton œil voit une lumière plus ou moins forte. Cette astuce s’appelle la PWM.',
 b:[...gnd,...ledAt('green',10,'D5')],
 code:R`int led = 5;                 // une broche avec ~

void setup() {
  pinMode(led, OUTPUT);
}

void loop() {
  for (int force = 0; force <= ⟦255|1023|5⟧; force += 5) {
    analogWrite(led, force);   // de plus en plus fort
    delay(30);
  }
  for (int force = 255; force >= 0; force -= 5) {
    analogWrite(led, force);   // de plus en plus doux
    delay(30);
  }
}`,hint:'analogWrite va de 0 (éteint) à une valeur maximale un peu bizarre, plus grande que 100 et plus petite que 1000.',
 ex:[['analogWrite(broche, force)','Règle la force de 0 (éteint) à 255 (à fond).'],['force += 5','Ajoute 5 à chaque tour. Et force -= 5 enlève 5.'],['<= et >=','Plus petit ou égal, plus grand ou égal.']],
 see:'La LED s’éclaire en douceur pendant environ 1,5 seconde, puis s’éteint en douceur.',
 trouble:[['Elle clignote sans douceur','Utilise bien une broche ~ comme D5.'],['Elle reste éteinte','Vérifie le sens de la LED et la résistance.']],
 quiz:[['Quel signe montre une broche PWM ?',['~','#','@'],'Le petit tilde ~ est imprimé à côté du numéro.'],['analogWrite(led, 0) fait quoi ?',['Éteint la LED','Allume à fond','Allume à moitié'],'0 = éteint, 255 = à fond.']],
 defi:'Remplace delay(30) par delay(8) : Ohm vient de courir un sprint !'},
{w:1,id:7,first:1,t:'La course aux boutons',sim:'duel',story:'C’est l’heure du quiz en famille ! Trois joueurs, trois boutons : le premier qui appuie allume sa couleur.',
 learn:'écrire ta propre fonction',
 know:'Une fonction est un petit programme à qui tu donnes un nom. Tu peux l’appeler autant de fois que tu veux.',
 long:'C’est un grand montage. Fais une pause entre chaque bouton !',
 b:[...rails,['w','-b30','-t30'],
  ['btn',2],['w','+b2','A2'],['w','D5','J4'],['r','10k','H4','-t4'],
  ['btn',7],['w','+b7','A7'],['w','D4','J9'],['r','10k','H9','-t9'],
  ['btn',12],['w','+b12','A12'],['w','D3','J14'],['r','10k','H14','-t14'],
  ['btn',17],['w','+b17','A17'],['w','D2','J19'],['r','10k','H19','-t19'],
  ...ledAt('red',22,'D8'),...ledAt('yellow',25,'D7'),...ledAt('green',28,'D6')],
 roles:'Bouton 1 : rouge. Bouton 2 : jaune. Bouton 3 : vert. Bouton 4 (à droite) : nouvelle partie.',
 code:R`int ledRouge = 8, ledJaune = 7, ledVerte = 6;
int boutonRouge = 5, boutonJaune = 4, boutonVert = 3;
int nouvellePartie = 2;

void setup() {
  for (int i = 6; i <= 8; i++) pinMode(i, OUTPUT);
  for (int i = 2; i <= 5; i++) pinMode(i, INPUT);
}

// Allume une LED jusqu'à la nouvelle partie
void gagnant(int led) {
  digitalWrite(led, HIGH);
  while (digitalRead(nouvellePartie) == ⟦LOW|HIGH⟧) {
    // on attend sans rien faire
  }
  digitalWrite(led, LOW);
}

void loop() {
  if (digitalRead(boutonRouge) == HIGH) gagnant(ledRouge);
  if (digitalRead(boutonJaune) == HIGH) gagnant(ledJaune);
  if (digitalRead(boutonVert)  == HIGH) gagnant(ledVerte);
}`,hint:'On attend tant que le bouton « nouvelle partie » n’est PAS appuyé.',
 ex:[['void gagnant(int led)','Notre fonction. Entre parenthèses, on lui dit quelle LED allumer.'],['while (…)','Tant que c’est vrai, on reste ici. Les autres boutons ne comptent plus : le premier a gagné !']],
 see:'Le premier bouton appuyé allume sa LED, et elle reste allumée. Le bouton « nouvelle partie » éteint tout.',
 trouble:[['Un bouton ne répond pas','Il lui faut le 5 V d’un côté, et de l’autre sa broche ET sa résistance de 10 kΩ.'],['Une LED ne s’allume pas','Rouge sur D8, jaune sur D7, vert sur D6.']],
 quiz:[['Que fait « while » ?',['Répète tant que la condition est vraie','Attend une seconde','Éteint la carte'],'while = tant que.'],['Pourquoi créer une fonction ?',['Pour ne pas réécrire trois fois la même chose','Pour aller sur Internet','C’est obligatoire pour les LED'],'On l’écrit une fois, on l’appelle trois fois.']],
 defi:'Organise un vrai quiz avec ta famille ou tes amis. Qui a les doigts les plus rapides ?'},

/* ---------- SONS ET CAPTEURS ---------- */
{w:2,id:8,buz:1,t:'Le bip du réveil',sim:'buzz',story:'Ohm retrouve sa voix ! Pour l’instant, il ne sait dire qu’une chose : « BIIIP ».',
 learn:'faire sonner un buzzer actif',
 know:'Le buzzer actif contient déjà un petit circuit qui fabrique le son. On lui donne du courant, il sonne. Il a un sens : patte longue vers la broche.',
 b:[...gnd,['buz','Buzzer actif','D10','D13'],['w','D5','A10'],['w','A13','-b13']],
 code:R`int buzzer = 5;

void setup() {
  pinMode(buzzer, ⟦OUTPUT|INPUT⟧);
}

void loop() {
  digitalWrite(buzzer, HIGH);   // biiiip !
}`,hint:'La carte envoie du courant vers le buzzer : c’est une sortie.',
 ex:[['digitalWrite(buzzer, HIGH)','Le même ordre que pour allumer une LED !']],
 see:'Le buzzer sonne sans arrêt, et assez fort. Pour l’arrêter, débranche l’USB. N’approche pas ton oreille.',
 trouble:[['Aucun son','Retourne le buzzer : patte longue (+) du côté de D5.'],['Le son est très faible','Tu as peut-être pris le buzzer passif. L’actif est souvent fermé dessous, le passif montre son petit circuit vert.']],
 quiz:[['Le buzzer actif fabrique-t-il le son tout seul ?',['Oui, dès qu’il a du courant','Non, il lui faut de la musique','Seulement la nuit'],'Son circuit interne s’occupe de tout.'],['Comment arrêter le bip dans le programme ?',['digitalWrite(buzzer, LOW)','delay(0)','pinMode(5)'],'LOW coupe le courant, donc le son.']],
 defi:'Ajoute des delay et des LOW pour faire « bip bip bip » comme un vrai réveil.'},
{w:2,id:9,buz:1,t:'La première note',sim:'tone',story:'Un bip, c’est bien. Une vraie note, c’est mieux ! Ohm prend sa première leçon de musique.',
 learn:'choisir la hauteur d’un son',
 know:'Le buzzer passif est comme un mini haut-parleur. C’est toi qui choisis la note, avec une fréquence en hertz (Hz) : plus le nombre est grand, plus le son est aigu.',
 b:[...gnd,['buz','Buzzer passif','D10','D13'],['r','220','B6','B10'],['w','D5','A6'],['w','A13','-b13']],
 code:R`#define BUZZER 5

void setup() {
  tone(BUZZER, 400, ⟦2000|2|400⟧);   // 400 Hz pendant 2 secondes
}

void loop() {
  // vide : la note est jouée une seule fois
}`,hint:'Le temps se compte en millièmes de seconde.',
 ex:[['tone(broche, note, durée)','Joue une note pendant un certain temps.'],['#define','Donne un surnom : partout où l’on écrit BUZZER, la carte lit 5.']],
 see:'Une note de 2 secondes, puis le silence. Pour la réentendre, appuie sur le bouton RESET de la carte.',
 trouble:[['Aucun son','Vérifie que tu as pris le buzzer passif. S’il a un signe +, il va du côté de la résistance.'],['Le son est faible','C’est normal avec la résistance. Essaie 2000 Hz à la place de 400 : ce buzzer y est plus fort.']],
 quiz:[['Quelle note est la plus aiguë ?',['2000 Hz','400 Hz','100 Hz'],'Plus de hertz = plus aigu.'],['Pourquoi n’entend-on la note qu’une fois ?',['Elle est dans setup()','Le buzzer est fatigué','La pile est vide'],'setup() ne se lance qu’au démarrage.']],
 defi:'Joue do-ré-mi : 262, 294, puis 330 Hz. Mets un delay entre chaque note.'},
{w:2,id:10,t:'La LED caméléon',sim:'rgb',story:'Ohm veut montrer ses émotions : rouge de colère, bleu de tristesse, jaune de joie…',
 learn:'mélanger les couleurs de la lumière',
 know:'Une LED RGB cache trois LED : rouge, verte et bleue. En dosant chacune de 0 à 255, tu obtiens presque toutes les couleurs.',
 b:[...gnd,['rgb',10],['w','A11','-b11'],['r','220','E10','F10'],['r','220','E12','F12'],['r','220','E13','F13'],['w','D11','J10'],['w','D10','J12'],['w','D9','J13']],
 code:R`int rouge = 11, vert = 10, bleu = 9;

void setup() {
  pinMode(rouge, OUTPUT);
  pinMode(vert, OUTPUT);
  pinMode(bleu, OUTPUT);
}

void couleur(int r, int v, int b) {
  analogWrite(rouge, r);
  analogWrite(vert, v);
  analogWrite(bleu, b);
}

void loop() {
  couleur(255, 0, 0);    delay(1000);  // rouge
  couleur(0, 255, 0);    delay(1000);  // vert
  couleur(0, 0, 255);    delay(1000);  // bleu
  couleur(255, 255, ⟦0|255⟧);  delay(1000);  // jaune
  couleur(80, 0, 80);    delay(1000);  // violet
  couleur(0, 255, 255);  delay(1000);  // turquoise
}`,hint:'Avec de la lumière, rouge + vert = jaune. Le bleu doit donc rester éteint.',
 ex:[['couleur(r, v, b)','Notre fonction règle les trois LED d’un coup.'],['255, 255, 0','Rouge à fond, vert à fond, pas de bleu : jaune !']],
 see:'Une nouvelle couleur chaque seconde : rouge, vert, bleu, jaune, violet, turquoise.',
 trouble:[['Rien ne s’allume','La patte la plus longue doit aller au rail −.'],['Les couleurs sont fausses','Mets la patte la plus longue en deuxième. De gauche à droite : rouge, commune (la longue), verte, bleue.']],
 quiz:[['Avec de la lumière, rouge + vert donnent…',['Jaune','Marron','Violet'],'La lumière ne se mélange pas comme la peinture !'],['Que donne couleur(255, 255, 255) ?',['Du blanc','Du noir','Du rouge'],'Les trois lumières ensemble donnent du blanc.']],
 defi:'Invente la couleur de l’humeur d’Ohm aujourd’hui, avec tes propres nombres.'},
{w:2,id:11,buz:1,t:'L’instrument de lumière',sim:'ldr',story:'Ohm invente un instrument qu’on joue sans le toucher : il suffit de bouger la main au-dessus !',
 learn:'transformer une mesure en son',
 know:'Une photorésistance réagit à la lumière : plus il y a de lumière, plus elle laisse passer le courant. Tu peux la mettre dans les deux sens.',
 b:[...rails,['two','Photorésistance','D20','D22'],['w','+b20','A20'],['w','A0','A22'],['r','10k','B22','-b22'],['buz','Buzzer passif','D10','D13'],['r','220','B6','B10'],['w','D11','A6'],['w','A13','-b13']],
 code:R`int hautParleur = 11;
int capteur = ⟦A0|D11|5V⟧;

void setup() {
}

void loop() {
  int lumiere = analogRead(capteur);
  int note = 200 + lumiere / 4;    // de 200 à 455 Hz environ
  tone(hautParleur, note);
}`,hint:'Regarde ton montage : quelle broche mesure la lumière ?',
 ex:[['lumiere / 4','Le signe / veut dire « divisé par ».'],['200 + …','La note la plus grave sera 200 Hz.']],
 see:'Le son devient aigu en pleine lumière, et grave quand tu fais de l’ombre avec ta main.',
 trouble:[['La note ne change pas','Vérifie la résistance de 10 kΩ entre A0 et le rail −.'],['Aucun son','Le buzzer passif doit être relié à D11 et au rail −.']],
 quiz:[['Dans le noir, la note devient…',['Plus grave','Plus aiguë','Plus rouge'],'Moins de lumière = petit nombre = note grave.'],['Une photorésistance a-t-elle un sens ?',['Non','Oui, comme une LED'],'Ses deux pattes sont pareilles.']],
 defi:'Joue la musique d’un film d’extraterrestres avec tes deux mains.'},
{w:2,id:12,t:'Le détecteur d’équilibre',sim:'tilt',story:'Oups, Ohm tombe tout le temps ! Donne-lui le sens de l’équilibre.',
 learn:'détecter un mouvement',
 know:'Dans le capteur d’inclinaison, une bille de métal roule. Quand elle touche les deux contacts, le courant passe. Quand elle s’en éloigne, il est coupé. Selon le modèle, elle les touche debout ou penchée : ton programme va s’adapter !',
 b:[...rails,['two','Capteur d’inclinaison','D20','D21'],['w','+b20','A20'],['w','A0','A21'],['r','10k','B21','-b21'],...ledAt('red',10,'D11')],
 code:R`int led = 11;
int depart;                  // la mesure quand tout est droit

void setup() {
  pinMode(led, OUTPUT);
  delay(500);                // la bille se pose
  depart = analogRead(A0);   // on retient la position droite
}

void loop() {
  int mesure = analogRead(A0);

  if (abs(mesure - depart) ⟦<|>⟧ 512) {   // presque comme au départ ?
    digitalWrite(led, HIGH);   // capteur droit
  } else {
    digitalWrite(led, LOW);    // capteur penché
  }
}`,hint:'Quand le capteur est droit, la mesure ressemble à celle du départ : la différence est petite.',
 ex:[['mesure - depart','La différence entre maintenant et le départ.'],['abs(…)','Enlève le signe moins : seule la taille de la différence compte.'],['512','La moitié de 1023 : une bonne frontière entre « rien n’a bougé » et « ça a penché ».'],['<','Plus petit que.']],
 see:'Tiens la platine à plat, avec le capteur bien droit, puis appuie sur le bouton RESET de la carte. La LED est allumée. Penche doucement la platine : elle s’éteint !',
 trouble:[['Ça marche à l’envers','Le capteur n’était pas droit au départ. Redresse-le, puis appuie sur RESET.'],['La LED ne s’allume jamais','Vérifie son sens et sa résistance, puis le fil D11.'],['Elle reste toujours allumée','Tapote le capteur : la bille est peut-être coincée. Vérifie aussi le fil A0 et la résistance de 10 kΩ.']],
 quiz:[['Qu’y a-t-il dans le capteur ?',['Une bille de métal','De l’eau','Un aimant'],'En roulant, elle ferme ou ouvre le circuit.'],['Pourquoi comparer à 512 ?',['C’est la moitié du maximum','C’est le numéro du capteur','C’est la température'],'Petite différence : rien n’a bougé. Grande différence : le capteur a penché.']],
 defi:'Fabrique une alarme pour ta boîte à secrets : mets le buzzer actif à la place de la LED, puis échange HIGH et LOW. Il sonnera quand on penche la boîte !'},

/* ---------- CHIFFRES ---------- */
{w:3,id:13,t:'La puce aux huit lumières',sim:'shift',story:'Ohm n’a presque plus de broches libres… Une puce magique va commander huit LED avec seulement trois fils !',
 learn:'utiliser un registre à décalage',
 know:'La puce 74HC595 reçoit huit ordres à la queue leu leu, comme des wagons. Quand le train est complet, elle montre les huit wagons d’un coup.',
 long:'C’est le montage le plus long du jeu. Prends ton temps et fais-toi aider si tu veux. Prends bien des résistances de 330 Ω. Tu n’as que des 220 Ω ? Alors écris 5 à la place de 8 dans le programme terminé : cinq LED allumées au maximum, pour ne pas fatiguer la puce.',
 N:46,
 b:[...rails,['w','-b20','-t20'],['w','+b19','+t19'],['chip',10],
  ['w','H10','+t10'],['w','H13','-t13'],['w','H16','+t16'],['w','A17','-b17'],
  ['w','D4','J12'],['w','D5','J14'],['w','D6','J15'],
  ['led','red','D22','D23'],['r','330','B23','-b23'],['w','J11','E22'],
  ...[1,2,3,4,5,6,7].flatMap((i)=>{const c=22+3*i;return [['led',['red','yellow','green'][i%3],'D'+c,'D'+(c+1)],['r','330','B'+(c+1),'-b'+(c+1)],['w','A'+(9+i),'A'+c]];})],
 code:R`int donnee  = 4;    // les wagons
int verrou  = 5;    // montre le résultat
int horloge = 6;    // le rythme
byte leds = 0;      // huit petites cases : 00000000

void setup() {
  pinMode(donnee, OUTPUT);
  pinMode(verrou, OUTPUT);
  pinMode(horloge, OUTPUT);
}

void envoyer() {
  digitalWrite(verrou, LOW);
  shiftOut(donnee, horloge, MSBFIRST, leds);
  digitalWrite(verrou, HIGH);
}

void loop() {
  leds = 0;                       // tout éteint
  envoyer();
  delay(500);
  for (int i = 0; i < ⟦8|3|16⟧; i++) {   // une LED de plus à chaque tour
    bitSet(leds, i);
    envoyer();
    delay(500);
  }
}`,hint:'Combien de LED y a-t-il ?',
 ex:[['byte','Un nombre fait de huit cases qui valent 0 ou 1. Une case par LED !'],['bitSet(leds, i)','Met un 1 dans la case numéro i.'],['shiftOut(…)','Envoie les huit cases, une par une.']],
 see:'Les LED s’allument une par une de gauche à droite et restent allumées. Puis tout s’éteint et ça recommence.',
 trouble:[['Aucune LED ne s’allume','Vérifie le sens de la puce : l’encoche est à gauche. Ses pattes se comptent à partir de l’encoche : 1 à 8 en bas, de gauche à droite, puis 9 à 16 en haut, de droite à gauche. Les pattes 16 et 10 vont au +, les pattes 8 et 13 au −.'],['Les LED de droite restent éteintes','Sur certaines platines, les longs rails sont coupés au milieu. Relie les deux moitiés du rail − avec un fil.'],['L’ordre est mélangé','Compare les fils entre la puce et les LED avec le schéma.'],['La puce est chaude','Débranche tout de suite : elle est sans doute à l’envers.']],
 quiz:[['Combien de broches de la carte faut-il ?',['3','8','16'],'Trois fils pour huit LED : voilà la magie.'],['Combien de cases dans un byte ?',['8','2','10'],'Huit cases, comme les huit wagons. Ces cases s’appellent des bits.']],
 defi:'Peux-tu faire courir une seule lumière ? Indice : remets leds = 0 dans la boucle, avant bitSet.'},
{w:3,id:14,t:'Le compteur de 0 à 9',sim:'seg1',story:'Ohm apprend à compter ! Son ventre affiche son premier chiffre.',
 learn:'dessiner des chiffres avec 7 segments',
 know:'Un chiffre est dessiné avec sept bâtonnets lumineux, nommés de A à G. Le 1 utilise B et C. Le 8 les utilise tous.',
 b:[...gnd,['seg1',10],['w','A12','-b12'],
  ['r','220','C10','C4'],['w','D5','A4'],['r','220','B11','B6'],['w','D4','A6'],['r','220','C13','C18'],['w','D3','A18'],
  ['r','220','J10','J4'],['w','D6','G4'],['r','220','I11','I6'],['w','D7','G6'],['r','220','J13','J18'],['w','D8','G18'],['r','220','I14','I20'],['w','D9','G20']],
 code:R`// Pour chaque chiffre : segments C, D, E, G, F, A, B (broches 3 à 9)
byte dessin[10][7] = {
  {1,1,1,0,1,1,1},  // 0
  {1,0,0,0,0,0,1},  // 1
  {0,1,1,1,0,1,1},  // 2
  {1,1,0,1,0,1,1},  // 3
  {1,0,0,1,1,0,1},  // 4
  {1,1,0,1,1,1,0},  // 5
  {1,1,1,1,1,1,0},  // 6
  {1,0,0,0,0,1,1},  // 7
  {1,1,1,1,1,1,⟦1|0⟧},  // 8
  {1,1,0,1,1,1,1}   // 9
};

void setup() {
  for (int i = 3; i <= 9; i++) pinMode(i, OUTPUT);
}

void afficher(int chiffre) {
  for (int i = 0; i < 7; i++) {
    digitalWrite(i + 3, dessin[chiffre][i]);
  }
}

void loop() {
  for (int n = 0; n <= 9; n++) {
    afficher(n);
    delay(400);
  }
}`,hint:'Pour le 8, tous les bâtonnets sont allumés.',
 ex:[['dessin[10][7]','Un tableau, comme une grille : 10 lignes (les chiffres) et 7 colonnes (les bâtonnets).'],['1 ou 0','Allumé ou éteint.']],
 see:'Les chiffres de 0 à 9 défilent, un peu plus de deux par seconde.',
 trouble:[['Le chiffre est bizarre','Un bâtonnet est mal branché. Vérifie : C→D3, D→D4, E→D5, G→D6, F→D7, A→D8, B→D9.'],['Rien ne s’allume','La patte du milieu (COM) doit aller au rail −. Et le point doit être en bas à droite.']],
 quiz:[['Quels bâtonnets dessinent le 1 ?',['B et C','A et D','Tous'],'Les deux bâtonnets de droite.'],['Que range-t-on dans un tableau ?',['Plusieurs valeurs','Une seule lettre','Des fils'],'C’est une boîte à plusieurs cases.']],
 defi:'Fais un compte à rebours de 9 à 0. Décollage !'},
{w:3,id:15,t:'Le chronomètre géant',sim:'seg4',story:'Ohm se prépare pour les Jeux robotiques. Il lui faut un vrai chronomètre à quatre chiffres.',
 learn:'tromper l’œil avec la vitesse',
 know:'Les quatre chiffres partagent les mêmes fils. La carte allume les bâtonnets un par un, si vite que ton œil les voit tous ensemble. Ici, c’est le monde à l’envers : LOW allume un bâtonnet.',
 long:'Beaucoup de fils ! Coche chaque étape, tu ne te perdras pas.',
 b:[['seg4',14],
  ['r','330','D14','D8'],['w','D7','A8'],['r','330','C15','C10'],['w','D6','A10'],['r','330','C17','C22'],['w','D4','A22'],['r','330','D18','D24'],['w','D3','A24'],['w','D2','A19'],
  ['w','D8','J14'],['r','330','H15','H9'],['w','D9','J9'],['r','330','I16','I11'],['w','D10','J11'],['w','D11','J17'],['w','D12','J18'],['r','330','H19','H25'],['w','D13','J25']],
 code:R`int segments[7] = {9, 13, 4, 6, 7, 10, 3};   // A B C D E F G
int positions[4] = {8, 11, 12, 2};           // de gauche à droite

byte dessin[10][7] = {   // A B C D E F G
  {1,1,1,1,1,1,0}, {0,1,1,0,0,0,0}, {1,1,0,1,1,0,1}, {1,1,1,1,0,0,1},
  {0,1,1,0,0,1,1}, {1,0,1,1,0,1,1}, {1,0,1,1,1,1,1}, {1,1,1,0,0,0,0},
  {1,1,1,1,1,1,1}, {1,1,1,1,0,1,1}
};

void setup() {
  for (int i = 0; i < 7; i++) {
    pinMode(segments[i], OUTPUT);
    digitalWrite(segments[i], HIGH);         // HIGH = éteint
  }
  for (int i = 0; i < 4; i++) pinMode(positions[i], OUTPUT);
}

void montrer(int place, int chiffre) {
  digitalWrite(positions[place], HIGH);      // choisit cette place
  for (int s = 0; s < 7; s++) {
    if (dessin[chiffre][s] == 1) {
      digitalWrite(segments[s], ⟦LOW|HIGH⟧);      // allume un seul bâtonnet
      delayMicroseconds(500);
      digitalWrite(segments[s], HIGH);     // et l'éteint
    }
  }
  digitalWrite(positions[place], LOW);
}

void loop() {
  int n = (millis() / 100) % 10000;          // dixièmes de seconde
  montrer(0, n / 1000);
  montrer(1, n / 100 % 10);
  montrer(2, n / 10 % 10);
  montrer(3, n % 10);
}`,hint:'Relis « À savoir » : sur cet afficheur, c’est le monde à l’envers.',
 ex:[['millis()','Le temps écoulé depuis le démarrage, en millièmes de seconde.'],['n % 10','Le reste de la division par 10 : c’est le dernier chiffre du nombre.'],['delayMicroseconds(500)','Une pause minuscule : une demi-milliseconde. Un seul bâtonnet brille à la fois, et la carte ne se fatigue pas.']],
 see:'Le nombre augmente dix fois par seconde : 0123 veut dire 12,3 secondes. Les quatre chiffres semblent allumés en même temps.',
 trouble:[['Des bâtonnets manquent','Vérifie la résistance et la broche de chaque segment.'],['Tout est mélangé','L’afficheur est peut-être à l’envers : les points sont en bas.'],['C’est un peu pâle','C’est normal : chaque bâtonnet brille un tout petit instant. Mets-toi à l’ombre pour mieux voir.'],['Ça scintille','Remplace 500 par 300.']],
 quiz:[['Pourquoi voit-on les 4 chiffres ensemble ?',['Ils s’allument très vite à tour de rôle','Il y a 4 cartes','C’est un miroir'],'C’est la persistance de ta vision, comme au cinéma.'],['27 % 10, ça donne ?',['7','2','2,7'],'Le reste de 27 divisé par 10, c’est 7.']],
 defi:'Remplace 100 par 1000 dans millis() / 100 : ton chronomètre compte maintenant les secondes.'},

/* ---------- MOTEURS ---------- */
{w:4,id:16,t:'Le bras qui salue',sim:'sweep',story:'Ohm veut dire bonjour. Donne vie à son bras avec un servomoteur !',
 learn:'commander un angle précis',
 know:'Un servomoteur sait se placer à l’angle que tu demandes, entre 0 et 180 degrés. Son fil orange reçoit les ordres.',
 b:[['off','Servomoteur SG90',['marron','rouge','orange']],['w','GND','M:marron'],['w','5V','M:rouge'],['w','D9','M:orange']],
 code:R`#include <Servo.h>

Servo bras;                    // notre moteur s'appelle bras

void setup() {
  bras.attach(⟦9|13|A0⟧);              // le fil orange est sur D9
}

void loop() {
  for (int angle = 30; angle <= 150; angle++) {
    bras.write(angle);         // va à cet angle
    delay(15);
  }
  for (int angle = 150; angle >= 30; angle--) {
    bras.write(angle);
    delay(15);
  }
}`,hint:'Le commentaire de la ligne te donne la réponse.',
 ex:[['#include <Servo.h>','Ajoute une bibliothèque : du code déjà écrit par d’autres.'],['bras.write(angle)','Demande au moteur d’aller à cet angle.']],
 see:'Le bras balaie doucement de 30° à 150°, puis revient.',
 trouble:[['« Servo.h: No such file »','Ouvre le gestionnaire de bibliothèques, cherche « Servo » par Arduino et installe-la.'],['Le bras ne bouge pas','Orange sur D9, rouge sur 5V, marron sur GND.'],['Il tremble ou la carte redémarre','Enlève ce qui gêne le bras. Ne le force jamais avec les doigts.']],
 quiz:[['Quel fil reçoit les ordres ?',['L’orange','Le rouge','Le marron'],'Rouge = +, marron = −, orange = signal.'],['Que contient une bibliothèque ?',['Du code déjà prêt','Des livres en papier','Des piles'],'On gagne du temps en réutilisant le travail des autres.']],
 defi:'Colle une petite main en papier sur le bras et fais-lui dire bonjour.'},
{w:4,id:17,t:'Le bras télécommandé',sim:'knob',story:'Prends les commandes ! Quand tu tournes le bouton, le bras d’Ohm t’imite.',
 learn:'relier un capteur à un moteur',
 know:'Tu combines deux pouvoirs que tu connais déjà : lire un potentiomètre (mission 4) et placer un servomoteur (mission 16).',
 b:[...rails,...pot(20,'A0'),['off','Servomoteur SG90',['marron','rouge','orange']],['w','-b28','M:marron'],['w','+b28','M:rouge'],['w','D9','M:orange']],
 code:R`#include <Servo.h>

Servo bras;

void setup() {
  bras.attach(9);
}

void loop() {
  int mesure = analogRead(A0);                // de 0 à 1023
  int angle = map(mesure, 0, 1023, 0, ⟦180|360|1023⟧);   // de 0 à 180 degrés
  bras.write(angle);
  delay(15);
}`,hint:'Quel est le plus grand angle d’un servomoteur ?',
 ex:[['map(mesure, 0, 1023, 0, 180)','Transforme la position du bouton en angle.']],
 see:'Le bras suit ta main : tu tournes, il tourne.',
 trouble:[['Le bras ne suit pas','La patte du milieu du potentiomètre va sur A0.'],['Il grogne au bout','Remplace 0, 180 par 20, 160 : tous les moteurs n’arrivent pas jusqu’au bout.']],
 quiz:[['Bouton au milieu (512) : quel angle environ ?',['90°','180°','10°'],'La moitié de 180, c’est 90.'],['Qui donne l’ordre au moteur ?',['La carte, avec ta mesure','Le potentiomètre tout seul','L’écran'],'La carte lit, calcule, puis commande.']],
 defi:'Fabrique une aiguille en carton et transforme ton montage en cadran.'},
{w:4,id:18,t:'Un pas après l’autre',sim:'step',story:'Ohm réapprend à marcher. Un pas… puis un autre… Doucement !',
 learn:'compter les pas d’un moteur',
 know:'Le moteur pas à pas avance par tout petits pas, très précis. Il lui faut environ 2048 pas pour faire un tour. La carte verte ULN2003 lui donne assez de force : ne le branche jamais directement sur la carte Uno.',
 b:[['off','Carte ULN2003 + moteur',['IN1','IN2','IN3','IN4','−','+']],['w','D5','M:IN1'],['w','D4','M:IN2'],['w','D3','M:IN3'],['w','D2','M:IN4'],['w','GND','M:−'],['w','5V','M:+']],
 extra:'Branche la fiche blanche du moteur dans la prise blanche de la carte verte. Elle n’entre que dans un sens.',
 code:R`#include <Stepper.h>

const int pasParTour = 2048;
Stepper moteur(pasParTour, 5, 3, 4, 2);   // cet ordre est important
int compteur = 0;

void setup() {
  Serial.begin(9600);
  moteur.setSpeed(10);          // 10 tours par minute
}

void loop() {
  moteur.step(⟦64|0|2048⟧);              // 64 petits pas
  compteur++;
  Serial.print("Avance numero ");
  Serial.println(compteur);
  delay(500);
}`,hint:'Le commentaire te dit combien de petits pas on veut.',
 ex:[['moteur.step(64)','Avance de 64 petits pas. 64 × 32 = 2048 : un tour complet en 32 avances.'],['compteur++','Compte une avance de plus.']],
 see:'Le moteur avance d’un petit cran, attend une demi-seconde, et recommence. Les avances sont comptées dans le moniteur série. Même entre deux pas, le moteur chauffe un peu : débranche l’USB quand tu as fini.',
 trouble:[['Il vibre sans tourner','Deux fils sont croisés : IN1→D5, IN2→D4, IN3→D3, IN4→D2. Dans le programme, garde bien l’ordre 5, 3, 4, 2.'],['Il tourne dans l’autre sens','Ce n’est pas grave ! Pour le changer, écris 2, 4, 3, 5 dans la ligne Stepper.'],['Rien ne bouge','Vérifie la fiche blanche, le + et le −.'],['La carte redémarre','Laisse reposer le moteur un moment et vérifie que rien ne le bloque.']],
 quiz:[['À quoi sert la carte verte ?',['Donner assez de force au moteur','Faire joli','Mesurer la température'],'Les broches de la carte Uno sont trop faibles pour un moteur.'],['64 pas à chaque fois : combien d’avances pour 2048 pas ?',['32','64','10'],'2048 ÷ 64 = 32.']],
 defi:'Colle un repère en papier sur l’axe et vérifie : fait-il un tour en 32 avances ?'},
{w:4,id:19,t:'L’accélérateur',sim:'speed',story:'Ohm sait marcher. Maintenant, il veut courir ! Fabrique son accélérateur.',
 learn:'régler la vitesse d’un moteur',
 know:'La carte lit le bouton et choisit la vitesse. Tout en bas, le moteur s’arrête.',
 b:[...rails,...pot(20,'A0'),['off','Carte ULN2003 + moteur',['IN1','IN2','IN3','IN4','−','+']],['w','D5','M:IN1'],['w','D4','M:IN2'],['w','D3','M:IN3'],['w','D2','M:IN4'],['w','-b27','M:−'],['w','+b28','M:+']],
 extra:'Branche la fiche blanche du moteur dans la carte verte.',
 code:R`#include <Stepper.h>

const int pasParTour = 2048;
Stepper moteur(pasParTour, 5, 3, 4, 2);

void setup() {
}

void loop() {
  int mesure = analogRead(A0);
  int vitesse = map(mesure, 0, 1023, 0, 10);   // de 0 à 10 tours par minute

  if (vitesse ⟦>|<⟧ 0) {
    moteur.setSpeed(vitesse);
    moteur.step(20);
  } else {
    for (int i = 2; i <= 5; i++) digitalWrite(i, LOW);   // le moteur se repose
  }
}`,hint:'On tourne seulement si la vitesse est plus grande que zéro.',
 ex:[['setSpeed(vitesse)','Règle la vitesse, en tours par minute.'],['if (vitesse > 0)','Si la vitesse est 0, on saute au « else » : on coupe le courant, et le moteur se repose sans chauffer.']],
 see:'Tourne le bouton : le moteur va plus vite, plus lentement, ou s’arrête. À petite vitesse, il réagit avec un peu de retard.',
 trouble:[['Le bouton ne change rien','Vérifie la patte du milieu sur A0.'],['Le moteur bloque à grande vitesse','Remplace 10 par 8 dans map(), et laisse-le reposer s’il chauffe.']],
 quiz:[['Que se passe-t-il si la vitesse vaut 0 ?',['Le moteur ne bouge pas','Il recule','Il explose'],'Le « if » saute les ordres du moteur.'],['Dans quelle unité est setSpeed ?',['Tours par minute','Kilomètres par heure','Secondes'],'C’est le nombre de tours en une minute.']],
 defi:'Colle un repère en papier sur l’axe et chronomètre un tour à fond. Trouves-tu environ 6 secondes ?'},

/* ---------- EXPLORATION ---------- */
{w:5,id:20,first:1,t:'Les oreilles de chauve-souris',sim:'sonar',story:'Dans le noir, Ohm se cogne partout. Donne-lui le super-pouvoir des chauves-souris !',
 learn:'mesurer une distance avec le son',
 know:'Le capteur envoie un cri trop aigu pour tes oreilles, puis il attend l’écho. Plus l’écho met de temps à revenir, plus l’objet est loin. Il mesure de 2 cm à 4 m.',
 b:[['on','Capteur HC-SR04',10,['Gnd','Echo','Trig','Vcc'],'Les deux yeux ronds regardent vers l’extérieur de la platine, dos à toi. Lis les noms imprimés : Gnd doit être à gauche et Vcc à droite.'],['w','GND','G10'],['w','D3','G11'],['w','D2','G12'],['w','5V','G13']],
 code:R`const int cri = 2;       // Trig
const int echo = 3;      // Echo

void setup() {
  Serial.begin(9600);
  pinMode(cri, OUTPUT);
  pinMode(echo, INPUT);
}

void loop() {
  digitalWrite(cri, LOW);
  delayMicroseconds(2);
  digitalWrite(cri, HIGH);      // un cri très court
  delayMicroseconds(10);
  digitalWrite(cri, LOW);

  float cm = pulseIn(⟦echo|cri⟧, HIGH) / 58.0;
  if (cm == 0) {
    Serial.println("Pas d'echo");
  } else {
    Serial.print("Distance : ");
    Serial.print(cm);
    Serial.println(" cm");
  }
  delay(1000);
}`,hint:'On mesure le temps que met… le son qui revient.',
 ex:[['pulseIn(echo, HIGH)','Chronomètre le retour de l’écho, en millionièmes de seconde.'],['/ 58.0','Le son fait 1 cm aller-retour en 58 millionièmes de seconde environ.'],['float','Un nombre à virgule.']],
 see:'Une distance s’affiche chaque seconde. Approche ta main : le nombre diminue.',
 trouble:[['Je lis « Pas d’echo »','Aucun son n’est revenu. L’objet est trop loin ou trop mou, ou un fil est mal placé : Trig sur D2, Echo sur D3.'],['Le capteur chauffe','Débranche tout de suite : le + et le − sont inversés.'],['Le nombre ne change pas','Trig sur D2, Echo sur D3, et moniteur série à 9600.'],['Les mesures sautent','Pose le capteur bien droit et vise un objet plat. Les choses molles, comme un pull, avalent l’écho.']],
 quiz:[['Quel animal utilise ce super-pouvoir ?',['La chauve-souris','Le chat','La tortue'],'On appelle cela l’écholocation.'],['L’écho revient très vite : l’objet est…',['Tout près','Très loin','Invisible'],'Peu de temps = petite distance.']],
 defi:'Mesure ton bureau avec Ohm, puis avec une règle. Qui est le plus précis ?'},
{w:5,id:21,first:1,t:'La lumière invisible',sim:'ir',story:'Des messages secrets traversent ta chambre : ceux des télécommandes. Ohm va les attraper !',
 learn:'recevoir les ordres d’une télécommande',
 know:'Une télécommande envoie de la lumière infrarouge, invisible pour nos yeux. Chaque touche a son propre code.',
 b:[['on','Récepteur infrarouge',10,['OUT','GND','VCC'],'La petite bosse est face à toi. Si ta pièce porte des lettres, ce sont elles qui ont raison.'],['w','D2','G10'],['w','GND','G11'],['w','5V','G12']],
 extra:'Si une languette en plastique dépasse de la télécommande, demande à l’adulte de la retirer.',
 lib:'Installe la bibliothèque « IRremote » en version 2.8. Une version plus récente ne comprend pas ce programme.',
 code:R`#include <IRremote.h>

IRrecv recepteur(⟦2|9|A0⟧);          // le récepteur est sur D2
decode_results message;

void setup() {
  Serial.begin(9600);
  recepteur.enableIRIn();       // ouvre l'oeil infrarouge
}

void loop() {
  if (recepteur.decode(&message)) {        // un message est arrivé ?
    Serial.print("Code : ");
    Serial.println(message.value, HEX);
    recepteur.resume();                    // prêt pour le suivant
  }
  delay(600);
}`,hint:'Lis le petit mot après // : il donne la broche.',
 ex:[['HEX','Écrit le nombre en hexadécimal : on compte avec 0 à 9, puis A à F.'],['resume()','Dit au récepteur : « Message lu, au suivant ! »']],
 see:'Chaque touche affiche un code. Si tu gardes le doigt sur la touche, tu verras souvent FFFFFFFF : cela veut dire « encore la même touche ».',
 trouble:[['Rien ne s’affiche','OUT va sur D2. Vise le récepteur à moins d’un mètre, loin du soleil. Demande à l’adulte de vérifier la pile.'],['Le programme est refusé','Tu as sûrement une version trop récente d’IRremote. Choisis 2.8 dans le gestionnaire de bibliothèques.'],['Mes codes sont différents de ceux d’un ami','Normal : chaque télécommande a ses propres codes.']],
 quiz:[['La lumière infrarouge est…',['Invisible pour nous','Verte','Un son'],'Astuce : la caméra de certains téléphones arrive à la voir !'],['Après 9, que vient-il en hexadécimal ?',['A','10','Z'],'…8, 9, A, B, C, D, E, F.']],
 defi:'Dresse la carte secrète de ta télécommande : note le code de cinq touches.'},
{w:5,id:22,first:1,t:'La station météo',sim:'dht',story:'Fait-il assez chaud pour sortir ? Ohm devient présentateur météo.',
 learn:'mesurer la température et l’humidité',
 know:'Le capteur DHT11 mesure la chaleur et la quantité d’eau cachée dans l’air. Il est précis à 2 °C près et a besoin de 2 secondes entre deux mesures.',
 b:[['on','Capteur DHT11',10,['S','+','−']],['w','D8','G10'],['w','5V','G11'],['w','GND','G12']],
 extra:'Lis bien les lettres sur TON capteur (S, +, −) avant de brancher. À l’envers, il chauffe !',
 lib:'Installe « DHT sensor library » d’Adafruit. Quand le logiciel propose d’installer aussi les autres bibliothèques, accepte.',
 code:R`#include <DHT.h>

DHT capteur(8, DHT11);

void setup() {
  Serial.begin(9600);
  capteur.begin();
}

void loop() {
  float temperature = capteur.⟦readTemperature|readHumidity⟧();
  float humidite = capteur.readHumidity();

  Serial.print("Temperature : ");
  Serial.print(temperature);
  Serial.print(" C   Humidite : ");
  Serial.print(humidite);
  Serial.println(" %");
  delay(2000);               // le capteur a besoin de 2 secondes
}`,hint:'Le mot anglais ressemble beaucoup au mot français.',
 ex:[['capteur.begin()','Réveille le capteur.'],['humidite','100 % : l’air ne peut plus contenir d’eau. Dans une maison, c’est souvent entre 40 et 60 %.']],
 see:'La température et l’humidité s’affichent toutes les 2 secondes. Souffle doucement : elles montent !',
 trouble:[['Le capteur est chaud','Débranche tout de suite, puis vérifie + et −.'],['Je vois « nan »','Le capteur ne répond pas : le fil S doit aller sur D8.'],['« DHT.h: No such file »','La bibliothèque n’est pas installée.']],
 quiz:[['Que se passe-t-il si tu souffles dessus ?',['L’humidité monte','Il s’éteint','L’humidité tombe à 0'],'Ton souffle est chaud et plein d’eau.'],['Pourquoi attendre 2 secondes ?',['Le capteur est lent','Pour économiser l’écran','Parce que c’est joli'],'Il lui faut ce temps pour une nouvelle mesure.']],
 defi:'Compare trois endroits secs : près de la fenêtre, au milieu de la pièce et près de la porte. Fais un tableau !'},
{w:5,id:23,t:'L’écran qui parle',sim:'lcd',story:'Fini les messages cachés dans l’ordinateur : Ohm va écrire sur son propre écran !',
 learn:'afficher du texte',
 know:'L’écran LCD1602 a 2 lignes de 16 lettres. Le potentiomètre règle le contraste, c’est-à-dire si les lettres sont bien noires.',
 long:'Garde ce montage : il servira dans les deux missions suivantes !',
 b:lcd,N:32,
 code:R`#include <LiquidCrystal.h>

LiquidCrystal ecran(12, 11, 5, 4, 3, 2);

void setup() {
  ecran.begin(16, 2);          // 16 lettres, 2 lignes
  ecran.print("Bonjour !");
  ecran.setCursor(0, ⟦1|2|16⟧);       // va sur la deuxieme ligne
  ecran.print("Je suis Ohm");
}

void loop() {
  ecran.noDisplay();           // cache le texte
  delay(500);
  ecran.display();             // montre le texte
  delay(500);
}`,hint:'La carte compte à partir de 0 : la première ligne est la ligne 0.',
 ex:[['setCursor(colonne, ligne)','Place le curseur. On compte à partir de 0 !'],['print("…")','Écrit le texte entre guillemets. Évite les accents : l’écran ne les connaît pas.']],
 see:'Tourne la platine d’un demi-tour pour lire. Le texte clignote toutes les demi-secondes. La lumière du fond reste allumée, c’est normal.',
 trouble:[['Le fond est allumé, mais sans texte','Tourne le potentiomètre tout doucement jusqu’à voir les lettres.'],['Je vois des carrés noirs','Vérifie RS→D12, E→D11, D4→D5, D5→D4, D6→D3, D7→D2 et RW→−.']],
 quiz:[['Combien de lettres sur une ligne ?',['16','2','32'],'16 lettres sur 2 lignes : LCD « 1602 ».'],['La première ligne porte le numéro…',['0','1','16'],'En informatique, on commence souvent à 0.']],
 defi:'Écris ton prénom et ton emoji texte préféré, par exemple :-)'},
{w:5,id:24,t:'Le gardien de l’eau',sim:'water',story:'La plante d’Ohm a soif ? Fabrique un gardien qui surveille l’eau.',
 learn:'afficher la mesure d’un capteur',
 know:'L’eau conduit un peu l’électricité. Plus les lignes brillantes du capteur sont mouillées, plus le nombre est grand. Ce n’est pas une mesure exacte en centimètres.',
 safe:'Ne trempe QUE les lignes brillantes. Le haut du capteur, la carte et les fils doivent rester secs. Pose le verre loin de l’ordinateur et sèche le capteur après.',
 N:32,b:[...lcd,['off','Capteur d’eau',['−','+','S']],['w','-b28','M:−'],['w','+b28','M:+'],['w','A0','M:S']],keep:19,
 code:R`#include <LiquidCrystal.h>

LiquidCrystal ecran(12, 11, 5, 4, 3, 2);

void setup() {
  ecran.begin(16, 2);
}

void loop() {
  int mesure = analogRead(A0);

  ecran.clear();                 // efface l'ecran
  ecran.print("Mesure : ");
  ecran.print(⟦mesure|"mesure"⟧);
  ecran.setCursor(0, 1);
  if (mesure > 220) {
    ecran.print("De l'eau !");
  } else {
    ecran.print("C'est sec...");
  }
  delay(300);
}`,hint:'Avec des guillemets, l’écran écrirait le mot au lieu du nombre.',
 ex:[['clear()','Efface tout avant d’écrire à nouveau.'],['mesure > 220','Au-dessous de 220, on considère que c’est sec.']],
 see:'Le nombre augmente quand tu plonges les lignes brillantes dans un verre d’eau.',
 trouble:[['Toujours 0','Vérifie S→A0, + et −. Mouille un peu plus le capteur.'],['Les mesures deviennent bizarres','Sèche bien le capteur : l’eau finit par l’abîmer.'],['L’écran est vide','Règle le contraste avec le potentiomètre.']],
 quiz:[['Quelle partie peut toucher l’eau ?',['Les lignes brillantes seulement','Tout le capteur','La carte Uno'],'L’électronique du haut doit rester sèche.'],['print("mesure") affiche…',['Le mot mesure','Le nombre mesuré','Rien'],'Entre guillemets, c’est du texte.']],
 defi:'Change 220 pour que l’alerte arrive exactement quand le verre est à moitié plein.'},
{w:5,id:25,first:1,retire:'le capteur d’eau et ses 3 fils',t:'La manette de jeu',sim:'joy',story:'Ohm adore les jeux vidéo. Branche-lui un joystick, comme sur une vraie manette !',
 learn:'lire deux axes et un bouton',
 know:'Un joystick, c’est deux potentiomètres : un pour gauche-droite (X), un pour haut-bas (Y). Au repos, chacun donne environ 512. Et en appuyant dessus, on déclenche un bouton.',
 N:32,b:[...lcd,['off','Joystick',['GND','+5V','VRX','VRY','SW']],['w','-b28','M:GND'],['w','+b28','M:+5V'],['w','A0','M:VRX'],['w','A1','M:VRY'],['w','D6','M:SW']],keep:19,
 code:R`#include <LiquidCrystal.h>

LiquidCrystal ecran(12, 11, 5, 4, 3, 2);

void setup() {
  ecran.begin(16, 2);
  pinMode(6, INPUT_PULLUP);      // le bouton du joystick
}

void loop() {
  int x = analogRead(A0);
  int y = analogRead(⟦A1|A0|6⟧);

  ecran.clear();
  ecran.print("X=");
  ecran.print(x);
  ecran.setCursor(8, 0);
  ecran.print("Y=");
  ecran.print(y);
  ecran.setCursor(0, 1);
  if (digitalRead(6) == LOW) {   // LOW = on appuie
    ecran.print("Bouton : OUI");
  } else {
    ecran.print("Bouton : NON");
  }
  delay(150);
}`,hint:'A0 est déjà pris par X.',
 ex:[['INPUT_PULLUP','La carte garde la broche à HIGH toute seule. Quand on appuie, elle passe à LOW.'],['setCursor(8, 0)','Écrit au milieu de la première ligne.']],
 see:'X et Y changent quand tu bouges le joystick. Appuie dessus : « Bouton : OUI ».',
 trouble:[['X ou Y ne bouge pas','VRX sur A0 et VRY sur A1.'],['Le bouton ne marche pas','SW doit aller sur D6.'],['L’écran scintille','C’est normal : on l’efface à chaque tour.']],
 quiz:[['Au repos, X vaut environ…',['512','0','1023'],'Le milieu entre 0 et 1023.'],['Un joystick contient…',['Deux potentiomètres et un bouton','Un moteur','Un haut-parleur'],'Un pour chaque direction, plus le bouton.']],
 defi:'Affiche « GAUCHE » ou « DROITE » selon la valeur de X.'},
{w:5,id:26,t:'La main chaude',sim:'therm',story:'Ohm voudrait savoir si ta main est chaude. Un minuscule capteur va l’aider.',
 learn:'observer une mesure qui change',
 know:'La thermistance est une petite perle noire. Plus elle est chaude, plus elle laisse passer le courant. Tu peux la mettre dans les deux sens.',
 b:[...rails,['two','Thermistance','D20','D22'],['w','+b20','A20'],['w','A0','A22'],['r','10k','B22','-b22']],
 code:R`void setup() {
  Serial.begin(⟦9600|5|1023⟧);          // vitesse de la messagerie
}

void loop() {
  int mesure = analogRead(A0);
  Serial.print("Mesure : ");
  Serial.println(mesure);
  delay(200);
}`,hint:'C’est le nombre que tu choisis aussi en bas du moniteur série.',
 ex:[['Serial.begin(9600)','Les deux côtés doivent parler à la même vitesse.'],['print et println','println va à la ligne après avoir écrit.']],
 see:'Autour de 400 à 550 à température ambiante. Pince la perle entre tes doigts : le nombre monte. Lâche : il redescend. Ce ne sont pas des degrés !',
 trouble:[['Le nombre ne change pas','Vérifie la résistance de 10 kΩ entre A0 et le rail −.'],['Toujours 0 ou 1023','A0 doit être dans la même colonne que la thermistance ET la résistance.']],
 quiz:[['Quand la perle chauffe, la mesure…',['Monte','Descend','Devient rouge'],'Dans ce montage, plus de chaleur = plus de courant = plus grand nombre.'],['Le nombre affiché est-il en degrés ?',['Non, c’est une mesure brute','Oui, en °C'],'Il faudrait un calcul pour le transformer en degrés.']],
 defi:'Concours de mains chaudes : qui fait monter le nombre le plus haut en 20 secondes ?'},

/* ---------- LABO FINAL ---------- */
{w:6,id:27,t:'Le ventilateur d’Ohm',sim:'motor',story:'Après tous ces efforts, Ohm a chaud ! Construis son ventilateur. Pas besoin de programme cette fois.',
 learn:'faire tourner un moteur sans danger pour la carte',
 know:'Ce petit moteur tourne dès qu’il a du courant. Si on échange ses deux fils, il tourne dans l’autre sens. Il accepte 6 V au maximum.',
 safe:'Garde les doigts, les cheveux et les fils loin de l’hélice. On utilise le module d’alimentation, car ce moteur est trop gourmand pour la carte Uno. Demande à un adulte de vérifier avant d’allumer.',
 b:[['psu'],['off','Moteur + hélice',['rouge','noir']],['w','+b20','M:rouge'],['w','-b20','M:noir']],
 extra:'Vérifie avec ton adulte que le cavalier du bas est sur 3,3 V. Branche ensuite l’adaptateur du module, éloigne les doigts, puis appuie sur l’interrupteur. La carte Uno reste rangée.',
 see:'L’hélice tourne. Éteins le module : elle s’arrête.',
 trouble:[['Il ne tourne pas','Lance l’hélice d’une pichenette, moteur éteint, pour voir si elle est libre. Vérifie le voyant du module.'],['Il souffle du mauvais côté','Échange les deux fils du moteur.'],['Il chauffe','Éteins et laisse-le refroidir. Ne dépasse jamais 6 V.']],
 quiz:[['Comment inverser le sens du moteur ?',['Échanger ses deux fils','Retourner la platine','Souffler dessus'],'Le courant passe dans l’autre sens, donc le moteur aussi.'],['Pourquoi ne pas l’alimenter avec la carte Uno ?',['Il demande trop de courant','Il est trop petit','Il est trop bruyant'],'Il pourrait l’abîmer. Le module est plus costaud.']],
 defi:'Avec ton adulte, module éteint et débranché : colle un petit disque de papier colorié au centre de l’hélice. Que deviennent les couleurs quand il tourne ?'},
{w:6,id:28,first:1,t:'Le bouton invisible',sim:'touch',story:'Ohm veut sentir quand on lui fait un câlin. Donne-lui le sens du toucher !',
 learn:'utiliser un capteur tactile',
 know:'Comme l’écran d’un téléphone, ce capteur sent ton doigt sans qu’on appuie. Il marche même à travers une feuille de papier, mais pas à travers du métal.',
 b:[['off','Capteur tactile',['GND','VCC','SIG']],['w','GND','M:GND'],['w','5V','M:VCC'],['w','D8','M:SIG']],
 code:R`#define TOUCHER 8

void setup() {
  pinMode(TOUCHER, INPUT);
  Serial.begin(9600);
}

void loop() {
  bool touche = ⟦digitalRead|analogWrite⟧(TOUCHER);   // 1 = touché, 0 = rien

  if (touche) {
    Serial.println("1 - Oh, un calin !");
  } else {
    Serial.println("0 - Il y a quelqu'un ?");
  }
  delay(1000);
}`,hint:'On veut lire un état : oui ou non.',
 ex:[['bool','Une valeur qui ne peut être que vraie (1) ou fausse (0).']],
 see:'Chaque seconde, un message : 0 si tu ne touches pas, 1 si tu touches. Garde le doigt posé au moins une seconde.',
 trouble:[['Toujours 0','SIG va sur D8. Éloigne le capteur des objets en métal.'],['Il est lent la première fois','Il s’était endormi pour économiser l’énergie. Il est plus rapide ensuite.']],
 quiz:[['À travers quoi ne marche-t-il pas ?',['Du métal','Du papier','Du plastique fin'],'Le métal bloque la détection.'],['Combien de valeurs pour un bool ?',['2','10','1024'],'Vrai ou faux, c’est tout.']],
 defi:'Cache le capteur sous une feuille décorée : bouton secret ! Ajoute la LED de la mission 1 pour qu’elle s’allume quand tu touches.'},
{w:6,id:29,first:1,t:'Le code secret',sim:'keypad',story:'Dernière porte ! Le cœur d’Ohm est protégé par un clavier. À toi de le connecter pour le réveiller.',
 learn:'lire un clavier de 16 touches',
 know:'Les 16 touches sont rangées en 4 lignes et 4 colonnes. Avec 8 fils, la carte cherche où la ligne et la colonne se croisent, comme à la bataille navale.',
 b:[['off','Clavier 4 × 4',['L1','L2','L3','L4','C1','C2','C3','C4']],['w','D9','M:L1'],['w','D8','M:L2'],['w','D7','M:L3'],['w','D6','M:L4'],['w','D5','M:C1'],['w','D4','M:C2'],['w','D3','M:C3'],['w','D2','M:C4']],
 lib:'Installe la bibliothèque « Keypad » (de Mark Stanley et Alexander Brevig).',
 code:R`#include <Keypad.h>

char touches[4][4] = {
  {'1','2','3','A'},
  {'4','⟦5|0|B⟧','6','B'},
  {'7','8','9','C'},
  {'*','0','#','D'}
};
byte lignes[4]   = {9, 8, 7, 6};
byte colonnes[4] = {5, 4, 3, 2};

Keypad clavier = Keypad(makeKeymap(touches), lignes, colonnes, 4, 4);

void setup() {
  Serial.begin(9600);
}

void loop() {
  char touche = clavier.getKey();
  if (touche) {                    // une touche est appuyee ?
    Serial.println(touche);
  }
}`,hint:'Regarde un clavier de téléphone : qu’y a-t-il entre le 4 et le 6 ?',
 ex:[['char','Une seule lettre ou un seul signe, entre apostrophes.'],['getKey()','Donne la touche appuyée, ou rien du tout.']],
 see:'Chaque touche appuyée s’écrit dans le moniteur série.',
 trouble:[['Rien ne s’affiche','Règle le moniteur série sur 9600 et vérifie les 8 fils.'],['La mauvaise touche s’affiche','Les fils sont dans le désordre. Refais-les un par un, de D9 à D2.'],['Toute une ligne ne marche pas','Un seul fil est en cause : si 1, 2, 3 et A ne marchent pas, regarde L1 (D9).']],
 quiz:[['Combien de fils pour 16 touches ?',['8','16','4'],'4 lignes + 4 colonnes = 8 fils.'],['La touche 5 est au croisement de…',['Ligne 2, colonne 2','Ligne 1, colonne 5','Ligne 5, colonne 1'],'Comme à la bataille navale !']],
 defi:'Mission ultime : combine ce clavier avec le servomoteur pour fabriquer un coffre-fort qui s’ouvre avec TON code. Attention, D9 est déjà prise : branche le servomoteur sur D10 et écris attach(10).'}
];
if (typeof module !== 'undefined') module.exports = {MISSIONS, WORLDS};
