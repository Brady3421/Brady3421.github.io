// Everything that moves with the music: background, cover pulse and full-screen visuals.
const lv=new Float32Array(16);let bass=0,slow=0,kick=0,lastBeat=0,rings=[],lt=0,skip=0;
const TAU=6.28318,rr=(a,b)=>a+Math.random()*(b-a);
function hear(dt,t){const s=now(),on=!au.paused&&!au.ended;let i=0,f=0,n=0;if(s.b){n=s.b.length/16;const x=Math.max(0,Math.min(n-1.01,au.currentTime*20));i=Math.floor(x);f=x-i}
 let raw=0;for(let b=0;b<16;b++){let v=0;if(on)v=s.b?(s.b[i*16+b]*(1-f)+s.b[Math.min(n-1,i+1)*16+b]*f)/255:(s.p[Math.floor(au.currentTime/s.d*59)]||30)/160;lv[b]+=(v-lv[b])*(1-Math.exp(-dt*(v>lv[b]?26:7)));if(b<3)raw=Math.max(raw,v)}
 bass+=(raw-bass)*(1-Math.exp(-dt*18));slow+=(raw-slow)*(1-Math.exp(-dt*2.5));if(on&&raw-slow>.17&&t-lastBeat>.24){lastBeat=t;kick=1;if(rings.length<5)rings.push(0);beatFx()}kick*=Math.exp(-dt*5)}

/* ---- background behind the player ---- */
const am=$('amb'),ag=am.getContext('2d');let AW=0,AH=0,ps=[],shoot=null,glow;
const mkGlow=c=>{const e=document.createElement('canvas');e.width=e.height=64;const g=e.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,c);r.addColorStop(.35,c);r.addColorStop(1,'transparent');g.globalAlpha=.8;g.fillStyle=r;g.fillRect(0,0,64,64);return e};
const COUNT={light:80,lantern:34,green:80,tram:30,kite:26};
const seed=()=>{const k=now().k;ps=[...Array(Math.round((COUNT[k]||30)*Math.min(2,Math.max(1,AW/500))))].map(()=>({x:Math.random(),y:Math.random(),z:rr(.3,1),o:rr(0,TAU)}))};
const sizeAmb=()=>{const r=$('app').getBoundingClientRect();am.width=AW=Math.round(r.width);am.height=AH=Math.round(r.height)};
function amb(dt,t){const g=ag,s=now(),k=s.k,W=AW,H=AH,e=.4+bass*1.6;g.clearRect(0,0,W,H);g.fillStyle=g.strokeStyle=s.acc;g.lineCap='round';
 const pw=wide()?$('player').offsetWidth:W,cx=pw/2,cy=H*.3;
 rings=rings.filter(r=>r<1);rings.forEach((r,i)=>{rings[i]=r+dt*.75;g.globalAlpha=(1-r)*.32;g.lineWidth=2+10*(1-r);g.beginPath();g.arc(cx,cy,pw*(.3+r*.75),0,TAU);g.stroke()});
 for(const p of ps){let x=p.x*W,y=p.y*H;
  if(k==='light'){g.globalAlpha=(.25+.5*Math.abs(Math.sin(t*p.z*1.4+p.o)))*p.z+kick*.2;const r=p.z*1.7+kick*1.2;g.fillRect(x-r/2,y*.7-r/2,r,r)}
  else if(k==='lantern'){p.y-=dt*.05*p.z*e;p.x+=Math.sin(t*.8+p.o)*dt*.012;if(p.y<-.08){p.y=1.08;p.x=Math.random()}const r=p.z*22*(1+kick*.35);g.globalAlpha=.3+.4*p.z*(.6+.4*Math.sin(t*3+p.o));g.drawImage(glow,x-r,y-r,r*2,r*2)}
  else if(k==='green'){p.y+=dt*(.7+p.z*.9)*(.75+e*.4);p.x-=dt*.05*p.z;if(p.y>1.05){p.y=-.08;p.x=Math.random()*1.1}const l=14+p.z*26;g.globalAlpha=.13+.2*p.z;g.lineWidth=p.z*2.2;g.beginPath();g.moveTo(x,y);g.lineTo(x-l*.16,y+l);g.stroke()}
  else if(k==='tram'){p.x-=dt*(.05+.22*p.z*p.z)*e*1.3;if(p.x<-.15){p.x=1.15;p.y=Math.random()}const r=(8+p.z*36)*(1+kick*.2);g.globalAlpha=.1+.24*p.z*p.z;g.drawImage(glow,x-r*1.5,y-r,r*3,r*2)}
  else if(k==='kite'){p.x+=dt*(.09+.2*p.z)*e;if(p.x>1.25){p.x=-.25;p.y=Math.random()}const l=60+p.z*110,b=Math.sin(t*1.3+p.o)*12;g.globalAlpha=.1+.2*p.z;g.lineWidth=1+p.z*2.5;g.strokeStyle='#fff';g.beginPath();g.moveTo(x-l,y+b);g.bezierCurveTo(x-l*.6,y-12+b,x-l*.3,y+14,x,y);g.stroke();g.strokeStyle=s.acc}
  else{p.y-=dt*.04*e*p.z;if(p.y<-.1){p.y=1.1;p.x=Math.random()}g.globalAlpha=.1+.22*p.z;g.lineWidth=2;g.beginPath();g.arc(x,y,p.z*(9+lv[Math.floor(p.o/TAU*15)]*24),0,TAU);g.stroke()}}
 if(k==='light'){if(!shoot&&Math.random()<dt*.18)shoot={x:rr(.2,1),y:rr(.02,.3),a:0};if(shoot){shoot.a+=dt*1.2;const x=(shoot.x-shoot.a*.5)*W,y=(shoot.y+shoot.a*.16)*H;g.globalAlpha=Math.max(0,1-shoot.a);g.lineWidth=2.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+70,y-26);g.stroke();if(shoot.a>1)shoot=null}}
 g.globalAlpha=1}

/* ---- small parts of the player ---- */
let ptr={x:0,y:0},pc={x:0,y:0},pb=-1;
$('stage').addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=$('stage').getBoundingClientRect();ptr={x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5}});$('stage').addEventListener('pointerleave',()=>ptr={x:0,y:0});
let r1=1,r2=1;function beatFx(){if(r1>=1)r1=0;else if(r2>=1)r2=0}
const lg=[...$('logo').children];
function parts(dt,x){pc.x+=(ptr.x-pc.x)*.1;pc.y+=(ptr.y-pc.y)*.1;const p=cv.children[cur]?.querySelector('.p');if(p)p.style.transform=`perspective(700px) rotateY(${(pc.x*22).toFixed(2)}deg) rotateX(${(-pc.y*22).toFixed(2)}deg) scale(${(.985+bass*.025+kick*.03).toFixed(4)})`;
 r1=Math.min(1,r1+dt*1.5);r2=Math.min(1,r2+dt*1.5);const w=$('pw').style;w.setProperty('--r1',(1+r1*.6).toFixed(3));w.setProperty('--o1',(1-r1).toFixed(3));w.setProperty('--r2',(1+r2*.6).toFixed(3));w.setProperty('--o2',((1-r2)*.7).toFixed(3));
 lg.forEach((e,i)=>e.setAttribute('d',`M${8+i*5} ${10-1.5-lv[i*5+1]*4}V${10+1.5+lv[i*5+1]*4}`));
 const c=Math.round(x*59);if(bars[0])for(const row of bars){for(let i=pb-5;i<=pb+5;i++)if(row[i]&&Math.abs(i-c)>4)row[i].style.transform='';for(let i=-4;i<=4;i++){const b=row[c+i];if(b)b.style.transform=`scaleY(${(1+(lv[(i+4)*1.8|0]*.9+kick*.25)*(1-Math.abs(i)/5)).toFixed(3)})`}}pb=c}

/* ---- full-screen visuals ---- */
const vc=$('vc'),vg=vc.getContext('2d');let VW=0,VH=0,D=1,art=new Image,disc=null,ang=0,sparks=[],hist=[],ht=0,zt=0,idle,drag=null;
const sizeViz=()=>{D=Math.min(1.75,devicePixelRatio||1);VW=innerWidth;VH=innerHeight;vc.width=VW*D;vc.height=VH*D};
function vizSong(s){art=new Image;art.onload=()=>disc=null;art.src=s.img;disc=null;glow=mkGlow(s.acc);if(AW)seed()}
const roundArt=(g,x,y,r,a)=>{if(!art.complete||!art.naturalWidth)return;g.save();g.beginPath();g.arc(x,y,r,0,TAU);g.clip();g.translate(x,y);g.rotate(a);const q=r*1.42;g.drawImage(art,-q,-q,q*2,q*2);g.restore()};
const V={
Bloom(g,W,H,t,dt,s){const m=Math.min(W,H),x=W/2,y=H*.42,R=m*.23*(1+bass*.08+kick*.08),N=72;
 if(kick>.97&&!calm())for(let i=0;i<16;i++)sparks.push({a:rr(0,TAU),r:R,v:rr(.3,1.1)*m,l:1,z:rr(1.5,5)});
 g.save();g.translate(x,y);g.lineCap='round';
 for(let q=2;q>=0;q--){g.rotate(t*(q%2?-.07:.1));g.strokeStyle=q===0?s.acc:q===1?'#fff':s.bg;g.globalAlpha=[1,.35,.8][q];g.lineWidth=m*[.011,.007,.02][q];g.beginPath();for(let i=0;i<N;i++){const k=i<N/2?i:N-1-i,v=lv[Math.min(15,Math.floor(k/(N/2)*16))]*(.75+.25*Math.sin(i*1.7+t*3)),a=i/N*TAU+q*.04,l=R*(1.08+q*.06)+m*(.015+v*(.2+q*.05));g.moveTo(Math.cos(a)*R*1.08,Math.sin(a)*R*1.08);g.lineTo(Math.cos(a)*l,Math.sin(a)*l)}g.stroke()}
 g.fillStyle='#fff';sparks=sparks.filter(p=>p.l>0);for(const p of sparks){p.r+=p.v*dt;p.v*=1-dt*1.6;p.l-=dt*.8;g.globalAlpha=Math.max(0,p.l);g.beginPath();g.arc(Math.cos(p.a)*p.r,Math.sin(p.a)*p.r,p.z,0,TAU);g.fill()}
 g.globalAlpha=1;g.fillStyle=s.acc;for(let i=0;i<8;i++){const a=t*.35+i/8*TAU,r=m*(.46+lv[i*2]*.1);g.beginPath();g.arc(Math.cos(a)*r,Math.sin(a)*r,3+lv[i*2]*9,0,TAU);g.fill()}g.restore();roundArt(g,x,y,R,0)},
Record(g,W,H,t,dt,s){const R=Math.min(W*.43,H*.3),x=W/2,y=H*.4;if(!au.paused&&!drag)ang+=dt*3.49*S.rate;
 if(!disc||disc.R!==R){disc=document.createElement('canvas');disc.R=R;disc.width=disc.height=R*2*D;const q=disc.getContext('2d');q.scale(D,D);q.translate(R,R);q.fillStyle='#15131a';q.beginPath();q.arc(0,0,R,0,TAU);q.fill();for(let r=R*.4;r<R*.97;r+=2.4){q.strokeStyle=`rgba(255,255,255,${.03+.07*Math.abs(Math.sin(r*.21))})`;q.lineWidth=1;q.beginPath();q.arc(0,0,r,0,TAU);q.stroke()}roundArt(q,0,0,R*.37,0);q.fillStyle=s.deep;q.beginPath();q.arc(0,0,R*.035,0,TAU);q.fill();q.fillStyle=s.acc;q.beginPath();q.arc(0,-R*.68,R*.018,0,TAU);q.fill()}
 for(let i=3;i>0;i--){g.globalAlpha=.13;g.fillStyle=s.acc;g.beginPath();g.arc(x,y,R*(1.02+i*.05+bass*.06*i+kick*.03*i),0,TAU);g.fill()}g.globalAlpha=1;
 g.save();g.translate(x,y);g.rotate(ang);g.drawImage(disc,-R,-R,R*2,R*2);g.restore();
 g.fillStyle='#fff';for(const o of[-.75,2.39]){g.globalAlpha=.1;g.beginPath();g.moveTo(x,y);g.arc(x,y,R*.98,o-.17,o+.17);g.fill()}g.globalAlpha=1;
 const pr=(au.currentTime/(au.duration||s.d))||0,px=x+R*.92,py=y-R*1.02,d=R*(.93-.48*pr),tx=x+d*Math.cos(.62),ty=y+d*Math.sin(.62),lift=au.paused||drag?R*.05:0;g.lineCap='round';g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=R*.04;g.beginPath();g.moveTo(px+5,py+8);g.lineTo(tx+5+lift,ty+8);g.stroke();g.strokeStyle='#eceaf0';g.lineWidth=R*.032;g.beginPath();g.moveTo(px,py);g.lineTo(tx+lift,ty-lift);g.stroke();g.strokeStyle=s.acc;g.lineWidth=R*.075;g.beginPath();g.moveTo(tx+lift+(px-tx)*.09,ty-lift+(py-ty)*.09);g.lineTo(tx+lift,ty-lift);g.stroke();g.fillStyle='#eceaf0';g.beginPath();g.arc(px,py,R*.085,0,TAU);g.fill();g.fillStyle=s.deep;g.beginPath();g.arc(px,py,R*.04,0,TAU);g.fill()},
Tunnel(g,W,H,t,dt,s){const M=Math.hypot(W,H)*.62;zt+=dt*(calm()?.04:.12+bass*.55);const n=22;g.lineJoin='round';
 for(let i=0;i<n;i++){const id=Math.floor(zt*n)-i,z=1-(i+1-(zt*n%1))/n,q=z*z*z,r=12+q*M,cx=W/2+Math.sin(t*.7+z*2.4)*W*.13*(1-z),cy=H*.43+Math.cos(t*.55+z*2.4)*H*.08*(1-z),v=lv[(id%16+16)%16],sides=6;g.globalAlpha=Math.min(1,z*1.5)*(.3+v*.7);g.strokeStyle=id%3?(id%3===1?s.acc:s.bg):'#fff';g.lineWidth=1+q*(10+v*46);g.beginPath();for(let k=0;k<=sides;k++){const a=k/sides*TAU+t*.12+z*1.6+(id%2?.52:0),l=r*(1+v*.12);g[k?'lineTo':'moveTo'](cx+Math.cos(a)*l,cy+Math.sin(a)*l)}g.closePath();g.stroke()}g.globalAlpha=1;roundArt(g,W/2+Math.sin(t*.7)*W*.13,H*.43+Math.cos(t*.55)*H*.08,16+bass*16+kick*8,0)},
Ridges(g,W,H,t,dt,s){ht+=dt;if(ht>.07){ht=0;hist.unshift(Float32Array.from(lv));hist.length=Math.min(hist.length,17)}
 const sy=H*.34,sr=Math.min(W,H)*(.24+bass*.03+kick*.025);g.fillStyle=s.acc;for(let i=3;i>=0;i--){g.globalAlpha=i?.13:1;g.beginPath();g.arc(W/2,sy,sr*(1+i*.18*(1+kick*.5)),0,TAU);g.fill()}
 for(let r=16;r>=0;r--){const h=hist[r]||lv,z=1-r/17,y=H*(.44+z*z*.5),amp=H*(.05+z*.17),sp=W*(1.02+z*.5);g.globalAlpha=1;g.beginPath();g.moveTo(W/2-sp/2,H);g.lineTo(W/2-sp/2,y);let py=y,pxx=W/2-sp/2;for(let i=0;i<=30;i++){const k=Math.abs(i-15),v=h[Math.min(15,k)]*(1-k/19),x=W/2-sp/2+sp*(i+.5)/31,yy=y-v*amp*(i%2?.72:1);g.quadraticCurveTo(pxx,py,(pxx+x)/2,(py+yy)/2);pxx=x;py=yy}g.lineTo(W/2+sp/2,y);g.lineTo(W/2+sp/2,H);g.closePath();g.fillStyle=s.deep;g.fill();g.globalAlpha=.25+z*.55;g.fillStyle=s.bg;g.fill();g.globalAlpha=.25+z*.75;g.strokeStyle=r%4?'#fff':s.acc;g.lineWidth=1+z*2.4;g.stroke()}g.globalAlpha=1}
};
function viz(dt,t){const g=vg,s=now();g.setTransform(D,0,0,D,0,0);const b=g.createLinearGradient(0,0,0,VH);b.addColorStop(0,s.bg);b.addColorStop(1,s.deep);g.fillStyle=b;g.fillRect(0,0,VW,VH);V[S.viz](g,VW,VH,t,dt,s);g.globalAlpha=1;const f=g.createLinearGradient(0,VH*.56,0,VH);f.addColorStop(0,'transparent');f.addColorStop(1,'rgba(0,0,0,.78)');if(!$('viz').classList.contains('idle')){g.fillStyle=f;g.fillRect(0,VH*.56,VW,VH*.44)}}
if(!V[S.viz])S.viz='Bloom';
const wake=()=>{$('viz').classList.remove('idle');clearTimeout(idle);idle=setTimeout(()=>{if(!$('viz').contains(document.activeElement)||!document.activeElement.matches(':focus-visible'))$('viz').classList.add('idle')},3800)};
let vback;function openViz(){vback=document.activeElement;sizeViz();$('viz').classList.add('open');$('vx').focus({preventScroll:true});wake();if(au.paused)play()}
function closeViz(){$('viz').classList.remove('open');clearTimeout(idle);if(document.fullscreenElement)document.exitFullscreen();vback?.focus?.({preventScroll:true})}
$('openv').onclick=openViz;$('vx').onclick=closeViz;$('viz').addEventListener('click',e=>{if(e.target!==vc)wake()});$('viz').addEventListener('focusin',wake);
$('vf').hidden=!document.fullscreenEnabled;$('vf').onclick=()=>{document.fullscreenElement?document.exitFullscreen():$('viz').requestFullscreen().catch(()=>say("Full screen isn't available here"))};
const hint=()=>S.viz==='Record'&&say('Drag the record to spin it');
pills('vs',Object.keys(V).map(x=>[x,x]),()=>S.viz,x=>{S.viz=x;save();hint()});
const pa=e=>Math.atan2(e.clientY-VH*.4,e.clientX-VW/2);
vc.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,a:pa(e),m:0,spin:S.viz==='Record'&&Math.hypot(e.clientX-VW/2,e.clientY-VH*.4)<Math.min(VW*.43,VH*.3),t:au.currentTime};vc.setPointerCapture(e.pointerId)});
vc.addEventListener('pointermove',e=>{if(!drag)return;drag.m=Math.max(drag.m,Math.hypot(e.clientX-drag.x,e.clientY-drag.y));if(drag.spin){let d=pa(e)-drag.a;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;drag.a+=d;ang+=d;drag.t=Math.max(0,Math.min((au.duration||1)-.3,drag.t+d/TAU*4));au.currentTime=drag.t;wake()}});
const vup=e=>{if(!drag)return;const d=drag;drag=null;if(d.m<8)$('viz').classList.contains('idle')?wake():$('viz').classList.add('idle');else if(!d.spin&&Math.abs(e.clientX-d.x)>60){const n=Object.keys(V),i=(n.indexOf(S.viz)+(e.clientX<d.x?1:3))%4;$('vs').children[i].click();wake()}};vc.addEventListener('pointerup',vup);vc.addEventListener('pointercancel',()=>drag=null);

function frame(ms){requestAnimationFrame(frame);const t=ms/1000,open=$('viz').classList.contains('open');if(au.paused&&!open&&kick<.02&&skip++%2)return;const dt=Math.min(.05,t-lt);lt=t;hear(dt,t);if(calm())kick=0;const x=paint();
 if(open){viz(dt,t);return}if(calm())return;amb(dt,t);parts(dt,x||0)}
function startViz(){sizeAmb();seed();addEventListener('resize',()=>{sizeAmb();sizeViz()});sizeViz();requestAnimationFrame(frame)}
