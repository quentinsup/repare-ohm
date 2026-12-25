// Vérifie électriquement chaque montage à partir des mêmes données que le dessin.
const {MISSIONS}=require('./data.js');let bad=0;
const grp=h=>{if(/^M:/.test(h)||/^(D\d+|A[0-5]|5V|GND|3V3)$/.test(h)&&!0)return h;return h;};
const isPin=(h,from)=>/^(5V|GND|3V3|D\d+|A[0-5])$/.test(h);
for(const m of MISSIONS){ if(!m.b)continue;
 const up={},f=x=>{up[x]??=x;return up[x]===x?x:up[x]=f(up[x])},u=(a,b)=>{up[f(a)]=f(b)};
 const used={};const N=m.N||30;
 const net=h=>{ if(h.startsWith('M:'))return h; let r;
  if(r=h.match(/^([+-][tb])(\d+)$/)){if(+r[2]>N)err('hors platine '+h);return r[1];}
  r=h.match(/^([A-J])(\d+)$/); if(!r)throw h; if(+r[2]>N||+r[2]<1)err('hors platine '+h); return (r[1]<='E'?'lo':'hi')+r[2];};
 const err=s=>{bad++;console.log('  !!',m.id,s)};
 const use=h=>{ if(used[h])err('trou utilisé deux fois '+h); used[h]=1; return net(h)};
 const pins=[],res=[];
 for(const p of m.b){const c=p[1];
  if(p[0]==='w'){ const e=p.slice(1,3).map((h,i)=>{const other=p[2-i];
     const board=i===0&&/^(5V|GND|D\d+|A[0-5])$/.test(h)&&!HOLE(h,other,m); return board?'PIN '+h:use(h)}); u(e[0],e[1]); }
  else if(p[0]==='r')res.push([use(p[2]),use(p[3]),p[1]]);
  else if(p[0]==='led')pins.push(['LED+',use(p[2])],['LED-',use(p[3])]);
  else if(p[0]==='buz')pins.push([p[1]+'+',use(p[2])],[p[1]+'-',use(p[3])]);
  else if(p[0]==='two')pins.push([p[1]+'1',use(p[2])],[p[1]+'2',use(p[3])]);
  else if(p[0]==='pot')['g','milieu','d'].forEach((n,i)=>pins.push(['pot '+n,use('D'+(c+i))]));
  else if(p[0]==='btn'){use('E'+c);use('F'+c);use('E'+(c+2));use('F'+(c+2));pins.push(['btn a','lo'+c],['btn b (diag)','hi'+(c+2)]);}
  else if(p[0]==='rgb')['R','COM','V','B'].forEach((n,i)=>pins.push([n,use('D'+(c+i))]));
  else if(p[0]==='chip')['1QB','2QC','3QD','4QE','5QF','6QG','7QH','8GND'].forEach((n,i)=>pins.push([n,use('E'+(c+i))])),['16VCC','15QA','14SER','13OE','12RCLK','11SRCLK','10SRCLR','9'].forEach((n,i)=>pins.push([n,use('F'+(c+i))]));
  else if(p[0]==='seg1')['E','D','COM','C','DP'].forEach((n,i)=>pins.push([n,use('D'+(c+i))])),['G','F','COM2','A','B'].forEach((n,i)=>pins.push([n,use('H'+(c+i))]));
  else if(p[0]==='seg4')['E','D','DP','C','G','DIG4'].forEach((n,i)=>pins.push([n,use('E'+(c+i))])),['DIG1','A','F','DIG2','DIG3','B'].forEach((n,i)=>pins.push([n,use('G'+(c+i))]));
  else if(p[0]==='on')p[3].forEach((n,i)=>pins.push([n,use('J'+(p[2]+i))]));
  else if(p[0]==='off')p[2].forEach(n=>pins.push([n,'M:'+n]));
  else if(p[0]==='psu'){u('PIN 3V3','+b');u('PIN GND','-b');}
 }
 const names=n=>Object.keys(up).filter(k=>k.startsWith('PIN')&&f(k)===f(n)).map(k=>k.slice(4));
 if(up['PIN 5V']&&up['PIN GND']&&f('PIN 5V')===f('PIN GND'))err('COURT-CIRCUIT');
 const out=pins.map(([n,x])=>{const d=names(x);const v=res.flatMap(([a,b,val])=>f(a)===f(x)?names(b).map(q=>q+'~'+val):f(b)===f(x)?names(a).map(q=>q+'~'+val):[]);
   const same=pins.filter(q=>q[0]!==n&&f(q[1])===f(x)).map(q=>'='+q[0]).filter(()=>!d.length&&!v.some(z=>!z.startsWith('GND')));
   return n+':'+([...d,...v,...same].join('+')||'·')});
 console.log(m.id,out.join(' | '));
 if(m.code){const mm=[...m.code.matchAll(/⟦(.*?)⟧/g)];if(mm.length!==1)err('trou de code');}
}
// "A5"/"A4" peuvent être un trou ou une broche : ici une broche analogique n'est utilisée que pour A0/A1
function HOLE(h,o,m){return /^A\d+$/.test(h)&&!['A0','A1'].includes(h) || /^D(1[4-9]|[2-9]\d)$/.test(h)}
console.log(bad?bad+' erreur(s)':'OK');
