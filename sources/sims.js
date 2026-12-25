/* Petites simulations : une par mission. Les minuteries sont arrêtées quand on quitte l'écran. */
let timers=[],audio=null,osc=null;
const every=(f,ms)=>{const t=setInterval(f,ms);timers.push(()=>clearInterval(t));f()};
const loopSeq=(fn)=>{let dead=false;timers.push(()=>dead=true);const wait=ms=>new Promise((r,j)=>setTimeout(()=>dead?j():r(),ms));(async()=>{try{while(true)await fn(wait)}catch(e){if(e)console.error(e)}})()};
function stopAll(){timers.forEach(f=>f());timers=[];quiet()}
function quiet(){if(osc){osc.stop();osc=null}}
function beep(f){audio??=new(window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume();if(!osc){osc=audio.createOscillator();osc.type='square';const g=audio.createGain();g.gain.value=.035;osc.connect(g).connect(audio.destination);osc.start()}osc.frequency.value=f}
const led=(c='#ff4040',id='')=>`<div class="ld" ${id?`data-l="${id}"`:''} style="--c:${c}"></div>`;
const LC={red:'#ff4040',yellow:'#ffd02e',green:'#3ddc68'};
const rng=(l,v=512,max=1023,min=0)=>`<label>${l}<input type="range" min="${min}" max="${max}" value="${v}"></label>`;
const ser=()=>`<div class="ser" aria-label="Moniteur série"></div>`;
function seg(n){const P={A:'20,8 60,8',B:'64,12 64,50',C:'64,58 64,96',D:'20,100 60,100',E:'16,58 16,96',F:'16,12 16,50',G:'20,54 60,54'},on=['ABCDEF','BC','ABGED','ABGCD','FGBC','AFGCD','AFGECD','ABC','ABCDEFG','ABCDFG'][n];
 return `<svg viewBox="0 0 80 108" width="64">${Object.entries(P).map(([k,p])=>`<polyline points="${p}" fill="none" stroke="${on.includes(k)?'#ff4a3d':'#24423b'}" stroke-width="10" stroke-linecap="round"/>`).join('')}</svg>`}
const dial=(c='#f3c78f')=>`<svg viewBox="0 0 140 140" width="140"><circle cx="70" cy="70" r="60" fill="#1c3a34"/><g data-a><rect x="65" y="14" width="10" height="60" rx="5" fill="${c}"/></g><circle cx="70" cy="70" r="11" fill="#fff"/></svg>`;
function sim(k,el){const $=s=>el.querySelector(s),$$=s=>[...el.querySelectorAll(s)],set=(e,o)=>e.style.setProperty('--o',o?(o===true?1:.16+o*.84):.16);
 const log=(s)=>{const e=$('.ser');e.textContent=(e.textContent+'\n'+s).split('\n').slice(-6).join('\n')},rot=d=>$('[data-a]').setAttribute('transform',`rotate(${d} 70 70)`),val=(i=0)=>+$$('input')[i].value;
 const hold=(b,f)=>{b.onpointerdown=()=>f(1);b.onpointerup=b.onpointerleave=b.onpointercancel=()=>f(0);b.onkeydown=e=>{if(!e.repeat&&(e.key===' '||e.key==='Enter'))f(1)};b.onkeyup=()=>f(0)};
 const S={
 blink(){el.innerHTML=led();loopSeq(async w=>{set($('.ld'),true);await w(1000);set($('.ld'),0);await w(1000)})},
 chase(){el.innerHTML=['red','yellow','green','red','yellow','green'].map(c=>led(LC[c])).join('');loopSeq(async w=>{for(const v of[0,true])for(const l of $$('.ld')){set(l,v);await w(200)}})},
 traffic(){el.innerHTML=['red','yellow','green'].map(c=>led(LC[c])).join('');loopSeq(async w=>{const[r,j,v]=$$('.ld');set(v,true);await w(5000);set(v,0);for(let i=0;i<3;i++){await w(500);set(j,true);await w(500);set(j,0)}await w(500);set(r,true);await w(5000);set(r,0)})},
 potblink(){el.innerHTML=led()+rng('Tourne le potentiomètre')+ser();loopSeq(async w=>{const p=50+val()*450/1023;log(val());set($('.ld'),true);await w(p);set($('.ld'),0);await w(p)})},
 button(){el.innerHTML=led()+'<button>Appuie ici</button>';hold($('button'),v=>set($('.ld'),!!v))},
 fade(){el.innerHTML=led(LC.green);let v=0,d=5;every(()=>{v+=d;if(v>=255||v<=0)d=-d;set($('.ld'),v/255)},30)},
 duel(){el.innerHTML='<div class="opts">'+['red','yellow','green'].map((c,i)=>`<div style="display:grid;gap:12px;justify-items:center">${led(LC[c])}<button>Joueur ${i+1}</button></div>`).join('')+'</div><button data-n>Nouvelle partie</button>';let win=0;$$('.opts button').forEach((b,i)=>b.onpointerdown=b.onclick=()=>{if(!win){win=1;set($$('.ld')[i],true)}});$('[data-n]').onclick=()=>{win=0;$$('.ld').forEach(l=>set(l,0))}},
 buzz(){el.innerHTML='<button>Écouter le bip</button><button data-s>Silence</button>';$('button').onclick=()=>beep(2300);$('[data-s]').onclick=quiet},
 tone(){el.innerHTML=rng('Fréquence : <span>400 Hz</span>',400,2000,100)+'<button>Jouer 2 secondes</button>';let t;timers.push(()=>clearTimeout(t));$('input').oninput=()=>{$('span').textContent=val()+' Hz';if(osc)beep(val())};$('button').onclick=()=>{clearTimeout(t);beep(val());t=setTimeout(quiet,2000)}},
 rgb(){el.innerHTML='<div class="ld" style="width:90px;height:90px"></div>'+rng('Rouge',255,255)+rng('Vert',120,255)+rng('Bleu',0,255)+'<code></code>';const f=()=>{const v=[0,1,2].map(val);const l=$('.ld');l.style.setProperty('--c',`rgb(${v})`);l.style.setProperty('--o',1);$('code').textContent=`couleur(${v.join(', ')});`};el.oninput=f;f()},
 ldr(){el.innerHTML=rng('Lumière (à gauche : ombre)')+'<button>Allumer le son</button><button data-s>Silence</button><code></code>';const f=()=>{const n=200+Math.floor(val()/4);$('code').textContent=n+' Hz';if(osc)beep(n)};el.oninput=f;f();$('button').onclick=()=>beep(200+val()/4);$('[data-s]').onclick=quiet},
 tilt(){el.innerHTML=led()+'<svg viewBox="0 0 140 140" width="140"><g data-a><rect x="48" y="25" width="44" height="90" rx="10" fill="#5d7770"/><circle data-b cx="70" cy="98" r="13" fill="#e8ecea"/><path d="M58 112v14M82 112v14" stroke="#f3c78f" stroke-width="5"/></g></svg>'+rng('Penche le capteur',0,90,0);const f=()=>{const p=val()>40;rot(val());$('[data-b]').setAttribute('cy',p?40:98);set($('.ld'),!p)};el.oninput=f;f()},
 shift(){el.innerHTML=Array(8).fill(0).map((_,i)=>led(LC[['red','yellow','green'][i%3]])).join('')+'<code></code>';loopSeq(async w=>{for(let n=0;n<=8;n++){$$('.ld').forEach((l,i)=>set(l,i<n));$('code').textContent='leds = '+((1<<n)-1).toString(2).padStart(8,'0');await w(500)}})},
 seg1(){let n=0;every(()=>{el.innerHTML=seg(n);n=(n+1)%10},400)},
 seg4(){const t=Date.now();every(()=>{el.innerHTML=String(Math.floor((Date.now()-t)/100)%1e4).padStart(4,'0').split('').map(d=>seg(+d)).join('')},100)},
 sweep(){el.innerHTML=dial('#ff9b45');let a=30,d=2;every(()=>{a+=d;if(a>=150||a<=30)d=-d;rot(a-90)},30)},
 knob(){el.innerHTML=dial('#ff9b45')+rng('Tourne le bouton')+'<code></code>';const f=()=>{const a=Math.floor(val()*180/1023);rot(a-90);$('code').textContent='angle = '+a+'°'};el.oninput=f;f()},
 step(){el.innerHTML=dial()+ser();let n=0;every(()=>{n++;rot(n*11.25);log('Avance numero '+n)},900)},
 speed(){el.innerHTML=dial()+rng('Accélérateur',500);let a=0;every(()=>{a+=Math.floor(val()*10/1023)*.24*4;rot(a)},40)},
 sonar(){el.innerHTML=rng('Éloigne l’objet',30,400,2)+ser();every(()=>log('Distance : '+(val()+Math.random()*.6).toFixed(2)+' cm'),1000)},
 ir(){el.innerHTML='<div class="kp">'+[1,2,3,'+',4,5,6,'−',7,8,9,'0'].map(x=>`<button>${x}</button>`).join('')+'</div>'+ser();$$('button').forEach((b,i)=>b.onclick=()=>log('Code : FF'+((i*7919+4660)%65536).toString(16).toUpperCase().padStart(4,'0')))},
 dht(){el.innerHTML='<button>Souffler dessus</button>'+ser();let t=21,h=48,b=0;hold($('button'),v=>b=v);every(()=>{t+=b?.8:(21-t)*.2;h+=b?9:(48-h)*.2;h=Math.min(h,90);log(`Temp. : ${t.toFixed(0)} C  Humid. : ${h.toFixed(0)} %`)},1000)},
 lcd(){el.innerHTML='<div class="lcd"></div><label>Ton message (16 lettres)<input maxlength="16" value="Je suis Ohm" style="padding:10px;border-radius:8px;border:0;font:inherit"></label>';let o=1;every(()=>{$('.lcd').textContent=o?'Bonjour !\n'+$('input').value:'';o=!o},500)},
 water(){el.innerHTML='<div class="lcd"></div>'+rng('Plonge le capteur',0,600);const f=()=>$('.lcd').textContent=`Mesure : ${val()}\n${val()>220?"De l'eau !":"C'est sec..."}`;el.oninput=f;f()},
 joy(){el.innerHTML='<div class="lcd"></div><div style="display:grid;gap:10px">'+rng('Gauche – droite (X)')+rng('Haut – bas (Y)')+'<button>Appuyer</button></div>';let b=0;const f=()=>$('.lcd').textContent=`X=${val()}`.padEnd(8)+`Y=${val(1)}\nBouton : ${b?'OUI':'NON'}`;hold($('button'),v=>{b=v;f()});el.oninput=f;f()},
 therm(){el.innerHTML='<button>Pincer la perle</button>'+ser();let v=480,b=0;hold($('button'),x=>b=x);every(()=>{v+=b?(620-v)*.08:(480-v)*.05;log('Mesure : '+Math.round(v+Math.random()*2))},300)},
 motor(){el.innerHTML='<svg viewBox="0 0 140 140" width="150"><g data-a><path d="M70 70C50 40 60 12 78 12S88 50 70 70C104 54 128 66 126 82S92 90 70 70C84 104 70 128 56 126S54 90 70 70C38 86 12 74 14 58S48 48 70 70" fill="#f3c78f"/></g><circle cx="70" cy="70" r="8" fill="#fff"/></svg><button data-o>Allumer</button><button data-i>Échanger les fils</button>';let on=0,d=1,a=0,v=0;$('[data-o]').onclick=e=>{on=!on;e.target.textContent=on?'Éteindre':'Allumer'};$('[data-i]').onclick=()=>d=-d;every(()=>{v+=((on?16*d:0)-v)*.08;a+=v;rot(a)},30)},
 touch(){el.innerHTML='<button style="width:110px;height:110px">Touche-moi</button>'+ser();let b=0;hold($('button'),v=>{b=v;if(v)log('1 - Oh, un calin !')});every(()=>log(b?'1 - Oh, un calin !':"0 - Il y a quelqu'un ?"),1000)},
 keypad(){el.innerHTML='<div class="kp">'+[...'123A456B789C*0#D'].map(x=>`<button>${x}</button>`).join('')+'</div>'+ser();$$('button').forEach(b=>b.onclick=()=>log(b.textContent))}
 };S[k]();}
