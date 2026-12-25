/* Dessin de la platine : tout vient des mêmes données que les consignes. */
const X=c=>40+c*20, RY={'-t':28,'+t':48,J:86,I:106,H:126,G:146,F:166,E:226,D:246,C:266,B:286,A:306,'+b':344,'-b':364};
const PINX={};['GND2','D13','D12','D11','D10','D9','D8','','D7','D6','D5','D4','D3','D2','D1','D0'].forEach((p,i)=>PINX[p]=[92+i*22,432]);
['3V3','5V','GND','GND3','VIN','','A0','A1','A2','A3','A4','A5'].forEach((p,i)=>PINX[p]=[150+i*22,550]);
const COL={red:'#e5383b',yellow:'#f2b705',green:'#2fa84f'}, FR={red:'rouge',yellow:'jaune',green:'verte'};
const WC=[['#e07b00','orange'],['#2f6fde','bleu'],['#2c9a4b','vert'],['#8b46c9','violet'],['#c79a00','jaune'],['#8a5a35','marron'],['#7d8a86','gris']];
const isPin=h=>/^(5V|GND|3V3|D\d|D1[0-3]|A[01])$/.test(h);
function where(h,m){ // position d'un point du montage
  if(h.startsWith('M:')){const o=m.b.find(p=>p[0]==='off');return [offX(m)+24+o[2].indexOf(h.slice(2))*27,446]}
  const r=h.match(/^([+-][tb]|[A-J])(\d+)$/);return [X(+r[2]),RY[r[1]]];}
const offX=m=>m.b.some(p=>p[0]==='psu')?200:484;
const railName=h=>`rail ${h[0]==='+'?'rouge (+)':'bleu (−)'} du ${h[1]==='b'?'bas':'haut'}, vers la colonne ${h.slice(2)}`;
function nameOf(h,m,first){ if(first&&isPin(h))return `la broche <b>${h}</b> de la carte`;
  if(h.startsWith('M:'))return `la borne <b>${h.slice(2)}</b> (${m.b.find(p=>p[0]==='off')[1].toLowerCase()})`;
  return /^[+-]/.test(h)?`le <b>${railName(h)}</b>`:`le trou <b>${h}</b>`;}
const wireCol=(p,i,m)=>{const f=p[2].match(/^M:(marron|rouge|orange|noir)$/);if(f)return({marron:['#8a5a35','marron'],rouge:['#d8343c','rouge'],orange:['#e07b00','orange'],noir:['#222','noir']})[f[1]];const net=p.slice(1,3).join(' ');if(/5V|3V3|\+[bt]/.test(net))return['#d8343c','rouge'];if(/GND|-[bt]/.test(net))return['#222','noir'];return WC[i%WC.length]};
const OHM={'220':['220 Ω','rouge, rouge, marron',['#c62828','#c62828','#6d4323'],'rouge, rouge, noir, noir'],'330':['330 Ω','orange, orange, marron',['#ef7d00','#ef7d00','#6d4323'],'orange, orange, noir, noir'],'10k':['10 kΩ','marron, noir, orange',['#6d4323','#111','#ef7d00'],'marron, noir, noir, rouge']};
const BRANCHE=[[/^Servo/,'Sa prise a des trous : utilise des fils à deux pointes (mâle-mâle). Marron = −, rouge = +, orange = ordres.'],[/^Clavier/,'Touches face à toi, prise en bas : de gauche à droite, L1, L2, L3, L4, puis C1, C2, C3, C4. Sa prise a des trous : utilise des fils à deux pointes (mâle-mâle).'],[/^Moteur/,'Enfonce d’abord l’hélice sur son axe. Ses deux fils iront directement dans la platine.'],[/./,'Ses broches sont des pointes : utilise des fils pointe d’un côté, trou de l’autre (mâle-femelle). Lis les noms écrits sur ta pièce, l’ordre peut changer.']];
function stepText(p,i,m){const c=p[1];switch(p[0]){
 case'w':{const w=wireCol(p,i,m);if(m.b.some(q=>/^Moteur/.test(q[1])))return[`Enfonce le <b>fil ${p[2].slice(2)}</b> du moteur dans le <b>${railName(p[1])}</b>.`,'Tes fils ont d’autres couleurs ? Pas grave : ici, les deux sens marchent.'];return[`Relie ${nameOf(p[1],m,1)} à ${nameOf(p[2],m)}.`.replace(/ à le /," au "),`Fil ${w[1]} sur le dessin (une autre couleur marche aussi).`]}
 case'r':return[`Pose une résistance de <b>${OHM[p[1]][0]}</b> entre ${nameOf(p[2],m)} et ${nameOf(p[3],m)}.`,`Anneaux : ${OHM[p[1]][1]}. Si elle en a 5 : ${OHM[p[1]][3]}, puis un dernier. Tu peux la mettre dans les deux sens.`+(p[1]!=='330'?'':m.id===13?' Ici, pas de 220 Ω : la puce chaufferait.':' Une 220 Ω convient aussi.')];
 case'led':return[`Place la LED <b>${FR[c]}</b> : patte longue dans le trou <b>${p[2]}</b>, patte courte dans le trou <b>${p[3]}</b>.`,'Elle a un sens !'];
 case'buz':return[`Place le <b>${c.toLowerCase()}</b> : patte + (longue) dans le trou <b>${p[2]}</b>, l’autre dans le trou <b>${p[3]}</b>.`,(/passif/.test(c)?'Pattes égales ? Cherche le signe +, sinon les deux sens conviennent. ':'')+'Si les pattes tombent dans d’autres trous, décale aussi les fils.'];
 case'two':return[`Place la pièce « <b>${c}</b> » entre les trous <b>${p[2]}</b> et <b>${p[3]}</b>.`,'Tu peux la mettre dans les deux sens.'];
 case'pot':return[`Place le potentiomètre : ses 3 pattes dans les trous <b>D${c}</b>, <b>D${c+1}</b> et <b>D${c+2}</b>.`,'Si les pattes sont plus écartées, garde 3 colonnes différentes et décale les fils.'];
 case'btn':return[`Pose un bouton à cheval sur la rainure, dans les trous <b>E${c}</b>, <b>E${c+2}</b>, <b>F${c}</b>, <b>F${c+2}</b>.`,'Il doit faire « clic » en s’enfonçant dans la platine.'];
 case'rgb':return[`Place la LED RGB dans les trous <b>D${c}</b>, <b>D${c+1}</b>, <b>D${c+2}</b>, <b>D${c+3}</b>.`,`Sa patte la plus longue va dans le trou D${c+1}. De gauche à droite : rouge, la longue, vert, bleu.`];
 case'chip':return[`Pose la puce 74HC595 à cheval sur la rainure, colonnes <b>${c}</b> à <b>${c+7}</b>.`,'L’encoche (petit creux) va à gauche. Redresse doucement les pattes si besoin.'];
 case'seg1':return[`Place l’afficheur à 1 chiffre à cheval sur la rainure, colonnes <b>${c}</b> à <b>${c+4}</b>.`,'Le point lumineux doit être en bas à droite.'];
 case'seg4':return[`Place l’afficheur à 4 chiffres à cheval sur la rainure, colonnes <b>${c}</b> à <b>${c+5}</b>.`,'Les points sont vers le bas. Les pattes doivent être de chaque côté de la rainure.'];
 case'on':return[`Plante « <b>${c}</b> » dans la ligne J, colonnes <b>${p[2]}</b> à <b>${p[2]+p[3].length-1}</b>.`,`De gauche à droite : ${p[3].length>6?p[3][0]+' … '+p[3].at(-1):p[3].join(', ')}. ${p[4]||'Vérifie les noms écrits sur ta pièce.'}`];
 case'off':return[`Pose « <b>${c}</b> » à côté de la platine.`,BRANCHE.find(b=>b[0].test(c))[1]];
 case'psu':return['Enfonce le module d’alimentation au bout de la platine, sur les rails.','Le + du module va sur le rail rouge, le − sur le rail bleu. Mets sur 3,3 V le petit capuchon (cavalier) du côté des rails du bas. Laisse le module éteint et débranché.'];}}
const L=(x1,y1,x2,y2,c,w=3)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const T=(x,y,s,o='')=>`<text x="${x}" y="${y}" ${o}>${s}</text>`;
const chipName=h=>h.replace('M:','').replace(/^([+-])[tb](\d+)$/,(_,a,b)=>`${a==='-'?'−':'+'} col. ${b}`);
function draw(p,i,m,on,info){let s='',pts=[],names=[];const at=h=>{const q=where(h,m);pts.push(q);names.push(chipName(h));return q},c=p[1];
 const pin=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.4" fill="#9aa39f"/>`;
 switch(p[0]){
 case'w':{const a=isPin(p[1])?PINX[p[1]]:where(p[1],m),b=where(p[2],m);pts=[a,b];names=[isPin(p[1])?p[1].replace(/^D/,'broche '):chipName(p[1]),chipName(p[2])];const col=wireCol(p,i,m)[0],[x1,y1]=a,[x2,y2]=b;
  const board=isPin(p[1]),off=p[2].startsWith('M:');let d;
  if(off){const up=Math.min(y1,y2)-26-(i%5)*5;d=y1<400?`M${x1} ${y1}C${x1} ${y1+44} ${x2} ${y2-44} ${x2} ${y2}`:`M${x1} ${y1}C${x1} ${up-14} ${x2} ${up-14} ${x2} ${y2}`}
  else if(board)d=`M${x1} ${y1}C${x1} ${y1-55} ${x2} ${y2+60} ${x2} ${y2}`;
  else if(Math.abs(x1-x2)<3)d=`M${x1} ${y1}Q${x1+11} ${(y1+y2)/2} ${x2} ${y2}`;
  else d=`M${x1} ${y1}Q${(x1+x2)/2} ${(y1===y2?y1-24-(Math.floor(i/3)%7)*21:Math.min(y1,y2)+Math.abs(y1-y2)*.5)} ${x2} ${y2}`;
  s=`<path d="${d}" fill="none" stroke="#fff" stroke-width="6.5" opacity=".55"/><path d="${d}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`;break}
 case'r':{const[x1,y1]=at(p[2]),[x2,y2]=at(p[3]),mx=(x1+x2)/2,my=(y1+y2)/2,an=Math.atan2(y2-y1,x2-x1)*180/Math.PI;
  s=L(x1,y1,x2,y2,'#8d9692',2.5)+`<g transform="translate(${mx} ${my}) rotate(${an})"><rect x="-17" y="-6" width="34" height="12" rx="5" fill="#e7cfa0" stroke="#a98c55"/>${OHM[c][2].map((k,j)=>`<rect x="${-12+j*7}" y="-6" width="3.6" height="12" fill="${k}"/>`).join('')}<rect x="11" y="-6" width="3" height="12" fill="#c9a227"/></g>`;break}
 case'led':{const[x1,y1]=at(p[2]),[x2]=at(p[3]);s=pin(x1,y1)+pin(x2,y1)+L(x1,y1,x1,y1-12,'#8d9692')+L(x2,y1,x2,y1-12,'#8d9692')+`<path d="M${x1-3} ${y1-10}v-14a13 13 0 0 1 26 0v14z" fill="${COL[c]}" stroke="#0004"/>`+T(x1-6,y1+15,'+','font-size="15" font-weight="800" fill="#b3151b"');break}
 case'buz':{const[x1,y1]=at(p[2]),[x2]=at(p[3]);s=`<circle cx="${(x1+x2)/2}" cy="${y1}" r="37" fill="#222b29"/><circle cx="${(x1+x2)/2}" cy="${y1}" r="7" fill="#56625e"/>`+pin(x1,y1)+pin(x2,y1)+T(x1-4,y1-9,'+','font-size="15" font-weight="800" fill="#fff"');break}
 case'two':{const[x1,y1]=at(p[2]),[x2]=at(p[3]);s=pin(x1,y1)+pin(x2,y1)+`<ellipse cx="${(x1+x2)/2}" cy="${y1-14}" rx="19" ry="12" fill="${/Photo/.test(c)?'#d9694a':/Therm/.test(c)?'#222':'#9fb0ab'}" stroke="#0005"/>`+L(x1,y1,x1,y1-9,'#8d9692')+L(x2,y1,x2,y1-9,'#8d9692');break}
 case'pot':{const q=[0,1,2].map(k=>at('D'+(c+k)));s=`<rect x="${q[0][0]-13}" y="${q[0][1]-32}" width="66" height="38" rx="5" fill="#2f6fde"/><circle cx="${q[1][0]}" cy="${q[1][1]-15}" r="12" fill="#e8ecea"/>`+L(q[1][0],q[1][1]-15,q[1][0]+6,q[1][1]-23,'#445')+q.map(a=>pin(...a)).join('');break}
 case'btn':{const[x1,y1]=at('E'+c),[x2]=at('E'+(c+2)),[,y2]=at('F'+c);at('F'+(c+2));s=`<rect x="${x1-6}" y="${y2+6}" width="52" height="${y1-y2-12}" rx="5" fill="#3a4643"/><circle cx="${(x1+x2)/2}" cy="${(y1+y2)/2}" r="14" fill="#e8ecea" stroke="#0004"/>`+[x1,x2].flatMap(x=>[L(x,y1,x,y1-10,'#9aa39f'),L(x,y2,x,y2+10,'#9aa39f')]).join('');break}
 case'rgb':{const q=[0,1,2,3].map(k=>at('D'+(c+k)));s=q.map(a=>pin(...a)+L(a[0],a[1],a[0],a[1]-9,'#8d9692')).join('')+`<defs><linearGradient id="rgbg"><stop offset="0" stop-color="#ff5a5a"/><stop offset=".5" stop-color="#5fe07a"/><stop offset="1" stop-color="#5a8bff"/></linearGradient></defs><rect x="${q[0][0]-4}" y="${q[0][1]-32}" width="68" height="24" rx="12" fill="url(#rgbg)" stroke="#0004"/>`;break}
 case'chip':case'seg1':case'seg4':{const n={chip:8,seg1:5,seg4:6}[p[0]],[lo,hi]={chip:['E','F'],seg1:['D','H'],seg4:['E','G']}[p[0]];const a=[...Array(n).keys()].flatMap(k=>[at(lo+(c+k)),at(hi+(c+k))]);const x=X(c),y1=RY[lo],y2=RY[hi],w=(n-1)*20,my=(y1+y2)/2;
  s=`<rect x="${x-10}" y="${y2+5}" width="${w+20}" height="${y1-y2-10}" rx="4" fill="#1d2523"/>`;
  if(p[0]==='chip')s+=`<path d="M${x-10} ${my-7}a7 7 0 0 1 0 14z" fill="#8d9692"/>`+T(x+w/2,my+5,'74HC595','fill="#fff" font-size="13" text-anchor="middle"');
  else{const k=p[0]==='seg1'?1:4;for(let j=0;j<k;j++)s+=T(k===1?x+w/2:x+7+j*29,my+(k===1?16:9),'8',`fill="#ff5a4d" font-size="${k===1?46:27}" font-weight="700" text-anchor="middle" font-family="Consolas,monospace"`)+`<circle cx="${k===1?x+w/2+20:x+18+j*29}" cy="${my+(k===1?14:9)}" r="2.5" fill="#ff5a4d"/>`}
  s+=a.map(q=>pin(...q)).join('');break}
 case'on':{const n=p[3].length,q=p[3].map((_,k)=>at('J'+(p[2]+k)));s=`<rect x="${q[0][0]-12}" y="4" width="${n*20+4}" height="74" rx="6" fill="#235b8f"/>`+T(q[0][0]+(n-1)*10,17,c.replace(/^(Capteur|Récepteur) /,''),'fill="#fff" font-size="12" text-anchor="middle"')+q.map((a,k)=>pin(...a)+`<text transform="translate(${a[0]+4} 76) rotate(-90)" fill="#fff" font-size="12">${p[3][k]}</text>`).join('');break}
 case'off':{const n=p[2].length,x=offX(m);s=`<rect x="${x}" y="438" width="${n*27+21}" height="108" rx="9" fill="#235b8f"/>`+p[2].map((l,k)=>{const q=[x+24+k*27,446];return`<circle cx="${q[0]}" cy="${q[1]}" r="4" fill="#f3c78f"/><text transform="translate(${q[0]+5} 514) rotate(-90)" fill="#fff" font-size="13">${l}</text>`}).join('')+T(x+4,562,c,'font-size="13" fill="#17302b" font-weight="600"');pts=[[x+n*13.5+10,490]];names=[];break}
 case'psu':s=`<rect x="34" y="16" width="46" height="362" rx="6" fill="#2b3a37"/><text transform="translate(63 300) rotate(-90)" fill="#fff" font-size="14">Module 3,3 V / 5 V</text>`+T(42,352,'+ −','fill="#f3c78f" font-size="13"');pts=[[57,200]];names=[];break}
 if(info)info.push(...pts.map((q,k)=>[q,names[k]]));
 if(on){const big=p[0]==='psu'||p[0]==='off',mid=pts.reduce((a,q)=>a+q[0],0)/pts.length,few=pts.length<3?pts.map((_,k)=>k):p[0]==='chip'||p[0].startsWith('seg')?[0,1,pts.length-2,pts.length-1]:p[0]==='btn'?[0,1,2,3]:[0,pts.length-1];
  s=(big?'':`<g class="drop">`)+s+(big?'':'</g>')+(big?'':few.map(k=>{const[x,y]=pts[k],t=names[k];if(!t)return'';const w=t.length*8.5+12,c=t[0]==='−'?'#1d4fa8':t[0]==='+'?'#a11d23':'#17302b';const x0=Math.max(2,x<mid||(p[0]==='w'&&x===mid)?x-w-15:x+15);return`<g class="lab"><rect x="${x0}" y="${y-11}" width="${w}" height="22" rx="6" fill="#ffe27a" stroke="${c}" stroke-width="1.5"/><text x="${x0+w/2}" y="${y+5}" font-size="14" font-weight="800" text-anchor="middle" fill="${c}">${t}</text></g>`}).join(''))}
 if(on)s+=pts.map(q=>`<circle class="ring" cx="${q[0]}" cy="${q[1]}" r="${p[0]==='psu'||p[0]==='off'?24:11}" fill="none" stroke="#d8343c" stroke-width="3"/>`).join('');
 return `<g>${s}</g>`;}
function base(N,holeAttr){const W=X(N)+30;let s=`<rect x="28" y="8" width="${W-28}" height="376" rx="10" fill="#f0f1ea" stroke="#cfd3c6"/><rect x="28" y="184" width="${W-28}" height="24" fill="#dcdfd3"/>`;
 for(const[k,c]of[['-t','#3b78d8'],['+t','#d8343c'],['+b','#d8343c'],['-b','#3b78d8']]){const y=RY[k]+(k==='-t'||k==='+b'?-11:11);s+=L(48,y,W-12,y,c,1.6)+T(33,RY[k]+5,k[0]==='+'?'+':'−',`fill="${c}" font-size="15" font-weight="800"`)}
 for(const[k,y]of Object.entries(RY)){if(k.length===1)s+=T(36,y+4,k,'fill="#6c7a74" font-size="12"');for(let c=1;c<=N;c++)s+=`<rect x="${X(c)-3}" y="${y-3}" width="6" height="6" rx="1" fill="#7f8a85" ${holeAttr?holeAttr(k+c):''}/>`}
 for(let c=1;c<=N;c++)if(c===1||c%5===0)s+=T(X(c),324,c,'fill="#6c7a74" font-size="11" text-anchor="middle"')+T(X(c),70,c,'fill="#6c7a74" font-size="11" text-anchor="middle"');
 return[s,W];}
function uno(){let s=`<rect x="60" y="418" width="400" height="146" rx="10" fill="#0f7288"/><rect x="40" y="446" width="52" height="42" rx="3" fill="#b9c2c0"/>`+T(200,502,'UNO R3','fill="#fff" font-size="20" font-weight="800"')+T(45,472,'USB','font-size="12" fill="#17302b"');
 for(const[k,[x,y]]of Object.entries(PINX)){if(!k)continue;s+=`<rect x="${x-6}" y="${y-6}" width="12" height="12" fill="#142623"/>`;const l=k.replace(/^GND\d/,'GND').replace(/^D/,'')+(['D3','D5','D6','D9','D10','D11'].includes(k)?'~':'');s+=y<500?T(k==='GND2'?x-7:x,y+21,l,'fill="#fff" font-size="12" text-anchor="middle"'):`<text transform="translate(${x+4} ${y-10}) rotate(-90)" fill="#fff" font-size="12">${l}</text>`}
 return s;}
function boardSVG(m,upto,on){const[s,W]=base(m.N||30);const psu=m.b.some(p=>p[0]==='psu'),off=m.b.find(p=>p[0]==='off');const w=Math.max(W+10,off?offX(m)+off[2].length*27+40:0);
 const seq=m.b.map((p,i)=>[p,i]).slice(0,upto);const wires=seq.filter(q=>q[0][0]==='w'),parts=seq.filter(q=>q[0][0]!=='w');
 return `<svg viewBox="0 0 ${w} 574" role="img" aria-label="Schéma du montage de la mission">${s}${psu?'':uno()}${on<0?[...parts,...wires].map(([p,i])=>draw(p,i,m,false)).join(''):`<g opacity=".3">${[...parts,...wires].filter(q=>q[1]!==on).map(([p,i])=>draw(p,i,m,false)).join('')}</g>${draw(m.b[on],on,m,true)}`}</svg>`;}
/* Loupes : gros plan sur les trous de l'étape en cours. */
function loupes(m,k){const p=m.b[k];if(p[0]==='psu'||p[0]==='off')return'';const info=[];draw(p,k,m,false,info);const xs=info.map(a=>a[0][0]),ys=info.map(a=>a[0][1]);let V;
 if(Math.max(...xs)-Math.min(...xs)<64&&Math.max(...ys)-Math.min(...ys)<50)V=[[(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2,info.length===1?info[0][1]:info.length===2?info[0][1]+' et '+info[1][1]:info[0][1]+' à '+info.at(-1)[1]]];
 else if(info.length>2)return'';else V=info.map(([q,n])=>[q[0],q[1],n]);
 const src=boardSVG(m,k+1,k).replace(/<svg[^>]*>|<\/svg>/g,'').replace('class="drop"','');
 return V.map(([x,y,n])=>`<figure><svg viewBox="${x-56} ${y-42} 112 84" aria-hidden="true">${src}</svg><figcaption>${n}</figcaption></figure>`).join('');}
/* Encadré des pièces à prendre. */
function takeBox(p,i,m){const c=p[1],w=p[0]==='w'?wireCol(p,i,m):0;const name=w?`Fil ${w[1]}`:({r:'Résistance '+(OHM[c]||[''])[0],led:'LED '+FR[c],pot:'Potentiomètre',btn:'Bouton-poussoir',rgb:'LED RGB',chip:'Puce 74HC595',seg1:'Afficheur 1 chiffre',seg4:'Afficheur 4 chiffres',psu:'Module d’alimentation'})[p[0]]||c;
 const im=w?svg(120,90,pa('M22 58C44 10 76 86 98 34',w[0],8)+pa('M8 66L22 58M98 34l14-8',G,4)):pic(picOfStep(p));return`<div class="take">${im}<b>1 ×</b><span>${name}</span></div>`}
if(typeof module!=='undefined')module.exports={stepText,boardSVG,isPin};
