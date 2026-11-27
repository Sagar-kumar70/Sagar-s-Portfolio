const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=document.documentElement;
const EMAIL='skumar75648840@gmail.com';
let fast=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sleep=ms=>new Promise(r=>setTimeout(r,fast?0:ms));
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),1800)};
/* skills */
const S={Languages:['Java','Python','JavaScript'],Frontend:['HTML5','CSS3','Tailwind CSS','Responsive Web Design'],'Core CS':['Data Structures & Algorithms','Object-Oriented Programming'],Tools:['Git','GitHub','Visual Studio Code','MySQL'],'AI & APIs':['AI API Integration','Basic REST APIs','Problem Solving','Debugging']};
const tabs=$('#tabs');
function show(k){$$('.tab').forEach(b=>b.classList.toggle('on',b.textContent===k));$('#chips').innerHTML=S[k].map((x,i)=>`<span style="animation-delay:${i*50}ms">${x}</span>`).join('')}
Object.keys(S).forEach(k=>{const b=document.createElement('button');b.className='tab';b.textContent=k;b.onclick=()=>show(k);tabs.appendChild(b)});show('Languages');
/* accent + theme */
[['#38e8ff','#06080c'],['#b6f23a','#06080c'],['#ff8a3d','#06080c'],['#ff4fa3','#fff']].forEach(([c,k])=>{const b=document.createElement('button');b.style.background=c;b.setAttribute('aria-label','Accent '+c);b.onclick=()=>{R.style.setProperty('--a',c);R.style.setProperty('--ink',k)};$('#sw').appendChild(b)});
$('#th').onclick=()=>R.dataset.theme=R.dataset.theme==='light'?'':'light';
/* contact */
$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(EMAIL);toast('Email copied')}catch(e){toast(EMAIL)}};
$('#cf').onsubmit=e=>{e.preventDefault();location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio message from '+$('#cn').value)}&body=${encodeURIComponent($('#cm').value)}`};
/* scroll progress + active nav */
addEventListener('scroll',()=>{$('#bar').style.width=scrollY/(R.scrollHeight-innerHeight)*100+'%';let c='top';$$('section,header').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)c=s.id});$$('.links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+c))},{passive:true});
/* self-building intro */
const T=$$('[data-b]');
T.forEach(e=>{e.style.minHeight=e.offsetHeight+'px';e.style.minWidth=e.offsetWidth+'px';e.classList.add('g');if(e.hasAttribute('data-t')){e.dataset.t=e.textContent;e.textContent=''}});
const tags=[['layout','#ff5b4f'],['color','#3ddc97'],['type','#f5c518'],['motion','#2dd4bf'],['pixels','#4f8cff'],['copy','#a78bfa']];
const cs=tags.map(([n,c])=>{const d=document.createElement('div');d.className='cur';d.innerHTML=`<svg width="16" height="16" viewBox="0 0 16 16"><path d="M1 1l5 14 2-6 6-2z" fill="${c}" stroke="#fff"/></svg><i style="background:${c}">${n}</i>`;document.body.appendChild(d);return d});
const mv=(c,x,y)=>c.style.transform=`translate(${x}px,${y}px)`;
const ctl=$('#ctl');ctl.onclick=()=>{if(ctl.textContent==='Replay')location.reload();fast=true};
async function intro(){if(fast)return;const m=$('#mono');m.classList.add('on');cs.forEach(c=>c.style.transition='none');
 await new Promise(res=>{const t0=performance.now();(function f(n){const t=(n-t0)/1800,r=Math.min(innerWidth,innerHeight)*.16;cs.forEach((c,i)=>{const a=t*5+i*Math.PI/3;mv(c,innerWidth/2+r*Math.cos(a)+20,innerHeight/2+r*Math.sin(a))});t<1&&!fast?requestAnimationFrame(f):res()})(t0)});
 m.classList.remove('on');cs.forEach(c=>c.style.transition='')}
async function run(){scrollTo(0,0);await intro();let i=0;
 for(const t of T){
  if(!fast){const r=t.getBoundingClientRect();if(r.bottom>innerHeight-70||r.top<60){scrollTo({top:scrollY+r.top-innerHeight/3,behavior:'instant'});await sleep(100)}}
  const ty=t.hasAttribute('data-t'),c=cs[i++%6];t.classList.remove('g');t.classList.add('wf');if(!ty)t.classList.add('bx');
  const r=t.getBoundingClientRect();t.dataset.dim=Math.round(r.width)+' × '+Math.round(r.height);
  if(!fast){mv(c,r.right-4,r.bottom-4);cs.forEach(o=>{if(o!==c)mv(o,r.left+Math.random()*r.width,Math.max(30,r.top+Math.random()*Math.min(r.height,140)-20))})}
  await sleep(ty?150:180);
  if(ty){const s=t.dataset.t,d=Math.min(30,380/s.length);for(let k=1;k<=s.length&&!fast;k++){t.textContent=s.slice(0,k);await sleep(d)}t.textContent=s}
  await sleep(40);t.classList.remove('wf','bx');t.style.minHeight=t.style.minWidth=''}
 cs.forEach(c=>c.style.opacity=0);scrollTo({top:0,behavior:'instant'});ctl.textContent='Replay';ready=1;rotate()}
/* rotating role */
async function rotate(){const e=$('#role'),W=['Aspiring Software Developer','Frontend Web Builder','AI API Tinkerer','DSA Problem Solver'];let i=0;
 while(true){await new Promise(r=>setTimeout(r,2200));i=(i+1)%W.length;const o=e.textContent;for(let k=o.length;k>=0;k--){e.textContent=o.slice(0,k);await new Promise(r=>setTimeout(r,18))}for(let k=1;k<=W[i].length;k++){e.textContent=W[i].slice(0,k);await new Promise(r=>setTimeout(r,35))}}}
let ready=0;
const ACC={cyan:['#38e8ff','#06080c'],lime:['#b6f23a','#06080c'],orange:['#ff8a3d','#06080c'],pink:['#ff4fa3','#fff']};
const setAccent=k=>{R.style.setProperty('--a',ACC[k][0]);R.style.setProperty('--ink',ACC[k][1])};
/* particle network + glow cursor */
const cv=$('#cv'),cx=cv.getContext('2d'),ring=$('#ring');let W,H,P=[],M={x:-999,y:-999},rg={x:0,y:0};
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.min(90,W*H/16000|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
size();addEventListener('resize',size);
addEventListener('pointermove',e=>{M.x=e.clientX;M.y=e.clientY;ring.style.opacity=1;ring.classList.toggle('h',!!e.target.closest('a,button,input,summary,textarea'))});
(function loop(){cx.clearRect(0,0,W,H);const col=getComputedStyle(R).getPropertyValue('--a').trim();cx.fillStyle=cx.strokeStyle=col;
 for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;const dx=p.x-M.x,dy=p.y-M.y,d=Math.hypot(dx,dy)||1;if(d<120){p.x+=dx/d*1.4;p.y+=dy/d*1.4}
  cx.globalAlpha=.7;cx.beginPath();cx.arc(p.x,p.y,1.4,0,7);cx.fill();if(d<170){cx.globalAlpha=(1-d/170)*.5;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(M.x,M.y);cx.stroke()}}
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);if(d<120){cx.globalAlpha=(1-d/120)*.3;cx.beginPath();cx.moveTo(P[i].x,P[i].y);cx.lineTo(P[j].x,P[j].y);cx.stroke()}}
 rg.x+=(M.x-rg.x)*.2;rg.y+=(M.y-rg.y)*.2;ring.style.transform=`translate(${rg.x}px,${rg.y}px)`;requestAnimationFrame(loop)})();
/* 3D tilt + magnetic buttons */
$$('.card,.av').forEach(e=>{e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect(),x=(v.clientX-r.left)/r.width,y=(v.clientY-r.top)/r.height;e.style.setProperty('--mx',x*100+'%');e.style.setProperty('--my',y*100+'%');if(ready)e.style.transform=`perspective(700px) rotateX(${(.5-y)*8}deg) rotateY(${(x-.5)*8}deg)`});e.addEventListener('pointerleave',()=>e.style.transform='')});
$$('.btn').forEach(b=>{b.addEventListener('pointermove',v=>{if(!ready)return;const r=b.getBoundingClientRect();b.style.transform=`translate(${(v.clientX-r.left-r.width/2)*.2}px,${(v.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
/* text scramble on hover */
$$('.nm,h2').forEach(e=>e.addEventListener('mouseenter',()=>{if(!ready||e.dataset.sc)return;e.dataset.sc=1;const o=e.textContent,G='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#<>/';let k=0;const t=setInterval(()=>{e.textContent=[...o].map((c,i)=>i<k||c===' '?c:G[Math.random()*G.length|0]).join('');k+=.6;if(k>=o.length){clearInterval(t);e.textContent=o;delete e.dataset.sc}},30)}));
/* command palette */
const go=id=>()=>$('#'+id).scrollIntoView({behavior:'smooth'});
const CMD=[['Go to Home',go('top')],['Go to Skills',go('skills')],['Go to Work',go('work')],['Go to About',go('about')],['Go to Contact',go('contact')],['Toggle theme',()=>$('#th').click()],...Object.keys(ACC).map(k=>['Accent: '+k,()=>setAccent(k)]),['Copy email',()=>$('#cp').click()],['Replay intro',()=>location.reload()]];
let sel=0,cur=CMD;const pal=$('#pal'),pi=$('#pi'),pl=$('#pl');
const draw=()=>{pl.innerHTML=cur.map((c,i)=>`<li class="${i===sel?'on':''}" data-i="${i}">${c[0]}</li>`).join('')};
const openP=()=>{pal.classList.add('on');pi.value='';cur=CMD;sel=0;draw();pi.focus()},closeP=()=>pal.classList.remove('on'),runC=i=>{const c=cur[i];if(c){closeP();c[1]()}};
$('#pk').onclick=openP;pal.onclick=e=>{if(e.target===pal)closeP()};pl.onclick=e=>{const l=e.target.closest('li');if(l)runC(+l.dataset.i)};
pi.oninput=()=>{cur=CMD.filter(c=>c[0].toLowerCase().includes(pi.value.toLowerCase()));sel=0;draw()};
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.classList.contains('on')?closeP():openP();return}
 if(!pal.classList.contains('on'))return;if(e.key==='Escape')closeP();else if(e.key==='ArrowDown'){sel=Math.min(sel+1,cur.length-1);draw()}else if(e.key==='ArrowUp'){sel=Math.max(sel-1,0);draw()}else if(e.key==='Enter')runC(sel)});
run();
