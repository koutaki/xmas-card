// 画面の切り替え・音・共通の絵
const $=i=>document.getElementById(i),R=Math.random,wait=ms=>new Promise(r=>setTimeout(r,ms));
let ac,out,muted=false;
const bgm=new Audio('bgm.mp3');bgm.loop=true;bgm.preload='auto';bgm.volume=.55;
function unlock(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
 if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=muted?0:.9;const c=ac.createDynamicsCompressor();out.connect(c);c.connect(ac.destination)}catch{}}
 if(ac&&ac.state!=='running')ac.resume()}
const ok=()=>ac&&ac.state==='running';
// 効果音：高さa→b、長さd秒
function tone(a,b,d,{type='sine',g=.2,w=0}={}){if(!ok())return;const t=ac.currentTime+w,o=ac.createOscillator(),e=ac.createGain();o.type=type;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(g,t+.006);e.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(e);e.connect(out);o.start(t);o.stop(t+d+.02)}
let nb;function noise(d,{f=1200,q=.8,g=.3,w=0,to=f}={}){if(!ok())return;if(!nb){nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=R()*2-1}const t=ac.currentTime+w,s=ac.createBufferSource(),b=ac.createBiquadFilter(),e=ac.createGain();s.buffer=nb;s.loop=true;b.type='bandpass';b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(to,t+d);b.Q.value=q;e.gain.setValueAtTime(g,t);e.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b);b.connect(e);e.connect(out);s.start(t,R()*.5);s.stop(t+d+.02)}
const N=m=>440*2**((m-69)/12),ring=(ms,gap=.09,g=.14)=>ms.forEach((m,i)=>{tone(N(m),N(m),1.3,{g,w:i*gap});tone(N(m)*2.76,N(m)*2.76,.5,{g:g*.3,w:i*gap})});
// めぇ〜
function mee(p=1){if(!ok())return;const t=ac.currentTime,d=.62+R()*.25,o=ac.createOscillator(),am=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain(),e=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(330*p,t);o.frequency.linearRampToValueAtTime(420*p,t+.12);o.frequency.linearRampToValueAtTime(350*p,t+d);l.frequency.value=11;lg.gain.value=.35;am.gain.value=.65;l.connect(lg);lg.connect(am.gain);
 e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(.34,t+.06);e.gain.setValueAtTime(.3,t+d*.7);e.gain.exponentialRampToValueAtTime(.001,t+d);for(const [f,q,g] of[[720*p**.4,5,1],[1750*p**.4,7,.55],[2900,8,.2]]){const b=ac.createBiquadFilter(),x=ac.createGain();b.type='bandpass';b.frequency.value=f;b.Q.value=q;x.gain.value=g;o.connect(b);b.connect(x);x.connect(am)}am.connect(e);e.connect(out);o.start(t);l.start(t);o.stop(t+d+.05);l.stop(t+d+.05)}

// ひつじ（絵）
const sheepSVG=(mikan=true,eyes='open')=>{let w='';const P=[[60,92,26],[84,68,28],[118,56,30],[152,60,29],[182,80,28],[196,108,27],[186,138,28],[154,154,29],[118,158,30],[84,150,28],[58,124,27],[128,108,58]];for(const [x,y,r] of P)w+=`<circle cx="${x}" cy="${y+5}" r="${r}" fill="#ecd5c6"/>`;for(const [x,y,r] of P)w+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fffaf5"/>`;
 const e=eyes==='open'?'<ellipse cx="100" cy="117" rx="11.5" ry="14" fill="#33201c"/><ellipse cx="152" cy="117" rx="11.5" ry="14" fill="#33201c"/><path d="M91 122q9 14 18 0-3 9-9 9t-9-9zM143 122q9 14 18 0-3 9-9 9t-9-9z" fill="#a8664b"/><circle cx="96" cy="111" r="4.6" fill="#fff"/><circle cx="148" cy="111" r="4.6" fill="#fff"/><circle cx="104.500" cy="123" r="2.200" fill="#fff"/><circle cx="156.500" cy="123" r="2.200" fill="#fff"/>':'<path d="M89 120q11-15 22 0M141 120q11-15 22 0" fill="none" stroke="#33201c" stroke-width="5" stroke-linecap="round"/>';
 return`<g><path d="M92 170v26M112 176v24M144 176v24M166 170v26" stroke="#6b463a" stroke-width="13" stroke-linecap="round"/>${w}<ellipse cx="66" cy="106" rx="21" ry="11" transform="rotate(24 66 106)" fill="#f3cbb4"/><ellipse cx="186" cy="106" rx="21" ry="11" transform="rotate(-24 186 106)" fill="#f3cbb4"/><ellipse cx="126" cy="116" rx="46" ry="38" fill="#fde5d5"/><g fill="#fffaf5"><circle cx="100" cy="82" r="15"/><circle cx="122" cy="75" r="18"/><circle cx="147" cy="80" r="16"/></g>${e}<ellipse cx="85" cy="135" rx="11" ry="7" fill="#ffb3a8"/><ellipse cx="167" cy="135" rx="11" ry="7" fill="#ffb3a8"/><path d="M121 127h10l-5 5zM126 132v3M118 135q4 6 8 0 4 6 8 0" fill="#c98474" stroke="#8c5145" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(126 161)"><path d="M0 0Q-34-18-36 2-34 20 0 0 34-18 36 2 34 20 0 0z" fill="#d8303a"/><path d="M-3 2-16 24-2 18zM3 2l13 22-14-6z" fill="#b8232d"/><circle r="8.500" fill="#ffcb45"/><circle cy="3" r="1.800" fill="#6d4a12"/></g>${mikan?'<circle cx="124" cy="46" r="21" fill="#f58f1f"/><path d="M106 40a21 21 0 0 1 24-14" fill="none" stroke="#ffc266" stroke-width="5" stroke-linecap="round"/><path d="M124 27q14-15 26-5-10 11-26 5z" fill="#3f8a3a"/>':''}</g>`};
{let rays='';for(let i=0;i<20;i++)rays+=`<path d="M200 170 ${200+520*Math.cos(i*Math.PI/10)} ${170+520*Math.sin(i*Math.PI/10)} ${200+520*Math.cos((i+.5)*Math.PI/10)} ${170+520*Math.sin((i+.5)*Math.PI/10)}z"/>`;
 const cloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#f2c14e" stroke-width="5" stroke-linecap="round"><path d="M0 40h120M20 26h110a13 13 0 1 0-13-13M40 54h70"/></g>`;
 const ume=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(a=>`<circle cx="0" cy="-11" r="9.5" transform="rotate(${a})" fill="#fff"/>`).join('')}<circle r="5" fill="#f2c14e"/></g>`;
 $('art').innerHTML=`<svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMax slice"><rect x="-400" y="-400" width="1200" height="900" fill="#d8362a"/><g class="ray" fill="#e4513a">${rays}</g><circle cx="200" cy="158" r="104" fill="#f2c14e"/><circle cx="200" cy="158" r="104" fill="none" stroke="#ffe39a" stroke-width="5"/>
 <path d="M-160 330Q70 270 158 118q42-14 84 0Q330 270 560 330z" fill="#7d1717"/><path d="M158 118q42-14 84 0 22 40 46 72l-22-8-16 22-22-20-26 28-22-28-26 20-14-22-28 10q26-34 46-74z" fill="#fff"/>
 ${cloud(18,92,.8)}${cloud(286,60,.78)}${cloud(270,196,.62)}
 <path d="M-200 300Q100 262 260 290T640 292V480H-200z" fill="#b81f18"/>
 <g class="bob"><g transform="translate(18 152) scale(.88)">${sheepSVG(true)}</g></g><g class="bob2"><g transform="translate(254 218) scale(.47)">${sheepSVG(false,'smile')}</g></g>
 <path d="M400 10Q352 30 330 74M368 32q-6 20-24 24" fill="none" stroke="#5a1a12" stroke-width="7" stroke-linecap="round"/>${ume(332,76,1)}${ume(358,42,.9)}${ume(344,58,.6)}${ume(384,18,1.05)}${ume(386,58,.7)}</svg>`}

// 画面の切り替え（スマホの「戻る」でも戻れる）
const views=['top','hinode','hitsuji','omikuji'],hooks={};let cur='top';
function show(v){if(!views.includes(v))v='top';if(v!=='top')$('ask').style.animation='none';if(hooks[cur]?.leave&&cur!==v)hooks[cur].leave();cur=v;for(const x of views)$(x).hidden=x!==v;$('back').hidden=v==='top';$('mute').hidden=!ac;
 if(v==='hinode')bgm.pause();else if(ac&&!muted)bgm.play().catch(()=>{});hooks[v]?.enter?.()}
const go=v=>{unlock();if(v===cur)return;if(v==='top'){history.replaceState(null,'','#');show('top')}else{history.pushState(null,'','#'+v);show(v)}};
document.addEventListener('click',e=>{unlock();const b=e.target.closest('[data-go]');if(b){ring([79,86],.07,.1);go(b.dataset.go)}});
$('back').onclick=()=>go('top');addEventListener('popstate',()=>show(location.hash.slice(1)||'top'));
if(location.hash)history.replaceState(null,'',location.pathname);
$('mute').onclick=()=>{muted=!muted;bgm.muted=film.muted=muted;if(ac)out.gain.value=muted?0:.9;if(!muted&&cur!=='hinode')bgm.play().catch(()=>{});$('mute').textContent=muted?'音を出す':'音を消す'};
let was=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){was=!bgm.paused;bgm.pause();film.pause();ac?.suspend()}else{ac?.resume();if(was)bgm.play().catch(()=>{});if(cur==='hinode'&&!film.ended)film.play().catch(()=>{})}});

// 初日の出
const film=$('film'),KT=[9.5,11,12.5],kw=[...document.querySelectorAll('#kotoba span')],kb=$('kotoba');
const fin=()=>{kw.forEach(e=>e.classList.add('on'));setTimeout(()=>{if(cur==='hinode'&&(film.ended||film.error||film.paused)){kb.classList.add('end');$('fend').classList.add('on')}},film.ended?900:0)};
const roll=()=>{$('fend').classList.remove('on');kb.classList.remove('end');kw.forEach(e=>e.classList.remove('on'));film.currentTime=0;film.play().catch(fin)};
// 言葉は動画の時刻に合わせて一つずつ出す
film.ontimeupdate=()=>kw.forEach((e,i)=>{if(film.currentTime>=KT[i]-.12)e.classList.add('on')});
hooks.hinode={enter:roll,leave:()=>film.pause()};film.onended=fin;$('replay').onclick=roll;film.onerror=fin;
