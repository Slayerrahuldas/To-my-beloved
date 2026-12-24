const $=s=>document.querySelector(s),root=document.documentElement;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,mq=matchMedia('(prefers-color-scheme:dark)');
const NOTES=[
"You laugh with your whole face, and I notice every single time.",
"Even our most ordinary days turn into good memories because you’re in them.",
"I love how you care about people without making a show of it.",
"You make hard weeks feel smaller just by being on the other end of a message.",
"I still find out new things about you, and I hope that never stops.",
"Thank you for being patient with me when I wasn’t easy to be patient with.",
"Out of everyone I’ve met, you’re the beloved I’m luckiest to have.",
"Last petal: you’re my beloved, and I’m so grateful for you."
];
const leaf=(x,y,r,rx,ry)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 ${-ry}C${rx*1.7} ${-ry*.4} ${rx*1.7} ${ry*.4} 0 ${ry}C${-rx*1.7} ${ry*.4} ${-rx*1.7} ${-ry*.4} 0 ${-ry}Z" fill="#8da088" stroke="#6a7f65" stroke-width=".5" opacity=".9"/><path d="M0 ${ry*.9}V${-ry*.8}" stroke="#c3d0bd" stroke-width=".6" opacity=".8"/></g>`;
const orc=(x,y,s,r=0)=>`<use href="#orc" x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}" transform="rotate(${r} ${x} ${y})"/>`;
const ros=(x,y,s)=>`<use href="#rz" x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}"/>`;
/* corners */
const cor='<svg viewBox="0 0 200 280"><path d="M16 -4C46 56 96 84 112 150S118 238 150 276" fill="none" stroke="#D4AF37" stroke-width="1.4"/>'+
[[40,52,40],[78,92,-30],[104,140,50],[116,196,-40],[134,246,30]].map(a=>leaf(a[0],a[1],a[2],6,17)).join('')+
[[34,44,78,-10],[92,104,64,14],[120,170,52,-8],[140,240,40,12]].map(a=>orc(a[0],a[1],a[2],a[3])).join('')+'</svg>';
$('.cl').innerHTML=cor;$('.cr').innerHTML=cor;
/* garden */
let g='';for(let i=0;i<11;i++){g+=leaf(i*38,70+(i%2)*10,(i%2?60:-60),9,24)}
for(let i=0;i<10;i++){g+=ros(i*42+4,92-(i%3)*9,64+(i%2)*18)}
for(let i=0;i<5;i++){g+=orc(i*90+40,100,34,i*20)}
$('#garden').innerHTML=g;
/* wreath */
let w='<circle cx="170" cy="170" r="128" fill="none" stroke="#D4AF37" stroke-width="1.5"/>',wb='';
for(let k=0;k<24;k++){const a=k*Math.PI/12,x=+(170+146*Math.sin(a)).toFixed(1),y=+(170-146*Math.cos(a)).toFixed(1);
w+=leaf(x,y,k*15+(k%2?70:-70),5,14);
if(k%3===0)wb+=orc(x,y,42,k*15);else if(k%3===1)wb+=ros(x,y,28)}
$('#wreath').innerHTML=w+wb;
/* rose */
let r='';for(let i=0;i<8;i++){r+=`<g class="pt" data-a="${i*45}" tabindex="0" role="button" aria-label="Pluck petal ${i+1} of 8" style="transform:rotate(${i*45}deg) translate(0px,0px) rotate(0deg)"><path d="M150 138C118 124 100 80 118 52Q134 40 150 48Q166 40 182 52C200 80 182 124 150 138Z" fill="url(#pw)" stroke="#cfcbbf"/><path d="M150 130V70M140 124Q126 94 128 66M160 124Q174 94 172 66" stroke="#e2ddcf" fill="none"/></g>`}
r+='<g pointer-events="none" fill="url(#pw)" stroke="#cfcbbf">';
for(let i=0;i<8;i++)r+=`<ellipse cx="150" cy="112" rx="26" ry="40" transform="rotate(${i*45+22.5} 150 150)"/>`;
r+='<circle cx="150" cy="150" r="34"/><circle cx="150" cy="150" r="20" fill="none"/><circle cx="150" cy="150" r="9" fill="none"/></g>';
$('#rose').innerHTML=r;
let n=0;const note=$('#note');
function pluck(el){if(el.classList.contains('off'))return;el.classList.add('off');el.blur();el.setAttribute('tabindex','-1');
const a=+el.dataset.a,dx=Math.round((Math.random()-.5)*90),rr=Math.round((Math.random()-.5)*160);
el.style.transform=`rotate(${a}deg) translate(${dx}px,-190px) rotate(${rr}deg)`;el.style.opacity=0;
note.textContent=NOTES[n];n++;note.classList.remove('in');void note.offsetWidth;note.classList.add('in');
$('#cnt').textContent=n+' of 8 plucked';if(n===8)$('#again').hidden=false}
$('#rose').addEventListener('click',e=>{const t=e.target.closest('.pt');if(t)pluck(t)});
$('#rose').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const t=e.target.closest('.pt');if(t){e.preventDefault();pluck(t);const nx=document.querySelector('.pt:not(.off)');if(nx)nx.focus()}}});
$('#again').addEventListener('click',()=>{document.querySelectorAll('.pt').forEach(el=>{el.classList.remove('off');el.setAttribute('tabindex','0');el.style.transform=`rotate(${el.dataset.a}deg) translate(0px,0px) rotate(0deg)`;el.style.opacity=1});n=0;note.textContent='Tap a petal to begin.';$('#cnt').textContent='0 of 8 plucked';$('#again').hidden=true});
/* scratch */
const sc=$('#scr'),sx=sc.getContext('2d');let sw=0,drawing=false,done=false,lx=0,ly=0;
function foil(){const f=$('#frame').clientWidth*.76,d=Math.min(devicePixelRatio||1,2);sw=f;sc.width=sc.height=Math.round(f*d);sx.setTransform(d,0,0,d,0,0);sx.globalCompositeOperation='source-over';
sc.style.opacity=1;sc.style.pointerEvents='auto';done=false;
const gr=sx.createLinearGradient(0,0,f,f);gr.addColorStop(0,'#efe2b4');gr.addColorStop(.5,'#c9a64a');gr.addColorStop(1,'#f3e8c2');sx.fillStyle=gr;sx.fillRect(0,0,f,f);
sx.fillStyle='rgba(255,255,255,.6)';sx.font='italic 24px "Cormorant Garamond",Georgia,serif';sx.textAlign='center';sx.fillText('Scratch here',f/2,f/2+6)}
const pos=e=>{const b=sc.getBoundingClientRect();return[(e.clientX-b.left)*sw/b.width,(e.clientY-b.top)*sw/b.height]};
function cut(a,b,c,d){sx.globalCompositeOperation='destination-out';sx.lineWidth=38;sx.lineCap='round';sx.beginPath();sx.moveTo(a,b);sx.lineTo(c,d);sx.stroke()}
function end(){if(!drawing)return;drawing=false;if(done)return;const w=sc.width,dt=sx.getImageData(0,0,w,w).data;let c=0,t=0;for(let i=3;i<dt.length;i+=64){t++;if(dt[i]<40)c++}
if(c/t>.5){done=true;sc.style.opacity=0;sc.style.pointerEvents='none';$('#cap').classList.add('show')}}
sc.addEventListener('pointerdown',e=>{drawing=true;sc.setPointerCapture(e.pointerId);[lx,ly]=pos(e);cut(lx,ly,lx,ly)});
sc.addEventListener('pointermove',e=>{if(!drawing)return;const[x,y]=pos(e);cut(lx,ly,x,y);lx=x;ly=y});
sc.addEventListener('pointerup',end);sc.addEventListener('pointercancel',end);
addEventListener('resize',()=>{if(!done&&!drawing)foil()});
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(foil);foil();
/* particles */
const cv=$('#fx'),cx=cv.getContext('2d');let W,H;
function rs(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',rs);rs();
const P=[],M=[];for(let i=0;i<(RM?0:18);i++)M.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*1.6,ph:Math.random()*6,v:.1+Math.random()*.2});
function pen(){cx.fillStyle=mq.matches?'#f6f2e8':'#fffefb';cx.strokeStyle=mq.matches?'rgba(255,255,255,.35)':'rgba(140,135,118,.5)';cx.lineWidth=.8}
function petal(s){const g=cx.createLinearGradient(0,s,0,-s);g.addColorStop(0,'#ead9b4');g.addColorStop(.5,'#fbf6e8');g.addColorStop(1,'#fff');cx.fillStyle=g;cx.beginPath();cx.moveTo(0,s);cx.bezierCurveTo(s*.95,s*.45,s*1.15,-s*.55,s*.4,-s*.95);cx.quadraticCurveTo(0,-s*.78,-s*.4,-s*.95);cx.bezierCurveTo(-s*1.15,-s*.55,-s*.95,s*.45,0,s);cx.fill();cx.stroke();cx.beginPath();cx.moveTo(0,s*.8);cx.lineTo(0,-s*.5);cx.globalAlpha*=.35;cx.stroke()}
function orch(s){for(let i=0;i<5;i++){cx.save();cx.rotate(i*1.2566);cx.beginPath();cx.ellipse(0,-s*.55,s*.32,s*.55,0,0,6.283);cx.fill();cx.stroke();cx.restore()}cx.fillStyle='#D4AF37';cx.beginPath();cx.arc(0,0,s*.13,0,6.283);cx.fill()}
function bud(s){cx.beginPath();cx.arc(0,0,s*.8,0,6.283);cx.fill();cx.stroke();cx.beginPath();cx.arc(0,0,s*.5,0,4.6);cx.stroke();cx.beginPath();cx.arc(0,0,s*.25,1,5.6);cx.stroke()}
function shower(c){for(let i=0;i<c;i++)P.push({k:Math.random()<.35?'o':'p',x:Math.random()*W,y:-30-Math.random()*H*.6,vy:2+Math.random()*3,vx:(Math.random()-.5)*.6,ph:Math.random()*6,r:Math.random()*6.28,vr:(Math.random()-.5)*.08,s:10+Math.random()*13})}
addEventListener('pointerdown',e=>{if(e.target===sc||e.target.closest('input'))return;P.push({k:'b',x:e.clientX,y:e.clientY,t:0,s:15+Math.random()*10,r:Math.random()*6.28,o:Math.random()<.65})});
let tilt=0,last=0,amb=0;
addEventListener('deviceorientation',e=>{tilt=Math.max(-20,Math.min(20,e.gamma||0))});
function loop(t){requestAnimationFrame(loop);const dt=Math.min((t-last)/16.7,3)||1;last=t;cx.clearRect(0,0,W,H);
if(!RM){root.style.setProperty('--sw',(Math.sin(t/2400)*1.6+tilt*.12).toFixed(2));root.style.setProperty('--sy',(-Math.min(scrollY*.1,50)).toFixed(1));
amb+=dt;if(amb>85&&P.length<26){amb=0;P.push({k:'a',x:Math.random()*W,y:-20,vy:.5+Math.random()*.7,vx:0,ph:Math.random()*6,r:Math.random()*6.28,vr:(Math.random()-.5)*.03,s:6+Math.random()*5})}}
for(const m of M){m.y-=m.v*dt;if(m.y<-5){m.y=H+5;m.x=Math.random()*W}cx.fillStyle=`rgba(212,175,55,${(.3+.35*Math.sin(t/900+m.ph)).toFixed(2)})`;cx.beginPath();cx.arc(m.x,m.y,m.r,0,6.283);cx.fill()}
for(let i=P.length-1;i>=0;i--){const p=P[i];cx.save();pen();
if(p.k==='b'){p.t+=dt/80;const e=Math.min(p.t*3,1),s=p.s*(1-Math.pow(1-e,3));cx.globalAlpha=p.t<.55?1:Math.max(0,1-(p.t-.55)/.45);cx.translate(p.x,p.y-p.t*10);cx.rotate(p.r+p.t*.4);p.o?orch(s):bud(s*.7);if(p.t>=1)P.splice(i,1)}
else{p.y+=p.vy*dt;p.x+=(Math.sin(p.y/40+p.ph)*.8+p.vx)*dt;p.r+=p.vr*dt;cx.translate(p.x,p.y);cx.rotate(p.r);if(p.k==='o')orch(p.s);else{cx.scale(.45+.55*Math.abs(Math.cos(p.y/45+p.ph)),1);petal(p.s)}if(p.y>H+40)P.splice(i,1)}
cx.restore()}}
requestAnimationFrame(loop);
/* bouquet */
(function(){let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const dot=(x,y,r)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" stroke="#d6d2c6" stroke-width=".5"/>`;
function gyp(n,a0,a1,spread){let o='';for(let i=0;i<n;i++){const a=(rnd()-.5)*spread*Math.PI/180,L=a0+rnd()*(a1-a0),ex=150+Math.sin(a)*L,ey=232-Math.cos(a)*L,qx=150+Math.sin(a)*L*.5+(rnd()-.5)*18,qy=232-Math.cos(a)*L*.55;
o+=`<path d="M150 232Q${qx.toFixed(1)} ${qy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="#8A9A86" stroke-width=".9"/>`;
for(let j=0;j<8;j++){const t=.55+rnd()*.45;o+=dot(150+(ex-150)*t+(rnd()-.5)*22,232+(ey-232)*t+(rnd()-.5)*18,1.6+rnd()*1.8)}}return o}
const defs='<defs><linearGradient id="bk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c2c2c"/><stop offset="1" stop-color="#0e0e0e"/></linearGradient></defs>';
const rp=[[52,182,66],[248,182,66],[92,128,78],[208,128,78],[150,160,76],[150,96,88]];
const stems=rp.map(p=>`<path d="M150 250L${p[0]} ${p[1]}" stroke="#8A9A86" stroke-width="2.4" fill="none"/>`).join('');
const lv=[[40,150,-62],[262,150,62],[66,104,-38],[234,104,38],[150,36,0],[28,196,-75],[272,196,75]].map(a=>leaf(a[0],a[1],a[2],9,26)).join('');
const gd='stroke="#D4AF37"',pl='fill="url(#bk)"';
const L='M150 364L28 214Q96 192 172 190Z',R='M150 364L272 214Q204 192 128 190Z';
const paper=`<path d="${L}" ${pl} ${gd} stroke-width="2.4" stroke-linejoin="round"/><path d="${L}" transform="translate(117 256) scale(.9) translate(-117 -256)" fill="none" ${gd} stroke-width="1" opacity=".8"/><path d="${R}" ${pl} ${gd} stroke-width="2.4" stroke-linejoin="round"/><path d="${R}" transform="translate(183 256) scale(.9) translate(-183 -256)" fill="none" ${gd} stroke-width="1" opacity=".8"/><path d="M150 364L124 240" stroke="#fff" stroke-opacity=".12" fill="none"/>`;
const bow='<path d="M75 272Q150 296 225 272" fill="none" stroke="#D4AF37" stroke-width="8" stroke-linecap="round"/><g fill="#e3c765" stroke="#b8941f" stroke-width=".8"><path d="M147 290Q138 314 128 332L141 327L146 336Q150 314 152 292Z"/><path d="M153 290Q162 314 172 332L159 327L154 336Q150 314 148 292Z"/><ellipse cx="130" cy="282" rx="19" ry="9" transform="rotate(-24 130 282)"/><ellipse cx="170" cy="282" rx="19" ry="9" transform="rotate(24 170 282)"/><circle cx="150" cy="285" r="6" fill="#D4AF37"/></g>';
const fl=(x,y,r)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" stroke="#d9d4c4" stroke-width=".5"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r=".7" fill="#cdd5ae"/>`;
function cl(x,y,k,sp){let o=`<path d="M${150+(x-150)*.55} ${150+(y-150)*.55}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#7f9a78" stroke-width=".9" fill="none"/>`;for(let i=0;i<k;i++){const a=rnd()*6.283,d=Math.sqrt(rnd())*sp,fx=x+Math.cos(a)*d,fy=y+Math.sin(a)*d;o+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${fx.toFixed(1)} ${fy.toFixed(1)}" stroke="#8fa588" stroke-width=".5" fill="none"/>`+fl(fx,fy,1.7+rnd()*1.3)}return o}
const gl=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C14-10 13-28 0-40C-13-28-14-10 0 0Z" fill="url(#lg)" stroke="#2a412a" stroke-width=".8"/><path d="M0-2V-36" stroke="#a9c29a" stroke-width=".8" opacity=".7"/></g>`;
const rr=(x,y,s,r)=>`<g transform="rotate(${r} ${x} ${y})">${ros(x,y,s)}</g>`;
let g1='',g2='';
for(let i=0;i<24;i++){const a=(-110+i*(220/23))*Math.PI/180,q=118+rnd()*24;g1+=cl(150+Math.sin(a)*q,150-Math.cos(a)*q*.92,9,16)}
for(let i=0;i<8;i++)g2+=cl(60+rnd()*180,174+rnd()*26,6,11);
const top1='M22 214L58 182L100 208L150 160L200 206L242 180L278 214',top2='M60 214L90 178L128 208L168 170L208 206L250 180L268 218';
const bk1=top1+'L168 288L132 288Z',bk2=top2+'L166 288L134 288Z';
let fd='';const vs=[[128,208],[208,206]],ri=[[90,178],[168,170],[250,180]];
const gv=p=>`M150 288Q${(p[0]+150)/2+(p[0]<150?-6:6)} ${(p[1]+288)/2+10} ${p[0]} ${p[1]+2}`;
vs.forEach((p,i)=>fd+=`<path d="M150 288L${p[0]} ${p[1]}L${ri[i+1][0]} ${ri[i+1][1]}Z" fill="#000" fill-opacity=".28"/><path d="${gv(p)}" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="12"/><path d="${gv(p)}" fill="none" stroke="#000" stroke-opacity=".9" stroke-width="3.6"/>`);
ri.forEach(p=>fd+=`<path d="${gv(p)}" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="1.4"/>`);
let st='';for(let i=0;i<9;i++){const x1=150+(i-4)*6.5,y1=356+(i%3)*7;st+=`<path d="M${150+(i-4)*3} 282L${x1} ${y1}" stroke="#5f7d4f" stroke-width="4.6"/><ellipse cx="${x1}" cy="${y1}" rx="2.3" ry="1.2" fill="#cfdcaa"/>`}
const edge=t=>`<path d="${t}" fill="none" stroke="url(#gd2)" stroke-width="2.8" stroke-linejoin="miter"/><path d="${t}" transform="translate(0 5)" fill="none" stroke="#D4AF37" stroke-width=".9" opacity=".75"/>`;
const gs='stroke="#a98524" stroke-width=".6"';
const wrap='<defs><linearGradient id="pk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#303036"/><stop offset=".55" stop-color="#18181b"/><stop offset="1" stop-color="#0c0c0e"/></linearGradient><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset=".4" stop-color="#000" stop-opacity="0"/></linearGradient><linearGradient id="gd2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e8b4"/><stop offset=".5" stop-color="#D4AF37"/><stop offset="1" stop-color="#a98524"/></linearGradient><linearGradient id="sat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf3dc"/><stop offset="1" stop-color="#e7d6a4"/></linearGradient></defs>'+st+
`<path d="${bk1}" fill="#0e0e10"/><path d="${bk1}" fill="url(#sh)"/><path d="${bk2}" fill="url(#pk)"/><path d="${bk2}" fill="url(#sh)"/>`+'<filter id="fb"><feGaussianBlur stdDeviation=".5"/></filter><g filter="url(#fb)">'+fd+'</g>'+edge(top1)+edge(top2)+
`<path d="M148 296C130 322 104 346 84 374L100 376C116 356 142 330 154 300Z" fill="url(#sat)" stroke="#D4AF37" stroke-width=".7"/><path d="M152 296C170 322 196 346 216 374L200 376C184 356 158 330 146 300Z" fill="url(#sat)" stroke="#D4AF37" stroke-width=".7"/><path d="M126 282Q150 294 174 282L175 292Q150 304 125 292Z" fill="url(#gd2)" ${gs}/><path d="M150 292C128 270 108 276 112 292C114 304 136 300 150 292Z" fill="url(#gd2)" ${gs}/><path d="M150 292C172 270 192 276 188 292C186 304 164 300 150 292Z" fill="url(#gd2)" ${gs}/><ellipse cx="150" cy="292" rx="8" ry="6.5" fill="url(#gd2)" ${gs}/>`;
const leaves=[[44,196,-75,.9],[256,196,75,.9],[84,208,-115,.8],[216,208,115,.8],[100,62,-32,.7],[198,58,34,.7],[150,46,2,.7],[30,150,-95,.8],[270,150,95,.8]].map(a=>gl(a[0],a[1],a[2],a[3])).join('');
const roses=[[58,166,58,-18],[242,166,58,25],[96,108,74,12],[204,106,74,-12],[150,86,80,6],[120,168,84,-6],[182,166,82,14],[150,132,70,0]].map(a=>rr(a[0],a[1],a[2],a[3])).join('');
const tails='<g fill="#f1e7c9" stroke="#D4AF37" stroke-width=".8"><path d="M148 292C120 330 90 340 66 374L84 374C102 352 128 338 154 298Z"/><path d="M152 292C180 330 210 340 234 374L216 374C198 352 172 338 146 298Z"/></g>';
$('#bq').innerHTML='<svg viewBox="0 0 300 380" role="img" aria-label="A hand-tied bouquet of cream white roses and gypsophila wrapped in black paper with champagne gold borders">'+defs+'<defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b8a5c"/><stop offset="1" stop-color="#2f4a2e"/></linearGradient></defs>'+g1+leaves+roses+g2+wrap+'</svg>'})();
/* envelope + finale */
function openEnv(){const env=$('#env');if(env.classList.contains('open'))return;env.classList.add('open');document.body.classList.remove('lock');
try{if(typeof DeviceOrientationEvent!=='undefined'&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().catch(()=>{})}catch(e){}
shower(20);if(navigator.vibrate)navigator.vibrate(30)}
$('#envbtn').addEventListener('click',openEnv);
$('#bouq').addEventListener('click',()=>{shower(RM?30:140);if(navigator.vibrate)navigator.vibrate([40,60,40,60,90]);const b=$('#bq');b.hidden=false;b.classList.remove('rise');void b.offsetWidth;b.classList.add('rise');b.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});const s=$('#sign');s.hidden=false;s.classList.remove('in');void s.offsetWidth;s.classList.add('in')});
