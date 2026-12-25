// Vérifie chaque montage à partir des mêmes données que le dessin :
// 1. règles générales (trous, courts-circuits, broches, LED protégées) ;
// 2. comparaison avec ATTENDU, une liste écrite à la main d'après le brochage des pièces ;
// 3. accord entre les broches câblées et le programme.
// Contrôle « sur le papier » : il ne remplace pas un essai sur le vrai matériel.
const {MISSIONS}=require('./data.js');
const led=(...p)=>p.flatMap(x=>['LED+:'+x,'LED-:GND~220']);
const btn=(...p)=>p.flatMap(x=>['btn a:5V',`btn b:${x}+GND~10k`]);
const pot=(s='A0')=>['pot g:GND','pot milieu:'+s,'pot d:5V'];
const ecran=['VSS:GND','VDD:5V','V0:=pot milieu','RS:D12','RW:GND','E:D11','D0:·','D1:·','D2:·','D3:·','D4:D5','D5:D4','D6:D3','D7:D2','A:5V~220','K:GND','pot g:5V','pot milieu:=V0','pot d:GND'];
const capteur=n=>[n+'1:5V',n+'2:A0+GND~10k'];
const pas=['IN1:D5','IN2:D4','IN3:D3','IN4:D2','−:GND','+:5V'];
// Mission : [connexions attendues, morceaux que le programme doit contenir]
const ATTENDU={
1:[led('D13'),['led = 13']],
2:[led('D2','D3','D4','D5','D6','D7'),['premiere = 2','nombre = 6']],
3:[led('D3','D5','D7'),['rouge = 3','jaune = 5','vert  = 7']],
4:[[...led('D13'),...pot()],['bouton = A0','led = 13']],
5:[[...btn('D2'),...led('D13')],['bouton = 2','led = 13']],
6:[led('D5'),['led = 5']],
7:[[...btn('D5','D4','D3','D2'),...led('D8','D7','D6')],['ledRouge = 8, ledJaune = 7, ledVerte = 6','boutonRouge = 5, boutonJaune = 4, boutonVert = 3','nouvellePartie = 2']],
8:[['Buzzer actif+:D5','Buzzer actif-:GND'],['buzzer = 5']],
9:[['Buzzer passif+:D5~220','Buzzer passif-:GND'],['#define BUZZER 5']],
10:[['R:D11~220','COM:GND','V:D10~220','B:D9~220'],['rouge = 11, vert = 10, bleu = 9']],
11:[[...capteur('Photorésistance'),'Buzzer passif+:D11~220','Buzzer passif-:GND'],['hautParleur = 11','capteur = A0']],
12:[[...capteur('Capteur d’inclinaison'),...led('D11')],['led = 11','analogRead(A0)']],
13:[['8GND:GND','16VCC:5V','14SER:D4','13OE:GND','12RCLK:D5','11SRCLK:D6','10SRCLR:5V','9:·',
  ...['15QA','1QB','2QC','3QD','4QE','5QF','6QG','7QH'].flatMap(q=>[q+':=LED+','LED+:='+q,'LED-:GND~330'])],['donnee  = 4','verrou  = 5','horloge = 6']],
14:[['E:D5~220','D:D4~220','COM:GND','C:D3~220','DP:·','G:D6~220','F:D7~220','COM2:·','A:D8~220','B:D9~220'],['segments C, D, E, G, F, A, B (broches 3 à 9)','i + 3, dessin[chiffre][i]']],
15:[['E:D7~330','D:D6~330','DP:·','C:D4~330','G:D3~330','DIG4:D2','DIG1:D8','A:D9~330','F:D10~330','DIG2:D11','DIG3:D12','B:D13~330'],['{9, 13, 4, 6, 7, 10, 3};   // A B C D E F G','positions[4] = {8, 11, 12, 2}']],
16:[['marron:GND','rouge:5V','orange:D9'],['attach(9)']],
17:[[...pot(),'marron:GND','rouge:5V','orange:D9'],['attach(9)','analogRead(A0)']],
18:[pas,['moteur(pasParTour, 5, 3, 4, 2)']],
19:[[...pot(),...pas],['moteur(pasParTour, 5, 3, 4, 2)','analogRead(A0)']],
20:[['Vcc:5V','Trig:D2','Echo:D3','Gnd:GND'],['cri = 2','echo = 3']],
21:[['OUT:D2','GND:GND','VCC:5V'],['recepteur(2)']],
22:[['S:D8','+:5V','−:GND'],['capteur(8, DHT11)']],
23:[ecran,['ecran(12, 11, 5, 4, 3, 2)']],
24:[[...ecran,'−:GND','+:5V','S:A0'],['ecran(12, 11, 5, 4, 3, 2)','analogRead(A0)']],
25:[[...ecran,'GND:GND','+5V:5V','VRX:A0','VRY:A1','SW:D6'],['ecran(12, 11, 5, 4, 3, 2)','x = analogRead(A0)','y = analogRead(A1)','digitalRead(6)']],
26:[capteur('Thermistance'),['analogRead(A0)']],
27:[['rouge:3V3','noir:GND'],[]],
28:[['GND:GND','VCC:5V','SIG:D8'],['#define TOUCHER 8']],
29:[['L1:D9','L2:D8','L3:D7','L4:D6','C1:D5','C2:D4','C3:D3','C4:D2'],['{9, 8, 7, 6}','{5, 4, 3, 2}']]
};
// « A5 » ou « D15 » peuvent être un trou de la platine : seules A0, A1 et D0 à D13 sont des broches, en départ de fil.
const PIN=/^(5V|GND|3V3|A[01]|D\d|D1[0-3])$/;
function controle(m){const errs=[],err=s=>errs.push(s);
 const up={},f=x=>{up[x]??=x;return up[x]===x?x:up[x]=f(up[x])},u=(a,b)=>{up[f(a)]=f(b)};
 const used={},pinUse={},N=m.N||30;
 const net=h=>{if(h.startsWith('M:'))return h;let r;
  if(r=h.match(/^([+-][tb])(\d+)$/)){if(+r[2]>N||+r[2]<1)err('hors platine '+h);return r[1]}
  r=h.match(/^([A-J])(\d+)$/);if(!r){err('trou inconnu '+h);return h}if(+r[2]>N||+r[2]<1)err('hors platine '+h);return(r[1]<='E'?'lo':'hi')+r[2]};
 const use=h=>{if(used[h])err('trou utilisé deux fois '+h);used[h]=1;return net(h)};
 const pins=[],res=[],leds=[];
 for(const p of m.b){const c=p[1],col=(names,row)=>names.forEach((n,i)=>pins.push([n,use(row+(c+i))]));
  switch(p[0]){
  case'w':{let a;if(PIN.test(c)){a='PIN '+c;pinUse[c]=(pinUse[c]||0)+1}else a=use(c);u(a,use(p[2]));break}
  case'r':res.push([use(p[2]),use(p[3]),p[1]]);break;
  case'led':leds.push([use(p[2]),use(p[3])]);pins.push(['LED+',leds.at(-1)[0]],['LED-',leds.at(-1)[1]]);break;
  case'buz':pins.push([c+'+',use(p[2])],[c+'-',use(p[3])]);break;
  case'two':pins.push([c+'1',use(p[2])],[c+'2',use(p[3])]);break;
  case'pot':col(['pot g','pot milieu','pot d'],'D');break;
  case'btn':for(const h of['E'+c,'F'+c,'E'+(c+2),'F'+(c+2)])use(h);u('lo'+c,'hi'+c);u('lo'+(c+2),'hi'+(c+2));pins.push(['btn a','lo'+c],['btn b','hi'+(c+2)]);break;
  case'rgb':col(['R','COM','V','B'],'D');break;
  case'chip':col(['1QB','2QC','3QD','4QE','5QF','6QG','7QH','8GND'],'E');col(['16VCC','15QA','14SER','13OE','12RCLK','11SRCLK','10SRCLR','9'],'F');break;
  case'seg1':col(['E','D','COM','C','DP'],'D');col(['G','F','COM2','A','B'],'H');break;
  case'seg4':col(['E','D','DP','C','G','DIG4'],'E');col(['DIG1','A','F','DIG2','DIG3','B'],'G');break;
  case'on':p[3].forEach((n,i)=>pins.push([n,use('J'+(p[2]+i))]));break;
  case'off':p[2].forEach(n=>pins.push([n,'M:'+n]));break;
  case'psu':u('PIN 3V3','+b');u('PIN GND','-b');break;
  default:err('pièce inconnue '+p[0])}}
 const names=n=>Object.keys(up).filter(k=>k.startsWith('PIN')&&f(k)===f(n)).map(k=>k.slice(4)).sort();
 // Règles générales
 const groups={};Object.keys(up).filter(k=>k.startsWith('PIN')).forEach(k=>(groups[f(k)]??=[]).push(k.slice(4)));
 for(const g of Object.values(groups))if(g.length>1)err('COURT-CIRCUIT ou broches reliées entre elles : '+g.join(' et '));
 for(const[k,n]of Object.entries(pinUse))if(n>(k==='GND'?3:1))err(`broche ${k} utilisée ${n} fois`);
 for(const[a,b]of leds){const r=res.filter(r=>r.slice(0,2).some(x=>f(x)===f(a)||f(x)===f(b)));if(!r.some(x=>['220','330'].includes(x[2])))err('LED sans résistance adaptée')}
 // Connexions réelles
 const out=pins.map(([n,x])=>{const d=names(x);const v=res.flatMap(([a,b,val])=>f(a)===f(x)?names(b).map(q=>q+'~'+val):f(b)===f(x)?names(a).map(q=>q+'~'+val):[]);
  const same=pins.filter(q=>q[0]!==n&&f(q[1])===f(x)).map(q=>'='+q[0]).filter(()=>!d.length&&!v.some(z=>!z.startsWith('GND')));
  // Une résistance vers le − posée sur un rail alimenté n'apprend rien : on ne garde que le rail.
  return n+':'+((d.some(q=>['GND','5V','3V3'].includes(q))?d:[...d,...v,...same]).join('+')||'·')});
 const[att,prog]=ATTENDU[m.id]||[[],[]];if(!ATTENDU[m.id])err('mission absente de la liste attendue');
 const rest=[...att];for(const o of out){const i=rest.indexOf(o);if(i<0)err('branchement inattendu '+o);else rest.splice(i,1)}
 rest.forEach(o=>err('branchement manquant '+o));
 // Programme : bonne réponse en place du trou
 if(m.code){const mm=[...m.code.matchAll(/⟦(.*?)⟧/g)];if(mm.length!==1)err('il faut exactement un trou dans le programme');
  const code=m.code.replace(/⟦(.*?)⟧/g,(_,a)=>a.split('|')[0]);prog.forEach(x=>{if(!code.includes(x))err('programme et câblage en désaccord, attendu : '+x)});
  for(const[a,b]of['{}','()','[]'])if(code.split(a).length!==code.split(b).length)err(`signes ${a} ${b} non appariés`)}
 return{out,errs}}
if(require.main===module){let bad=0;for(const m of MISSIONS.filter(m=>m.b)){const{out,errs}=controle(m);console.log(m.id,out.join(' | '));errs.forEach(e=>console.log('  !!',m.id,e));bad+=errs.length}
 console.log(bad?bad+' erreur(s)':'OK');process.exit(bad?1:0)}
module.exports={controle};
