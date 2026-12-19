// ===== PORTADA, MÚSICA Y SORPRESA =====
// Aquí está: la portada animada, la música y el mensaje "Feliz día del chef".
// Textos de la portada: están en index.html ("Tengo una sorpresa").
// Mensaje final: busca "Feliz día" en index.html.
// Segundos en que aparece la sorpresa: busca setTimeout(reveal,16000)  (16000 = 16 s)
let t0=null;
const $=s=>document.querySelector(s),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=v=>1-Math.pow(1-v,3);
$('#dino').src=DINO;
document.querySelectorAll('.tile').forEach((e,i)=>e.src=P[i]);
for(let i=0;i<48;i++){const s=document.createElement('i');s.className='st';s.style.fontStyle='normal';s.textContent=i%3?'•':'✦';s.style.cssText+=`;left:${Math.random()*100}%;top:${Math.random()*100}%;font-size:${5+Math.random()*10}px;animation-duration:${2+Math.random()*3}s;animation-delay:-${Math.random()*4}s`;$('#fx').appendChild(s)}
for(let i=0;i<9;i++){const s=document.createElement('i');s.textContent=i%2?'✦':'♡';s.style.cssText=`transform:rotate(${i*40}deg) translateX(${27+(i%3)*5}vmin);font-size:${12+(i%3)*5}px;animation-delay:-${i*.4}s`;$('#orbs').appendChild(s)}
for(let i=0;i<28;i++){const s=document.createElement('span');s.className='fh';s.textContent='♡';s.style.cssText=`left:${Math.random()*100}%;font-size:${14+Math.random()*22}px;animation-duration:${7+Math.random()*8}s;animation-delay:-${Math.random()*14}s`;$('#intro').appendChild(s)}

// Música (recorte 1:02 a 1:38, en bucle)
let ac,gain,fbA,musOn=true;
function ab(b){const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer}
function fb(){try{fbA=new Audio('data:audio/mpeg;base64,'+AUDIO);fbA.loop=true;fbA.volume=musOn?.85:0;fbA.play().catch(()=>{})}catch(e){}}
function startMusic(){try{ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();gain=ac.createGain();gain.gain.value=0;gain.connect(ac.destination);
 ac.decodeAudioData(ab(AUDIO)).then(buf=>{const s=ac.createBufferSource();s.buffer=buf;s.loop=true;s.connect(gain);s.start();gain.gain.linearRampToValueAtTime(musOn?.85:0,ac.currentTime+2)}).catch(fb)}catch(e){fb()}}
$('#mus').onclick=()=>{musOn=!musOn;$('#mus').textContent=musOn?'♫ Música':'♫ Silencio';if(gain)gain.gain.setTargetAtTime(musOn?.85:0,ac.currentTime,.15);if(fbA)fbA.volume=musOn?.85:0};

// Sorpresa
function confetti(){const E=['🍳','🧁','🍝','✨','💜','🐱','🥐','💗'];for(let i=0;i<34;i++){const s=document.createElement('span');s.className='cf';s.textContent=E[i%E.length];s.style.cssText=`left:${Math.random()*100}%;font-size:${18+Math.random()*22}px;animation-duration:${4+Math.random()*4}s;animation-delay:${Math.random()*2}s`;document.body.appendChild(s);setTimeout(()=>s.remove(),11000)}}
function reveal(){$('#rev').classList.add('show');if(typeof fire==='function')fire();confetti();setTimeout(()=>$('#rev').classList.add('mini'),7500)}

$('#go').onclick=()=>{$('#intro').classList.add('off');t0=performance.now();if(typeof fire==='function')fire();startMusic();if(typeof THREE==='undefined')$('#hint').textContent='La galaxia necesita internet. Conéctate y recarga la página.';$('#mus').style.display='block';
 setTimeout(()=>$('#hint').style.opacity=1,5000);setTimeout(()=>$('#hint').style.opacity=0,17000);setTimeout(reveal,16000)};

