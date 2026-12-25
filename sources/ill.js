/* Illustrations : tout est dessiné ici, sans image externe. */
const CALM=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion:reduce)').matches;
const svg=(w,h,s,alt='')=>`<svg viewBox="0 0 ${w} ${h}" ${alt?`role="img" aria-label="${alt}"`:'aria-hidden="true"'}>${s}</svg>`;
const rc=(x,y,w,h,f,r=6,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const ci=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const pa=(d,c,w=3,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round"/>`;
const tx=(x,y,s,z=18,f='#17302b',a='middle',e='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" text-anchor="${a}" font-weight="700" ${e}>${s}</text>`;
const G='#9aa39f',ring=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="none" stroke="#17302b" stroke-width="8"/><rect class="hl" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="none" stroke="#ffc53d" stroke-width="5"/>`;
/* ---- Pièces (120 x 90) ---- */
const bigLed=(c)=>pa('M52 52v33M68 52v24',G,4)+`<path d="M42 54V30a18 18 0 0 1 36 0v24z" fill="${c}" stroke="#0003"/>`+rc(38,50,44,7,c,2)+pa('M52 32a9 9 0 0 1 6-9','#fff9',4);
const resPic=b=>pa('M6 45h108',G,4)+rc(28,31,64,28,'#e7cfa0',13,'stroke="#a98c55"')+b.map((c,i)=>rc(37+i*12,31,6,28,c,0)).join('')+rc(80,32,5,26,'#c9a227',0);
const res5=b=>pa('M6 45h108',G,4)+rc(28,31,64,28,'#9cc7e0',13,'stroke="#5a8aa5"')+b.map((c,i)=>rc(36+i*10+(i===4?4:0),31,5,28,c,0)).join('');
const modPic=(n,s='')=>rc(16,12,88,54,'#235b8f',6)+s+[0,1,2,3].slice(0,n).map(i=>pa(`M${60-(n-1)*8+i*16} 66v16`,'#e0a05a',4)).join('');
const PIC={
 uno:rc(18,14,92,62,'#0f7288',7)+rc(8,22,26,18,'#b9c2c0',2)+rc(10,54,20,14,'#222',2)+rc(44,17,60,7,'#142623',1)+rc(50,66,54,7,'#142623',1)+rc(56,44,42,11,'#222',1)+tx(76,39,'UNO',12,'#fff'),
 usb:pa('M32 45C46 4 72 86 88 45','#2f6fde',7)+rc(6,33,28,24,'#cfd6d3',3)+rc(12,38,8,5,'#444',0)+rc(12,47,8,5,'#444',0)+rc(86,31,28,28,'#cfd6d3',6)+rc(94,38,13,14,'#444',2),
 bread:rc(6,14,108,62,'#f0f1ea',5,'stroke="#bfc4b5" stroke-width="2"')+pa('M12 20h96M12 70h96','#d8343c',1.5)+rc(6,42,108,6,'#d3d7c9',0)+[27,32,37,53,58,63].map(y=>[...Array(15)].map((_,i)=>rc(14+i*6.6,y,2.6,2.6,'#7f8a85',0)).join('')).join(''),
 wires:[['#d8343c',16],['#222',38],['#e07b00',60]].map(([c,y])=>pa(`M20 ${y}C44 ${y-14} 76 ${y+30} 100 ${y+10}`,c,6)+pa(`M8 ${y+2}L20 ${y}M100 ${y+10}l12 2`,G,3)).join(''),
 led:bigLed('#e5383b'),ledy:bigLed('#f2b705'),ledg:bigLed('#2fa84f'),
 r220:resPic(['#c62828','#c62828','#6d4323']),r330:resPic(['#ef7d00','#ef7d00','#6d4323']),r10k:resPic(['#6d4323','#111','#ef7d00']),
 r5a:res5(['#c62828','#c62828','#111','#111','#6d4323']),r5b:res5(['#6d4323','#111','#111','#c62828','#6d4323']),
 btn:rc(32,18,56,52,'#3a4643',7)+ci(60,44,17,'#e8ecea')+pa('M40 18V6M80 18V6M40 70v12M80 70v12',G,5),
 pot:rc(24,14,72,54,'#2f6fde',7)+ci(60,40,19,'#e8ecea')+pa('M60 40l10-12','#445',5)+pa('M42 68v16M60 68v16M78 68v16',G,4),
 buz:ci(60,40,32,'#222b29')+ci(60,40,7,'#56625e')+tx(40,30,'+',18,'#fff')+pa('M48 70v16M72 70v12',G,4),
 ldr:pa('M50 50v34M70 50v34',G,4)+`<ellipse cx="60" cy="36" rx="30" ry="22" fill="#e88a6d" stroke="#b55a3f" stroke-width="2"/>`+pa('M40 30h10v12h10V28h10v14h10','#8e2f1b',3),
 therm:pa('M54 44v42M66 44v42',G,3)+ci(60,32,16,'#222'),
 tilt:pa('M52 60v26M68 60v26',G,4)+rc(42,8,36,54,'#c9a24a',8)+ci(60,22,9,'#eef1ef','stroke="#777"'),
 rgb:pa('M42 54v24M54 54v32M66 54v24M78 54v20',G,4)+`<defs><linearGradient id="pg"><stop offset="0" stop-color="#ff5a5a"/><stop offset=".5" stop-color="#5fe07a"/><stop offset="1" stop-color="#5a8bff"/></linearGradient></defs><path d="M36 54V32a24 24 0 0 1 48 0v22z" fill="url(#pg)"/>`,
 chip:pa([...Array(8)].map((_,i)=>`M${20+i*11.4} 22v-10M${20+i*11.4} 62v10`).join(''),G,4)+rc(10,22,100,40,'#1d2523',4)+ci(11,42,7,'#8d9692')+tx(64,47,'74HC595',14,'#fff'),
 seg1:rc(32,4,56,82,'#1d2523',5)+tx(58,66,'8',62,'#ff5a4d','middle','font-family="Consolas,monospace"')+ci(80,70,4,'#ff5a4d'),
 seg4:rc(6,18,108,54,'#1d2523',5)+tx(60,60,'1234',44,'#ff5a4d','middle','font-family="Consolas,monospace"'),
 lcd:rc(4,14,112,60,'#1f7a4a',5)+rc(12,24,96,38,'#a9c934',3)+tx(60,49,'Bonjour!',19,'#1b2a05','middle','font-family="Consolas,monospace"'),
 sonar:modPic(4,ci(40,38,19,'#c9d0cd')+ci(40,38,12,'#333')+ci(80,38,19,'#c9d0cd')+ci(80,38,12,'#333')),
 ir:pa('M48 48v36M60 48v36M72 48v36',G,4)+rc(38,10,44,40,'#222b29',5)+ci(60,30,13,'#3f4b47'),
 dht:modPic(3,rc(32,17,56,42,'#38b3e6',4)+[0,1,2].map(j=>[0,1,2,3].map(i=>rc(40+i*11,23+j*11,7,7,'#1b7ba6',1)).join('')).join('')),
 servo:rc(26,28,66,46,'#2f6fde',5)+rc(12,38,94,8,'#2558b0',2)+ci(46,24,11,'#e8ecea')+pa('M46 24L88 10','#fff',9)+pa('M46 24L88 10','#cdd5d2',5)+pa('M92 62h22M92 67h22M92 72h22','#e07b00',3),
 step:ci(38,42,30,'#b9c2c0')+ci(38,42,7,'#d9a531')+rc(74,20,42,46,'#2c9a4b',4)+rc(80,30,12,26,'#222',2)+pa('M66 42h16','#e07b00',5)+[0,1,2,3].map(i=>ci(106,28+i*10,3,'#ff5a4d')).join(''),
 water:rc(42,4,36,30,'#a92c2c',4)+rc(42,34,36,50,'#c74444',3)+pa('M48 38v42M54 38v42M60 38v42M66 38v42M72 38v42','#f3c78f',2.5),
 joy:rc(22,20,76,62,'#222b29',7)+ci(60,48,24,'#3f4b47')+ci(56,38,18,'#111')+ci(52,33,8,'#444'),
 motor:rc(28,30,48,34,'#b9c2c0',8)+rc(70,34,14,26,'#f2b705',3)+pa('M28 47H14','#777',5)+pa('M14 47C2 30 4 12 12 10S22 30 14 47C24 66 22 84 14 84S4 64 14 47','#e07b00',2,'#f6b06a')+pa('M84 40h24','#d8343c',4)+pa('M84 54h24','#222',4),
 touch:modPic(3,ci(60,38,18,'none','stroke="#fff" stroke-width="3"')+ci(60,38,8,'#fff')),
 keypad:rc(26,2,68,72,'#222b29',5)+[0,1,2,3].map(j=>[0,1,2,3].map(i=>rc(32+i*15,8+j*16,11,11,i===3?'#d8343c':'#5a8bff',2)).join('')).join('')+pa('M44 74v14M52 74v14M60 74v14M68 74v14M76 74v14','#555',4),
 psu:rc(10,24,100,40,'#222b29',5)+rc(2,32,20,22,'#555',2)+rc(28,14,20,16,'#cfd6d3',2)+rc(56,34,10,16,'#f2b705',2)+rc(76,34,10,16,'#f2b705',2)+ci(98,34,5,'#3ddc68')+pa('M34 64v14M46 64v14M74 64v14M86 64v14',G,4),
 adapt:rc(12,16,46,46,'#333',7)+pa('M24 16V4M46 16V4',G,5)+pa('M58 40C84 40 70 74 94 74','#333',5)+rc(92,66,24,16,'#555',3)+tx(35,45,'9 V',15,'#fff')
};
const pic=(k,alt='')=>svg(120,90,PIC[k],alt);
/* nom affiché -> dessin + explication toute simple */
const PARTS=[[/^Carte Uno/,'uno','Le cerveau. Elle obéit à ton programme.'],[/^Câble USB/,'usb','Il relie la carte à l’ordinateur et lui apporte l’électricité.'],[/^Platine/,'bread','Une plaque pleine de trous pour relier les pièces, sans colle.'],[/^Fils/,'wires','Ils transportent l’électricité d’un trou à l’autre.'],
[/^LED rouge/,'led','Une mini-lampe. Elle a un sens : longue patte vers le +.'],[/^LED jaune/,'ledy','Une mini-lampe jaune, avec le même sens que la rouge.'],[/^LED verte/,'ledg','Une mini-lampe verte, avec le même sens que la rouge.'],[/^Résistance 220/,'r220','Elle freine l’électricité pour protéger la LED.'],[/^Résistance 330/,'r330','Comme la 220 Ω, mais elle freine un peu plus.'],[/^Résistance 10/,'r10k','Elle freine beaucoup : elle aide la carte à bien lire.'],
[/^Bouton/,'btn','Tant que tu appuies, l’électricité passe.'],[/^Potentio/,'pot','Un bouton que l’on tourne, comme celui du volume.'],[/^Buzzer actif/,'buz','Il fait « biiip » dès qu’il a du courant.'],[/^Buzzer passif/,'buz','Un mini haut-parleur : c’est toi qui choisis la note.'],[/^LED RGB/,'rgb','Trois lampes en une : rouge, verte et bleue.'],[/^Photo/,'ldr','Un œil : il sent s’il fait jour ou noir.'],[/^Capteur d’incl/,'tilt','Une bille roule dedans quand on le penche.'],[/^Puce/,'chip','Elle commande huit LED avec trois fils.'],[/^Afficheur à 1/,'seg1','Il dessine un chiffre avec des bâtonnets lumineux.'],[/^Afficheur à 4/,'seg4','Quatre chiffres côte à côte.'],
[/^Servo/,'servo','Un moteur qui se place à l’angle demandé.'],[/ULN2003/,'step','Un moteur très précis et sa petite carte verte.'],[/HC-SR04/,'sonar','Il mesure les distances grâce à l’écho.'],[/^Récepteur/,'ir','Il reçoit les signaux de la télécommande.'],[/DHT11/,'dht','Il mesure la température et l’humidité.'],[/^Écran/,'lcd','Deux lignes de seize lettres.'],[/d’eau/,'water','Il sent l’eau sur ses lignes brillantes.'],[/^Joystick/,'joy','Comme sur une manette de jeu.'],[/^Therm/,'therm','Une petite perle qui sent la chaleur.'],[/^Moteur/,'motor','Il fait tourner l’hélice.'],[/^Module d/,'psu','Il donne de l’énergie à la platine.'],[/^Adapt/,'adapt','La source d’énergie du module.'],[/tactile/,'touch','Il sent ton doigt sans que tu appuies.'],[/^Clavier/,'keypad','Seize touches, comme un digicode.']];
const partOf=n=>PARTS.find(p=>p[0].test(n));
const picOfStep=p=>({w:'wires',r:'r'+p[1],led:{red:'led',yellow:'ledy',green:'ledg'}[p[1]],btn:'btn',pot:'pot',rgb:'rgb',chip:'chip',seg1:'seg1',seg4:'seg4',psu:'psu'})[p[0]]||partOf(p[1])[1];
/* ---- Grandes scènes (480 x 270) ---- */
const at=(x,y,z,k)=>`<g transform="translate(${x} ${y}) scale(${z})">${PIC[k]}</g>`;
const scene=(s,alt)=>svg(480,270,rc(0,0,480,270,'#e3efe6',0)+s,alt);
const arrow=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),p=(d)=>`${x2-15*Math.cos(a+d)} ${y2-15*Math.sin(a+d)}`;return pa(`M${x1} ${y1}L${x2} ${y2}M${p(.55)}L${x2} ${y2}L${p(-.55)}`,'#c25e00',6)};
const pc=(x,y,z=1)=>`<g transform="translate(${x} ${y}) scale(${z})">${rc(10,0,120,78,'#17302b',7)}${rc(17,7,106,64,'#fff',3)}${pa('M26 20h50M26 32h70M32 44h40M26 56h26','#0f7288',5)}${rc(0,80,140,11,'#7d8a86',4)}</g>`;
function loopScene(mode){ // ferme | ouvert | envers
 const on=mode==='ferme',p='M130 60H350V205H130Z';
 return scene(pa(mode==='ouvert'?'M130 100V60H215M270 60H350V205H130V175':p,'#c25e00',7)+rc(96,96,68,82,'#333',8)+rc(96,96,68,26,'#d9a531',8)+rc(116,84,28,14,'#8d9692',3)+tx(130,117,'+',24,'#222')+tx(130,168,'−',26,'#fff')+rc(206,190,72,30,'#e7cfa0',13,'stroke="#a98c55" stroke-width="2"')+['#c62828','#c62828','#6d4323'].map((c,i)=>rc(216+i*13,190,7,30,c,0)).join('')+rc(262,192,6,26,'#c9a227',0)+tx(242,246,'résistance',18)+
 (on?ci(350,130,62,'#ffd02e','opacity=".45"'):'')+`<g transform="rotate(${mode==='envers'?-90:90} 350 132) translate(290 87)">${''}</g>`+
 `<g transform="translate(350 132) rotate(${mode==='envers'?180:0})"><path d="M-24 -22H24L0 20Z" fill="${on?'#ff3b3b':'#b98a8a'}" stroke="#17302b" stroke-width="3"/>${pa('M-24 22H24','#17302b',5)}</g>`+tx(426,138,on?'Allumée':'Éteinte',18)+
 (mode==='ouvert'?pa('M215 60l48-30','#c25e00',7)+tx(243,96,'coupé !',19,'#a11d23'):'')+(mode==='envers'?tx(350,50,'à l’envers !',19,'#a11d23'):'')+
 (on&&!CALM?[0,1,2,3,4,5].map(i=>`<circle r="6" fill="#ffd02e" stroke="#7a5200" stroke-width="1.5"><animateMotion dur="5s" begin="-${i*.83}s" repeatCount="indefinite" path="M130 90V60H350V205H130V180"/></circle>`).join(''):''),
 {ferme:'Circuit fermé : la pile, les fils, la LED et la résistance forment une boucle, la LED est allumée',ouvert:'Le fil est coupé, la LED est éteinte',envers:'La LED est branchée à l’envers, elle est éteinte'}[mode]);}
/* La carte Uno en grand. hl = zone entourée */
const ZONES={usb:[36,42,80,58],jack:[44,186,72,52],num:[150,20,300,48],p13:[179,20,24,48],gndh:[156,20,24,48],power:[186,204,136,56],v5:[214,204,24,56],gnd:[236,204,48,56],ana:[322,204,140,56],a0:[322,204,24,56],L:[150,84,42,30],on:[404,84,44,30],reset:[112,24,36,32]};
function unoBig(hl,zoom){const D=['GND','13','12','~11','~10','~9','8','7','~6','~5','4','~3','2'],P=['3V3','5V','GND','GND','VIN','','A0','A1','A2','A3','A4','A5'];
 let s=rc(80,16,386,246,'#0f7288',12)+rc(40,46,72,50,'#c3cbc8',3)+tx(76,77,'USB',17)+rc(48,190,64,44,'#222',4)+rc(116,28,28,24,'#cfd6d3',3)+ci(130,40,8,'#a11d23')+rc(200,136,150,34,'#1b2321',4)+tx(275,158,'cerveau',16,'#fff')+
 rc(156,90,14,10,'#ffc53d',2)+tx(182,102,'L',17,'#fff')+rc(410,90,14,10,'#3ddc68',2)+tx(438,102,'ON',14,'#fff');
 D.forEach((l,i)=>{const x=168+i*22.6;s+=rc(x-7,25,14,14,'#142623',1)+tx(x,56,l,i?11.5:10,'#fff')});P.forEach((l,i)=>{if(!l)return;const x=200+i*(i>5?22.4:22);s+=rc(x-7,238,14,14,'#142623',1)+tx(x,229,l,10,'#fff')});
 if(hl)s+=[].concat(hl).map(h=>ring(...ZONES[h])).join('');
 const z=zoom&&ZONES[hl]?(()=>{const[x,y,w,h]=ZONES[hl],W=Math.max(w+60,220),H=W*270/480;return`${Math.max(0,Math.min(480-W,x+w/2-W/2))} ${Math.max(0,Math.min(270-H,y+h/2-H/2))} ${W} ${H}`})():'0 0 480 270';
 return`<svg viewBox="${z}" role="img" aria-label="Dessin de la carte Uno">${rc(0,0,480,270,'#e3efe6',0)}${s}</svg>`;}
/* Fenêtre du logiciel Arduino. hl = zone, o = options */
const IZ={verif:[14,44,34,32],send:[50,44,34,32],board:[122,44,196,32],serial:[436,44,34,32],edit:[48,82,424,112],out:[48,200,424,62],baud:[338,202,132,28],file:[8,20,62,22]};
function ide(hl,o={}){const code=o.code||['void setup() {','  pinMode(LED_BUILTIN, OUTPUT);','}','void loop() {','  …'];
 let s=rc(0,0,480,270,'#fff',0)+rc(0,0,480,20,'#dfe5e2',0)+tx(10,15,(o.name||'Blink')+' | Arduino IDE',12,'#17302b','start')+tx(16,36,'Fichier',13,'#17302b','start')+tx(76,36,'Modifier   Croquis   Outils   Aide',13,'#17302b','start','xml:space="preserve"')+
 rc(0,42,480,36,'#0b7f85',0)+ci(31,60,13,'#e6f6f5')+pa('M25 60l5 5 8-10','#0b7f85',3.5)+ci(67,60,13,'#e6f6f5')+pa('M60 60h13M68 55l5 5-5 5','#0b7f85',3.5)+rc(126,48,188,24,'#fff',4)+tx(136,65,o.board||'Arduino Uno',14,'#17302b','start')+pa('M298 57l5 6 5-6','#17302b',2.5)+ci(451,58,8,'none','stroke="#fff" stroke-width="3"')+pa('M457 64l6 6','#fff',3.5)+
 rc(0,78,42,192,'#eef2ef',0)+[96,126,156,186].map(y=>rc(12,y,18,18,'#a9b8b2',3)).join('')+(o.empty?'':code.map((l,i)=>tx(56,103+i*20,esc0(l),14,/^\/\//.test(l)?'#6c7a74':'#0f5d6b','start','font-family="Consolas,monospace" xml:space="preserve"')).join(''))+
 rc(42,198,438,72,'#1c2826',0)+tx(56,222,o.out||'',15,o.bad?'#ff9d92':'#8ff0b0','start');
 if(o.mon)s+=tx(56,222,'Moniteur série',14,'#8ff0b0','start')+rc(342,206,124,20,'#fff',3)+tx(404,221,'9600 baud',13)+o.mon.map((l,i)=>tx(56,242+i*18,l,14,'#fff','start','font-family="Consolas,monospace"')).join('');
 if(o.menu==='ex')s+=rc(8,42,150,96,'#fff',4,'stroke="#8d9692"')+tx(18,64,'Nouveau croquis',13,'#17302b','start')+tx(18,86,'Ouvrir…',13,'#17302b','start')+rc(10,94,146,24,'#cfe8d6',2)+tx(18,111,'Exemples            ›',13,'#17302b','start','xml:space="preserve"')+rc(158,94,120,52,'#fff',4,'stroke="#8d9692"')+rc(160,96,116,24,'#cfe8d6',2)+tx(168,113,'01.Basics        ›',13,'#17302b','start','xml:space="preserve"')+tx(168,136,'02.Digital',13,'#17302b','start')+rc(278,94,120,74,'#fff',4,'stroke="#8d9692"')+tx(288,113,'AnalogRead…',13,'#17302b','start')+rc(280,142,116,24,'#ffc53d',2)+tx(288,159,'Blink',14,'#17302b','start')+tx(288,135,'BareMinimum',13,'#17302b','start');
 if(o.menu==='board')s+=rc(126,74,230,84,'#fff',4,'stroke="#8d9692"')+rc(128,76,226,28,'#ffc53d',2)+tx(138,95,'Arduino Uno   –   COM3',14,'#17302b','start','xml:space="preserve"')+tx(138,122,'Sélectionner une autre carte',13,'#17302b','start')+tx(138,140,'et un autre port…',13,'#17302b','start');
 if(hl)s+=ring(...IZ[hl]);return svg(480,270,s,'Dessin de la fenêtre du logiciel Arduino');}
const esc0=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const dialog=(t,l,b)=>scene(rc(80,40,320,190,'#fff',10,'stroke="#8d9692" stroke-width="2"')+rc(80,40,320,34,'#0b7f85',10)+tx(96,63,t,17,'#fff','start')+l.map((x,i)=>tx(100,106+i*26,x,17,'#17302b','start')).join('')+rc(262,186,120,32,'#ffc53d',6)+tx(322,208,b,16),t);
/* Platine : montre les liaisons cachées */
function breadX(mode){const N=14,[s,W]=base(N);let h='';const strip=(x,y,w,hh,c)=>rc(x,y,w,hh,c,7,'opacity=".55"');
 if(mode==='col'||mode==='all'){for(let c=1;c<=N;c++){h+=strip(X(c)-7,RY.E-8,14,96,c===5||mode==='all'?'#1f8a4c':'#b9d8c4')}}
 if(mode==='gap')h+=strip(X(5)-7,RY.E-8,14,96,'#1f8a4c')+strip(X(5)-7,RY.J-8,14,96,'#2f6fde');
 if(mode==='rail')h+=strip(X(1)-8,RY['+b']-7,X(N)-X(1)+16,14,'#d8343c')+strip(X(1)-8,RY['-b']-7,X(N)-X(1)+16,14,'#2f6fde');
 return svg(W+10,392,h?s.replace(/$/,'')+h:s,'Dessin de la platine avec ses liaisons cachées');}
const trou=(x,y)=>rc(x-5,y-5,10,10,'#7f8a85',1);
const ILL={
 volt:()=>scene(rc(40,70,64,120,'#333',8)+rc(40,70,64,36,'#d9a531',8)+rc(60,58,24,14,'#8d9692',3)+tx(72,98,'+',26,'#222')+tx(72,176,'−',28,'#fff')+arrow(126,130,196,130)+arrow(214,130,284,130)+arrow(302,130,372,130)+tx(250,96,'la tension pousse',22)+tx(250,176,'5 V',36,'#a11d23')+at(372,70,.9,'led')+tx(240,240,'V se lit « volts »',20),'Une pile pousse l’électricité vers la LED'),
 bend:()=>scene(tx(120,40,'1. Je plie',21)+pa('M40 110V160M200 110V160M40 110H200',G,6)+rc(82,92,76,36,'#e7cfa0',15,'stroke="#a98c55"')+['#c62828','#c62828','#6d4323'].map((c,i)=>rc(94+i*15,92,8,36,c,0)).join('')+arrow(218,120,262,120)+tx(368,40,'2. Je plante',21)+rc(276,160,186,84,'#f0f1ea',8,'stroke="#bfc4b5" stroke-width="2"')+[0,1,2].map(j=>[...Array(7)].map((_,i)=>trou(296+i*24,180+j*22)).join('')).join('')+pa('M320 100V180M416 100V180M320 100H416',G,6)+rc(338,84,60,32,'#e7cfa0',13,'stroke="#a98c55"')+['#c62828','#c62828','#6d4323'].map((c,i)=>rc(347+i*12,84,7,32,c,0)).join('')+tx(120,206,'comme un petit pont',18),'Les deux pattes de la résistance sont pliées en forme de pont, puis plantées'),
 buzz:()=>scene(tx(120,36,'ACTIF',24)+ci(120,128,66,'#222b29')+ci(98,128,7,'#cfd6d3')+ci(142,128,7,'#cfd6d3')+tx(120,222,'dessous noir, fermé',19)+tx(120,248,'« biiip » tout seul',17)+tx(360,36,'PASSIF',24)+ci(360,128,66,'#222b29')+ci(360,128,54,'#2c9a4b')+pa('M330 108h26M366 152h24M346 160h14','#d9e8c9',4)+ci(338,128,7,'#cfd6d3')+ci(382,128,7,'#cfd6d3')+tx(360,222,'petit circuit vert',19)+tx(360,248,'tu choisis la note',17),'Les deux buzzers vus de dessous : l’actif est noir et fermé, le passif montre un circuit vert'),
 pointes:()=>scene(pa('M150 75H440','#e07b00',10)+rc(96,60,62,30,'#222',5)+pa('M60 75H96',G,7)+tx(110,126,'pointe = mâle',20)+pa('M150 195H440','#2f6fde',10)+rc(76,178,82,34,'#222',5)+rc(76,188,14,14,'#fff',1)+tx(110,246,'trou = femelle',20)+tx(330,126,'entre dans un trou',18)+tx(330,246,'se met sur une pointe',18),'Un bout de fil avec une pointe, un autre avec un trou'),
 box:()=>scene(pa('M70 120h340l-26 130H96z','#8a5a35',4,'#c98f5a')+at(90,30,1.1,'uno')+at(200,18,1,'bread')+at(300,46,.9,'led')+tx(240,195,'KIT',44,'#6d4323'),'Une boîte qui contient les pièces du kit'),
 chain:()=>scene(pc(18,80,.95)+arrow(156,122,186,122)+at(186,66,1.15,'uno')+arrow(326,122,356,122)+ci(420,96,48,'#ffd02e','opacity=".5"')+at(346,50,1.25,'led')+tx(84,205,'Tu écris',19)+tx(258,205,'Elle obéit',19)+tx(420,205,'Ça s’allume',19),'Tu écris un programme sur l’ordinateur, la carte obéit et la LED s’allume'),
 one:k=>scene(at(90,18,2.5,k),'Dessin de la pièce'),
 loop:loopScene,
 pipe:(r)=>scene(rc(20,95,440,80,'#8fc3ef',0)+rc(0,85,480,10,'#5d7770',0)+rc(0,175,480,10,'#5d7770',0)+(r?`<path d="M180 85h120v32H200zM180 185h120v-32H200z" fill="#5d7770"/>`:'')+[40,90,140,340,390,440].map((x,i)=>pa(`M${x-12} 135h${r&&i>2?12:26}`,'#17302b',r&&i>2?4:8)).join('')+tx(240,60,r?'La résistance serre le tuyau':'Sans résistance : trop fort !',22)+tx(240,235,r?'La LED est protégée':'La LED grille',22,r?'#14522f':'#a11d23'),'Le courant comparé à de l’eau dans un tuyau'),
 legs:()=>scene(`<g transform="translate(130 10) scale(1.8)">${bigLed('#e5383b')}${pa('M52 85v30M68 76v18',G,4)}</g>`+arrow(130,226,212,210)+tx(76,220,'Longue',21)+tx(76,244,'côté +',19,'#a11d23')+arrow(340,186,262,174)+tx(396,180,'Courte',21)+tx(396,204,'côté −',19,'#1d4fa8'),'LED : la longue patte est le côté plus, la courte le côté moins'),
 insert:()=>scene(rc(40,170,400,80,'#f0f1ea',8,'stroke="#bfc4b5" stroke-width="2"')+[0,1,2].map(j=>[...Array(15)].map((_,i)=>rc(62+i*25,184+j*22,9,9,'#7f8a85',1)).join('')).join('')+`<g transform="translate(150 8) scale(1.55)">${bigLed('#e5383b')}</g>`+pa('M231 135v46M255 125v56',G,6)+arrow(330,50,330,130)+tx(400,96,'Enfonce',20),'Les pattes de la LED entrent dans deux trous voisins'),
 path:()=>scene(at(6,80,1.15,'uno')+pa('M96 92V50H222','#e07b00',6)+at(196,34,1,'led')+pa('M264 110V125H300',G,4)+at(294,80,.95,'r220')+pa('M402 123H440V225H100V178','#222',6)+tx(150,40,'broche 13',18)+tx(260,216,'retour par GND',18)+tx(352,184,'résistance',18),'Le chemin du courant : broche 13, LED, résistance, GND'),
 plug:()=>scene(pc(20,70,1.15)+pa('M180 130C230 60 240 200 296 128','#2f6fde',8)+at(280,70,1.5,'uno')+ci(436,150,9,'#3ddc68')+ci(436,150,17,'#3ddc68','opacity=".35"')+tx(392,236,'voyant vert allumé',18),'La carte est reliée à l’ordinateur par le câble USB'),
 site:()=>scene(rc(40,24,400,222,'#fff',10,'stroke="#8d9692" stroke-width="2"')+rc(40,24,400,36,'#dfe5e2',10)+rc(76,31,340,22,'#fff',11)+tx(92,47,'arduino.cc/en/software',16,'#17302b','start')+tx(66,100,'Arduino IDE',26,'#0b7f85','start')+['Windows','macOS','Linux'].map((t,i)=>rc(66,116+i*40,170,32,i<2?'#0b7f85':'#a9b8b2',6)+tx(151,138+i*40,t,17,'#fff')).join('')+arrow(340,150,252,136)+tx(362,180,'Choisis',19)+tx(362,202,'ton ordinateur',19),'Page de téléchargement du logiciel'),
 unplug:()=>scene(pc(20,70,1.1)+rc(196,118,52,24,'#cfd6d3',4)+pa('M248 130C270 130 280 130 300 130','#2f6fde',8)+at(290,70,1.4,'uno')+pa('M168 80l26 26M194 80l-26 26','#d8343c',8)+tx(240,236,'On débranche avant de toucher aux fils',20),'Le câble USB est débranché'),
 bands:()=>scene(pa('M10 120h460',G,8)+rc(70,70,340,100,'#e7cfa0',44,'stroke="#a98c55" stroke-width="2"')+[['#c62828','2',120],['#c62828','2',180],['#6d4323','0',240]].map(([c,t,x])=>rc(x,70,30,100,c,0)+tx(x+15,214,t,34)).join('')+rc(340,72,24,96,'#c9a227',0)+tx(352,208,'précision',17)+tx(195,250,'2, 2, puis un zéro = 220 Ω',21)+tx(195,50,'rouge   rouge   marron',18,'#17302b','middle','xml:space="preserve"'),'Résistance rouge rouge marron doré : 220 ohms'),
 psuok:()=>scene(at(20,10,1.4,'adapt')+tx(100,166,'prise ronde',18)+tx(240,90,'OU',34,'#a11d23')+at(290,10,1.4,'usb')+tx(375,166,'prise USB',18)+tx(240,226,'Jamais les deux en même temps',23,'#a11d23'),'Prise ronde ou USB, jamais les deux'),
 psurail:()=>scene(rc(120,30,330,210,'#f0f1ea',8,'stroke="#bfc4b5"')+pa('M150 60h280M150 226h280','#3b78d8',3)+pa('M150 74h280M150 212h280','#d8343c',3)+rc(90,40,70,196,'#2b3a37',8)+rc(104,96,40,18,'#f2b705',3)+tx(124,130,'5 V',14,'#fff')+rc(104,160,40,18,'#f2b705',3)+tx(124,194,'3,3 V',14,'#fff')+arrow(220,140,166,108)+tx(320,150,'cavaliers jaunes',19),'Le module posé au bout de la platine, avec ses deux cavaliers')
};
if(typeof module!=='undefined')module.exports={PIC,PARTS};
