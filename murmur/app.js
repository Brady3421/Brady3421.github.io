// Player: songs, queue, library, playlists and the sound sheet.
const $=i=>document.getElementById(i),au=$('au');
const P={more:'<circle class="f" cx="5" cy="12" r="1.300"/><circle class="f" cx="12" cy="12" r="1.300"/><circle class="f" cx="19" cy="12" r="1.300"/>',heart:'<path d="M12 20.500C5 15.500 2.500 12 2.500 8.500A5 5 0 0 1 12 6.200a5 5 0 0 1 9.500 2.300c0 3.500-2.500 7-9.500 12Z"/>',
shuffle:'<path d="M3 7h3.500c5 0 6 10 11 10H21M3 17h3.500c1.800 0 3-1.300 4-3M13.500 10c1-1.700 2.200-3 4-3H21M18.500 4 21 7l-2.500 3M18.500 14l2.500 3-2.500 3"/>',prev:'<path class="f" d="M19 6v12L9 12Z"/><path d="M5.500 6v12"/>',next:'<path class="f" d="M5 6v12l10-6Z"/><path d="M18.500 6v12"/>',repeat:'<path d="M4 11V9.500A3.500 3.500 0 0 1 7.500 6H19M16.500 3 19.500 6l-3 3M20 13v1.500a3.500 3.500 0 0 1-3.500 3.500H5M7.500 21l-3-3 3-3"/>',
visual:'<circle cx="12" cy="12" r="3.500"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2 2M16.700 16.700l2 2M18.700 5.300l-2 2M7.300 16.700l-2 2"/>',jam:'<rect x="3.500" y="3.500" width="7" height="7" rx="2"/><rect class="f" x="13.500" y="3.500" width="7" height="7" rx="2"/><rect class="f" x="3.500" y="13.500" width="7" height="7" rx="2"/><rect x="13.500" y="13.500" width="7" height="7" rx="2"/>',sound:'<path d="M6 3v7M6 16v5M12 3v3M12 12v9M18 3v10M18 19v2"/><circle cx="6" cy="13" r="2.500"/><circle cx="12" cy="9" r="2.500"/><circle cx="18" cy="16" r="2.500"/>',queue:'<path d="M4 6h16M4 12h16M4 18h9"/>',down:'<path d="m5 9 7 7 7-7"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
play:'<path class="f" d="M7.500 5v14L19 12Z"/>',pause:'<path class="f" d="M7 5.500h2.500v13H7ZM14.500 5.500H17v13h-2.500Z"/>',grip:'<path d="M5 9h14M5 15h14"/>',plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',pen:'<path d="m4 20 1-4L16 5l3 3L8 19Z"/>',list:'<path d="M4 6h12M4 11h12M4 16h7M18 13v7M14.500 16.500h7"/>',
rain:'<path d="M7 4 5 9M13 4l-2 5M19 4l-2 5M8 13l-2 6M14 13l-2 6M20 13l-2 6"/>',waves:'<path d="M2 9q2.500-3 5 0t5 0 5 0 5 0M2 16q2.500-3 5 0t5 0 5 0 5 0"/>',fire:'<path d="M12 21c-4 0-6.500-2.500-6.500-6 0-4 4-5.500 4.500-12 4 2 8.500 7 8.500 12 0 3.500-2.500 6-6.500 6Z"/>',wind:'<path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3M3 19h6"/>'};
const I=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',I(e.dataset.i)));$('rep').insertAdjacentHTML('afterbegin',I('repeat'));
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fmt=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
let mt;const say=s=>{$('msg').textContent=s;$('msg').classList.add('up');clearTimeout(mt);mt=setTimeout(()=>$('msg').classList.remove('up'),1900)};
// bpm, root note and mode let Jam match the song.
const base=[['lighthouse-hours','Lighthouse Hours','Ada Fenn','light','#1a409f','#0a1c50','#ffdf8f',66,2,1],['paper-lanterns','Paper Lanterns','Mio & Wren','lantern','#a3233f','#4b0c26','#ffc96b',92,0,0],['greenhouse-rain','Greenhouse Rain','Tiled Floor','green','#1d6a4a','#0a3325','#d9f09a',80,0,0],['night-tram','Night Tram','Last Stop Club','tram','#63356c','#24123a','#ffc879',116,9,1],['kite-weather','Kite Weather','The Lawnchairs','kite','#0b7393','#083a50','#ffdb70',104,2,0]]
 .map(([id,t,a,k,bg,deep,acc,bpm,root,minor])=>({id,t,a,k,bg,deep,acc,bpm,root,minor,art:ART[k],img:svg(ART[k]),src:id+'.mp3',d:PK[id].d,p:PK[id].p}));
let st={};try{st=JSON.parse(localStorage.murmur||'{}')}catch{}
const S={favs:['paper-lanterns'],rep:1,lists:[],plays:{},eq:'Flat',rate:1,tape:true,viz:'Bloom',keys:{},...st};
if(!S.motion)S.motion=matchMedia('(prefers-reduced-motion:reduce)').matches?'Calm':'Full';
let lib=[...base],favs=new Set(S.favs),queue=[],cur=0,from=S.from||'Library',tab='q',view='all',scrub=false,pend=0,counted=false,A=null,B=null,sleep=null;
const calm=()=>S.motion==='Calm',now=()=>queue[cur],byId=id=>lib.find(s=>s.id===id);
const save=()=>{S.favs=[...favs];S.queue=queue.map(s=>s.id);S.cur=now()?.id;S.ci=cur;S.pos=au.currentTime||pend||0;S.from=from;S.order=lib.map(s=>s.id);try{localStorage.murmur=JSON.stringify(S)}catch{}};

/* ---- covers ---- */
const cv=$('covers');
const tilt=()=>{const m=cv.scrollLeft+cv.clientWidth/2;for(const d of cv.children){const k=Math.max(-1.6,Math.min(1.6,(d.offsetLeft-cv.offsetLeft+d.offsetWidth/2-m)/d.offsetWidth));d.firstChild.style.transform=`perspective(900px) translateX(${-k*16}%) rotateY(${-k*42}deg) rotateZ(${k*3}deg) scale(${1-Math.abs(k)*.16})`;d.style.zIndex=10-Math.round(Math.abs(k)*4)}};
const center=smooth=>{const d=cv.children[cur];if(d)cv.scrollTo({left:d.offsetLeft-cv.offsetLeft-(cv.clientWidth-d.offsetWidth)/2,behavior:smooth&&!calm()?'smooth':'instant'})};
const live=()=>{cv.querySelectorAll('.live').forEach(e=>e.remove());cv.querySelectorAll('.p').forEach(e=>e.style.transform='');const p=cv.children[cur]?.querySelector('.p');if(p&&!calm()){const e=document.createElement('div');e.className='live';e.innerHTML=inline(now().k,now().art);p.append(e)}};
const covers=()=>{cv.innerHTML=queue.map(s=>`<div><div class="c"><div class="p"><img alt="Cover of ${esc(s.t)}" src="${s.img}" draggable="false"></div></div></div>`).join('');center();tilt();live()};
let sc;cv.addEventListener('scroll',()=>{tilt();clearTimeout(sc);sc=setTimeout(()=>{const m=cv.scrollLeft+cv.clientWidth/2;let b=0,bd=1e9;[...cv.children].forEach((d,i)=>{const x=Math.abs(d.offsetLeft-cv.offsetLeft+d.offsetWidth/2-m);if(x<bd){bd=x;b=i}});if(b!==cur)go(b,!au.paused)},130)},{passive:true});
cv.addEventListener('keydown',e=>{const n={ArrowRight:1,ArrowLeft:-1}[e.key];if(n){e.preventDefault();e.stopPropagation();step(n)}else if(e.key==='Enter')openViz()});
let tp;cv.addEventListener('click',e=>{const i=[...cv.children].indexOf(e.target.closest('#covers>div'));if(i<0)return;if(i!==cur)return go(i,!au.paused);
 if(tp){clearTimeout(tp);tp=0;setFav(now(),true);const b=$('big');b.style.color=now().acc;b.animate([{opacity:0,transform:'scale(.2) rotate(-30deg)'},{opacity:1,transform:'scale(1.3) rotate(6deg)',offset:.35},{opacity:1,transform:'scale(1.1)',offset:.7},{opacity:0,transform:'scale(1.5) translateY(-40px)'}],{duration:850,easing:'ease-out'})}else tp=setTimeout(()=>{tp=0;openViz()},270)});

/* ---- showing a song ---- */
const grad=s=>`linear-gradient(${s.bg} 30%,${s.deep})`;let wa;
function wash(s){const w=$('wash'),b=$('back');if(wa){wa.onfinish=null;wa.cancel();b.style.background=w.style.background;wa=null}
 if(calm()||!b.style.background){b.style.background=grad(s);return}
 w.style.background=grad(s);w.style.visibility='visible';wa=w.animate([{clipPath:'circle(0% at 50% 34%)'},{clipPath:'circle(125% at 50% 34%)'}],{duration:750,easing:'cubic-bezier(.4,0,.2,1)'});wa.onfinish=()=>{b.style.background=w.style.background;w.style.visibility='hidden';wa=null}}
function lockArt(s){if(!('mediaSession'in navigator&&window.MediaMetadata))return;const put=art=>{if(now()===s)navigator.mediaSession.metadata=new MediaMetadata({title:s.t,artist:s.a,album:'Murmur',artwork:art?[{src:art,sizes:'512x512',type:'image/png'}]:[]})};
 put(s.png);if(!s.png){const m=new Image;m.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=512;c.getContext('2d').drawImage(m,0,0,512,512);put(s.png=c.toDataURL('image/png'))}catch{}};m.src=s.img}}
let bars=[];
function show(){const s=now(),r=document.documentElement.style;r.setProperty('--bg',s.bg);r.setProperty('--deep',s.deep);r.setProperty('--acc',s.acc);wash(s);
 const h=$('t');h.classList.remove('long');h.setAttribute('aria-label',s.t);h.innerHTML=[...s.t].map((c,i)=>`<span aria-hidden="true" style="animation-delay:${Math.min(i,24)*22}ms">${esc(c)}</span>`).join('');const over=h.offsetWidth-h.parentNode.clientWidth;if(over>0){h.style.setProperty('--sl',-over-8+'px');h.classList.add('long')}
 const a=$('a');a.replaceWith(a.cloneNode());$('a').textContent=s.a;$('mt').textContent=$('vn').textContent=s.t;$('ma').textContent=$('va').textContent=s.a;$('mi').src=s.img;$('from').textContent='From '+from;
 $('w1').innerHTML=$('w2').innerHTML=s.p.map((v,i)=>`<i style="height:${v}%;animation-delay:${i*7}ms"></i>`).join('');bars=[$('w1').children,$('w2').children];
 heart();list();lockArt(s);jamKey();vizSong(s)}
const rateOn=()=>{au.defaultPlaybackRate=au.playbackRate=S.rate;au.preservesPitch=au.webkitPreservesPitch=!S.tape};
function go(i,p,at=0){if(!queue.length)return;cur=(i+queue.length)%queue.length;const s=now();A=B=null;counted=false;pend=at;au.src=s.blob||s.src;rateOn();abUI();show();live();center(true);paint();save();getBands(s);if(p)play();else icons()}
const step=n=>{if(n<0&&au.currentTime>3){au.currentTime=0;paint();return}go(cur+n,!au.paused)};
const play=()=>{if(S.eq!=='Flat')graph();return au.play().catch(e=>{if(e.name!=='AbortError')say(e.name==='NotAllowedError'?'Tap play to start':"That song can't be played here")})};
const toggle=()=>au.paused?play():au.pause();
const icons=()=>{const p=!au.paused;document.body.classList.toggle('playing',p);for(const b of[$('play'),$('mp'),$('jp'),$('v2')]){b.innerHTML=I(p?'pause':'play');b.setAttribute('aria-label',p?'Pause':'Play')}};
const heart=()=>$('fav').setAttribute('aria-pressed',favs.has(now().id));
function setFav(s,on){const was=favs.has(s.id);on?favs.add(s.id):favs.delete(s.id);heart();list();save();if(was!==on)say(on?'Added to favorites':'Removed from favorites');
 if(on&&s===now()&&!calm())for(let i=0;i<14;i++){const e=document.createElement('i'),g=i/14*6.283,d=34+Math.random()*30;e.style.background=i%2?s.acc:'#fff';$('fav').append(e);e.animate([{transform:'scale(1)'},{transform:`translate(${Math.cos(g)*d}px,${Math.sin(g)*d}px) scale(0)`}],{duration:500+Math.random()*350,easing:'cubic-bezier(.1,.8,.3,1)'}).onfinish=()=>e.remove()}}
let txt='';
const paint=()=>{const s=now();if(!s)return;const d=au.duration||s.d,t=pend||au.currentTime,x=scrub?$('seek').value/1000:Math.min(1,t/d||0);$('w2').style.clipPath=`inset(-20% ${100-x*100}% -20% 0)`;$('mbar').style.transform=`scaleX(${x})`;if(!scrub)$('seek').value=x*1000;
 const k=fmt(x*d)+'|'+fmt(d);if(k!==txt){txt=k;$('now').textContent=fmt(x*d);$('dur').textContent=fmt(d);$('seek').setAttribute('aria-valuetext',fmt(x*d)+' of '+fmt(d));infoUI()}return x};

/* ---- queue and library list ---- */
const views=()=>[['all','All'],['fav','Favorites'],['top','Most played'],...S.lists.map(l=>[l.id,l.n])];
const songsOf=v=>v==='all'?lib:v==='fav'?lib.filter(s=>favs.has(s.id)):v==='top'?lib.filter(s=>S.plays[s.id]).sort((a,b)=>S.plays[b.id]-S.plays[a.id]):(S.lists.find(l=>l.id===v)?.ids||[]).map(byId).filter(Boolean);
const shown=()=>{const f=$('find').value.trim().toLowerCase();return tab==='q'?queue:songsOf(view).filter(s=>!f||(s.t+' '+s.a).toLowerCase().includes(f))};
function list(anim){const a=shown(),q=tab==='q',pl=S.lists.find(l=>l.id===view);$('tq').setAttribute('aria-pressed',q);$('tl').setAttribute('aria-pressed',!q);const sp=tab==='s';$('ts').setAttribute('aria-pressed',sp);$('tl').setAttribute('aria-pressed',tab==='l');$('lib').hidden=tab!=='l';$('list').hidden=sp;$('spot').hidden=!sp;$('qt').textContent=q?'Up next':sp?'Spotify':'Library';if(sp)return;
 if(!q){$('chips').innerHTML=views().map(([v,n])=>`<button class="pill" data-v="${esc(v)}" aria-pressed="${v===view}">${esc(n)}</button>`).join('')+`<button class="pill" data-v="+">${I('plus')}Playlist</button>`;
  $('plbar').innerHTML=(a.length?`<button class="pill" id="pa">${I('play')}Play</button>`:'')+(pl?'<button class="pill" id="pr">Rename</button><button class="pill" id="pd">Delete</button>':view==='all'?`<label class="pill add">${I('plus')}Add your songs<input id="files" type="file" accept="audio/*,.mp3,.m4a,.wav,.aac,.flac" multiple></label>`:'')}
 const L=$('list'),top=L.scrollTop;L.classList.toggle('in',!!anim);L.innerHTML=a.map((s,i)=>{const c=q?i===cur:s===now();return `<li data-n="${i}"${c?' class="cur"':''}${anim?` style="animation-delay:${Math.min(i,12)*38}ms"`:''}><button class="go"${c?' aria-current="true"':''}><span class="im"><img alt="" src="${s.img}">${c?'<span class="eq"><b></b><b></b><b></b></span>':''}</span><span class="tx"><h3>${esc(s.t)}</h3><small>${esc(s.a)} · ${fmt(s.d)}${!q&&view==='top'?` · ${S.plays[s.id]} play${S.plays[s.id]>1?'s':''}`:''}</small></span></button><button class="more" aria-label="Options for ${esc(s.t)}">${I('more')}</button>${q?`<button class="grip" aria-label="Move ${esc(s.t)}, use arrow keys">${I('grip')}</button>`:''}</li>`}).join('')||`<li class="none">${$('find').value?'Nothing matches that search.':view==='fav'?'No favorites yet. Tap the heart on a song and it lands here.':view==='top'?'Play a few songs and your most played show up here.':'This playlist is empty. Open the three dots beside any song to add it.'}</li>`;L.scrollTop=anim?0:top}
const playFrom=(a,i,name)=>{queue=[...a];from=name;cur=i;covers();go(i,true)};
const vname=()=>view==='all'?'Library':views().find(v=>v[0]===view)?.[1]||'Library';
$('tq').onclick=()=>{tab='q';list(1)};$('tl').onclick=()=>{tab='l';list(1)};$('ts').onclick=()=>{tab='s';list(1)};$('find').oninput=()=>list();
$('lib').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const pl=S.lists.find(l=>l.id===view);
 if(b.dataset.v==='+')newList();else if(b.dataset.v){view=b.dataset.v;list(1);$('chips').querySelector('[aria-pressed=true]')?.scrollIntoView({inline:'center',block:'nearest'})}
 else if(b.id==='pa')playFrom(shown(),0,vname());else if(b.id==='pr'){const n=await ask('Rename playlist',pl.n);if(n){pl.n=n;save();list()}}
 else if(b.id==='pd'){if(b.dataset.sure){S.lists=S.lists.filter(l=>l!==pl);view='all';save();list(1);say('Playlist deleted')}else{b.dataset.sure=1;b.textContent='Tap again to delete'}}});
async function newList(s){const n=await ask('Name your playlist','');if(!n)return;S.lists.push({id:'p'+Date.now(),n,ids:s?[s.id]:[]});if(!s){view=S.lists.at(-1).id;tab='l'}save();list(1);say(s?`Added to ${n}`:`Made ${n}`)}
const ask=(t,v)=>new Promise(r=>{const d=$('dlg');$('dt').textContent=t;$('di').value=v;d.returnValue='no';d.onclose=()=>r(d.returnValue==='ok'?$('di').value.trim():'');d.showModal();$('di').select()});
$('di').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('dlg').close('ok')}});
const move=(f,t)=>{if(t<0||t>=queue.length||t===f)return false;queue.splice(t,0,queue.splice(f,1)[0]);if(cur===f)cur=t;else if(f<cur&&t>=cur)cur--;else if(f>cur&&t<=cur)cur++;return true};
const at=e=>{const l=e.closest('#list li');return l&&l.dataset.n?[...$('list').children].indexOf(l):-1};
$('list').addEventListener('click',e=>{const i=at(e.target);if(i<0)return;const s=shown()[i];if(e.target.closest('.more'))songMenu(s,i);else if(e.target.closest('.go')){if(tab==='q')i===cur?toggle():go(i,true);else if(s===now()&&from===vname())toggle();else playFrom(shown(),i,vname())}});
let dg;$('list').addEventListener('pointerdown',e=>{const g=e.target.closest('.grip');if(!g)return;dg=g.closest('li');dg.classList.add('drag');$('list').classList.remove('in');$('list').setPointerCapture(e.pointerId)});
$('list').addEventListener('pointermove',e=>{if(!dg)return;const o=document.elementFromPoint(dg.getBoundingClientRect().left+40,e.clientY)?.closest('#list li');if(!o||o===dg)return;const f=at(dg),t=at(o),h=dg.offsetHeight;if(move(f,t)){t>f?o.after(dg):o.before(dg);if(!calm())o.animate([{transform:`translateY(${t>f?h:-h}px)`},{transform:'none'}],{duration:220,easing:'ease-out'})}});
const drop=()=>{if(!dg)return;dg=null;list();covers();save()};$('list').addEventListener('pointerup',drop);$('list').addEventListener('pointercancel',drop);
$('list').addEventListener('keydown',e=>{if(!e.target.closest('.grip'))return;const n={ArrowUp:-1,ArrowDown:1}[e.key];if(!n)return;e.preventDefault();e.stopPropagation();const f=at(e.target);if(move(f,f+n)){list();covers();save();$('list').children[f+n].querySelector('.grip').focus()}});

/* ---- song menu ---- */
let acts=[];const menu=(t,a)=>{$('mh').textContent=t;acts=a;$('mb').innerHTML=a.map((x,i)=>`<button data-n="${i}">${I(x[0])}${esc(x[1])}</button>`).join('');sheet('menu',true)};
$('mb').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const f=acts[b.dataset.n][2];sheet('menu',false);f()});
function songMenu(s,i=-1){const pl=tab==='l'&&S.lists.find(l=>l.id===view),fv=favs.has(s.id),inQ=tab==='q'&&i>=0;
 menu(s.t,[['next','Play next',()=>{queue.splice(cur+1,0,s);covers();list();save();say('Plays next')}],['queue','Add to end of queue',()=>{queue.push(s);covers();list();save();say('Added to the queue')}],['heart',fv?'Remove from favorites':'Add to favorites',()=>setFav(s,!fv)],
 ['list','Add to a playlist',()=>setTimeout(()=>menu('Add to playlist',[...S.lists.map(l=>['list',l.n,()=>{if(!l.ids.includes(s.id))l.ids.push(s.id);save();list();say('Added to '+l.n)}]),['plus','New playlist',()=>newList(s)]]),60)],
 ...(inQ&&i!==cur?[['x','Remove from queue',()=>{queue.splice(i,1);if(i<cur)cur--;covers();list();save()}]]:[]),...(pl?[['x','Remove from '+pl.n,()=>{pl.ids=pl.ids.filter(x=>x!==s.id);save();list()}]]:[]),
 ...(s.mine?[['pen','Rename',async()=>{const n=await ask('Song name',s.t);if(!n)return;s.t=n;keep(s);if(s===now())show();else list();covers()}],['x','Delete from Murmur',()=>menu(`Delete ${s.t}?`,[['x','Yes, delete it',()=>gone(s)],['down','Keep it',()=>{}]])]]:[])])}
function gone(s){const c=now(),pl=!au.paused;lib=lib.filter(x=>x!==s);queue=queue.filter(x=>x!==s);favs.delete(s.id);delete S.plays[s.id];S.lists.forEach(l=>l.ids=l.ids.filter(x=>x!==s.id));db('readwrite',o=>o.delete(s.id));if(!queue.length)queue=[...lib];if(c===s){cur=Math.min(cur,queue.length-1);covers();go(cur,pl)}else{cur=queue.indexOf(c);covers();list()}save();say('Deleted '+s.t)}
$('cm').onclick=()=>songMenu(now());

/* ---- sheets ---- */
const wide=()=>innerWidth>=820;let back=null;
function sheet(id,o){const e=$(id);if(o)back=document.activeElement;e.classList.toggle('open',o);e.style.transform='';const any=['snd','jam','menu'].some(x=>$(x).classList.contains('open'));$('scrim').classList.toggle('open',any);if(id==='menu')e.style.zIndex=25;if(o){if(id==='q')list(1);if(id==='snd')sndUI();e.querySelector('.x').focus({preventScroll:true})}else back?.focus?.({preventScroll:true})}
const closeAll=()=>['menu','snd','jam'].forEach(x=>$(x).classList.contains('open')&&sheet(x,false));
$('scrim').onclick=closeAll;$('openq').onclick=()=>sheet('q',true);$('opens').onclick=()=>sheet('snd',true);$('openj').onclick=()=>{ctx();sheet('jam',true)};$('mo').onclick=()=>sheet('q',false);
document.querySelectorAll('.sheet').forEach(e=>{e.querySelector('.x').onclick=()=>sheet(e.id,false);const h=e.querySelector('.sh');let y=null;h.addEventListener('pointerdown',v=>{if(v.target.closest('button')||e.id==='q'&&wide())return;y=v.clientY;h.setPointerCapture(v.pointerId);e.style.transition='none'});h.addEventListener('pointermove',v=>{if(y!==null)e.style.transform=`translateY(${Math.max(0,v.clientY-y)}px)`});const up=v=>{if(y===null)return;const d=v.clientY-y;y=null;e.style.transition='';if(d>90)sheet(e.id,false);else e.style.transform=''};h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up)});

/* ---- controls ---- */
$('play').onclick=$('mp').onclick=$('jp').onclick=$('v2').onclick=toggle;$('next').onclick=$('v3').onclick=()=>step(1);$('prev').onclick=$('v1').onclick=()=>step(-1);
$('fav').onclick=()=>setFav(now(),!favs.has(now().id));
$('shuf').onclick=()=>{const c=now(),r=queue.filter((s,i)=>i!==cur);for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}queue=[c,...r];cur=0;covers();list(1);save();$('shuf').firstChild.animate([{transform:'none'},{transform:'rotateX(360deg)'}],{duration:calm()?0:500});say(r.length?'Shuffled. Next: '+r[0].t:'Add more songs to shuffle')};
const repUI=()=>{$('rep').classList.toggle('on',S.rep>0);$('rep').querySelector('b').hidden=S.rep!==2;$('rep').setAttribute('aria-label','Repeat: '+['off','all','one'][S.rep])};
$('rep').onclick=()=>{S.rep=(S.rep+1)%3;repUI();save();$('rep').firstElementChild.animate([{transform:'none'},{transform:'rotate(180deg)'}],{duration:calm()?0:400,easing:'ease-out'});say(['Repeat off','Repeat all','Repeat this song'][S.rep])};
const seekTo=t=>{if(au.readyState)au.currentTime=t;else pend=t};
$('seek').addEventListener('input',()=>{scrub=true;paint()});$('seek').addEventListener('change',()=>{seekTo($('seek').value/1000*(au.duration||now().d));scrub=false;paint()});
addEventListener('keydown',e=>{if(e.target.matches('input,textarea')||$('dlg').open||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='Escape'){if($('viz').classList.contains('open'))closeViz();else if($('scrim').classList.contains('open'))closeAll();else sheet('q',false);return}
 if($('jam').classList.contains('open')&&jamKeydown(e))return;const k={' ':()=>!e.target.closest('button')&&(toggle(),1),ArrowRight:()=>(seekTo(Math.min((au.duration||1)-.2,au.currentTime+10)),1),ArrowLeft:()=>(seekTo(Math.max(0,au.currentTime-10)),1),n:()=>(step(1),1),p:()=>(step(-1),1),f:()=>(setFav(now(),!favs.has(now().id)),1),v:()=>($('viz').classList.contains('open')?closeViz():openViz(),1)}[e.key];if(k&&k())e.preventDefault()});
au.addEventListener('play',()=>{rateOn();icons()});au.addEventListener('pause',()=>{icons();paint();save()});
au.addEventListener('loadedmetadata',()=>{if(pend){au.currentTime=pend;pend=0}rateOn();paint()});
let last=0;au.addEventListener('timeupdate',()=>{const t=au.currentTime;if(B!==null&&t>=B){au.currentTime=A||0;return}if(!counted&&t>20){counted=true;const id=now().id;S.plays[id]=(S.plays[id]||0)+1}if(Math.abs(t-last)>5){last=t;save()}});
au.addEventListener('ended',()=>{if(sleep==='end'){sleep=null;seekTo(0);icons();sndUI();infoUI();return}if(B!==null){au.currentTime=A||0;play()}else if(S.rep===2){au.currentTime=0;counted=false;play()}else if(cur<queue.length-1||S.rep===1)go(cur+1,true);else{au.currentTime=0;icons();paint()}});
if('mediaSession'in navigator)for(const[k,f]of[['play',play],['pause',()=>au.pause()],['nexttrack',()=>step(1)],['previoustrack',()=>step(-1)],['seekto',d=>{au.currentTime=d.seekTime}]])try{navigator.mediaSession.setActionHandler(k,f)}catch{}

/* ---- sound: speed, tone, mix-ins, sleep, section ---- */
let ac,G3;
function ctx(){if(!ac){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}ac=new(window.AudioContext||window.webkitAudioContext)()}if(ac.state!=='running')ac.resume();return ac}
const EQ={Flat:[0,0,0],'Bass boost':[8,-1,1],Warm:[4,1,-5],Voices:[-4,5,2],Bright:[-2,0,7],'Late night':[-7,3,-3]};
// The song only passes through Web Audio once a tone is picked, so lock-screen playback stays reliable until then.
function graph(){ctx();if(!G3){const s=ac.createMediaElementSource(au);G3=[['lowshelf',140],['peaking',1200],['highshelf',4500]].map(([t,f])=>{const b=ac.createBiquadFilter();b.type=t;b.frequency.value=f;if(t==='peaking')b.Q.value=.7;return b});const v=ac.createGain();v.gain.value=.8;const l=ac.createDynamicsCompressor();l.threshold.value=-4;l.ratio.value=8;s.connect(G3[0]).connect(G3[1]).connect(G3[2]).connect(v).connect(l).connect(ac.destination)}G3.forEach((b,i)=>b.gain.setTargetAtTime(EQ[S.eq][i],ac.currentTime,.08))}
const nz=(sec,f)=>{const b=ac.createBuffer(1,sec*ac.sampleRate,ac.sampleRate),d=b.getChannelData(0);f(d,ac.sampleRate);return b},MX={};
const MIX={Rain:['rain',(d,r)=>{for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*.16;for(let k=0;k<900;k++){const o=Math.random()*(d.length-700)|0,f=1200+Math.random()*2600,a=.05+Math.random()*.2;for(let i=0;i<700;i++)d[o+i]+=Math.sin(6.283*f*i/r)*Math.exp(-i/90)*a}},'bandpass',2600,.3],Waves:['waves',d=>{for(let i=0;i<d.length;i++){const x=i/d.length;d[i]=(Math.random()*2-1)*(.12+.88*Math.sin(x*3.1416)**4)*.9}},'lowpass',750,.4],Fire:['fire',d=>{let l=0;for(let i=0;i<d.length;i++){l+=((Math.random()*2-1)-l)*.02;d[i]=l*1.4}for(let k=0;k<110;k++){const o=Math.random()*(d.length-900)|0,a=Math.random()**3,n=60+Math.random()*700;for(let i=0;i<n;i++)d[o+i]+=(Math.random()*2-1)*a*Math.exp(-i/(n/5))}},'lowpass',5200,.3],Wind:['wind',(d,r)=>{let a=0,b=0;for(let i=0;i<d.length;i++){const x=i/d.length*6.283,f=.04+.025*Math.sin(x)+.015*Math.sin(3*x);a+=f*(Math.random()*2-1-a-.35*b);b+=f*a;d[i]=b*(2.2+1.4*Math.sin(2*x+1))}},'highpass',160,.3]};
function mix(n,v){ctx();let m=MX[n];if(!m){if(!v)return;const[,f,t,hz]=MIX[n];m=MX[n]={g:ac.createGain()};m.g.gain.value=0;const s=ac.createBufferSource(),q=ac.createBiquadFilter();s.buffer=nz(8,f);s.loop=true;q.type=t;q.frequency.value=hz;s.connect(q).connect(m.g).connect(ac.destination);s.start()}m.v=v;m.g.gain.setTargetAtTime((v/100)**2*1.6,ac.currentTime,.1)}
$('mixes').innerHTML=Object.keys(MIX).map(n=>`<div class="mix"><label for="mx${n}">${I(MIX[n][0])}${n}</label><input class="sl" type="range" id="mx${n}" min="0" max="100" value="0"></div>`).join('');
$('mixes').addEventListener('input',e=>{e.target.style.setProperty('--v',e.target.value+'%');mix(e.target.id.slice(2),+e.target.value)});
const pills=(id,a,on,f)=>{$(id).innerHTML=a.map(x=>`<button class="pill" aria-pressed="${x[0]===on()}" data-x="${esc(x[0])}">${esc(x[1])}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;f(a.find(x=>String(x[0])===b.dataset.x)[0]);for(const c of $(id).children)c.setAttribute('aria-pressed',c.dataset.x===String(on()))}};
const setMotion=()=>{document.body.classList.toggle('calm',calm());live()};
function sndUI(){pills('rates',[.75,.85,1,1.15,1.25,1.5].map(x=>[x,x===1?'Normal':x+'×']),()=>S.rate,x=>{S.rate=x;rateOn();infoUI();save()});pills('eqs',Object.keys(EQ).map(x=>[x,x]),()=>S.eq,x=>{S.eq=x;if(x!=='Flat'||G3)graph();save()});
 pills('sleeps',[[null,'Off'],[10,'10 min'],[20,'20 min'],[40,'40 min'],[60,'1 hour'],['end','End of song']],()=>sleep&&sleep.m||sleep,x=>{sleep=typeof x==='number'?{m:x,t:Date.now()+x*6e4}:x;infoUI();say(x===null?'Sleep timer off':x==='end'?'Stops after this song':`Stops in ${x} minutes`)});
 pills('motions',[['Full','Full'],['Calm','Calm']],()=>S.motion,x=>{S.motion=x;setMotion();save()});$('tape').setAttribute('aria-pressed',S.tape);abUI()}
$('tape').onclick=()=>{S.tape=!S.tape;$('tape').setAttribute('aria-pressed',S.tape);rateOn();save()};
const left=()=>sleep?.t?Math.max(0,(sleep.t-Date.now())/1000):0;
const infoUI=()=>{const a=[];if(S.rate!==1)a.push(S.rate+'×');if(sleep)a.push(sleep==='end'?'Stops after this':'Sleep '+fmt(left()));$('info').textContent=a.join(' · ');$('slv').textContent=sleep?.t?fmt(left()):''};
setInterval(()=>{if(!sleep?.t)return;const l=left();infoUI();if(l<8)try{au.volume=Math.max(.02,l/8)}catch{}if(l<=0){au.pause();for(const n in MX){mix(n,0);const e=$('mx'+n);e.value=0;e.style.setProperty('--v','0%')}sleep=null;setTimeout(()=>{au.volume=1},200);sndUI();infoUI()}},500);
const abUI=()=>{const d=au.duration||now()?.d||1,on=A!==null||B!==null;$('ab').hidden=!on;$('ab').style.left=(A||0)/d*100+'%';$('ab').style.right=(1-(B??d)/d)*100+'%';$('abv').textContent=on?fmt(A||0)+' to '+(B===null?'?':fmt(B)):''};
$('aa').onclick=()=>{A=au.currentTime;if(B!==null&&B<=A+.5)B=null;abUI()};$('bb').onclick=()=>{if(au.currentTime<(A||0)+.5)return say('Play a little further first');B=au.currentTime;abUI();say('Repeating that section')};$('cc').onclick=()=>{A=B=null;abUI()};

/* ---- beat data: 16 bands, 20 times a second ---- */
const un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
let bandFile;
async function getBands(s){if(s.b||s.busy)return;s.busy=true;try{if(!s.mine){bandFile??=fetch('bands.json').then(r=>r.json());for(const x of await bandFile)byId(x.id).b=un64(x.b)}else{const x=new(window.AudioContext||window.webkitAudioContext)(),b=await x.decodeAudioData(await s.file.arrayBuffer());x.close();s.b=await analyse(b);keep(s)}}catch{bandFile=null}s.busy=false}
async function analyse(buf){const N=1024,sr=buf.sampleRate,H=sr/20,x=buf.getChannelData(0),n=Math.max(1,Math.floor((x.length-N)/H)),O=new Float32Array(n*16),re=new Float32Array(N),im=new Float32Array(N),E=[...Array(17)].map((_,i)=>Math.max(i+1,Math.floor(40*250**(i/16)/sr*N)));
 for(let f=0;f<n;f++){const o=Math.floor(f*H);for(let i=0;i<N;i++){let r=0;for(let b=0,v=i;b<10;b++){r=r<<1|v&1;v>>=1}re[r]=x[o+i]*(.5-.5*Math.cos(6.28318*i/N));im[i]=0}
  for(let L=2;L<=N;L*=2){const h=L/2,c=Math.cos(-6.28318531/L),q=Math.sin(-6.28318531/L);for(let i=0;i<N;i+=L){let a=1,b=0;for(let j=0;j<h;j++){const k=i+j,m=k+h,u=re[m]*a-im[m]*b,v=re[m]*b+im[m]*a;re[m]=re[k]-u;im[m]=im[k]-v;re[k]+=u;im[k]+=v;const t=a*c-b*q;b=a*q+b*c;a=t}}}
  for(let b=0;b<16;b++){let s=0,z=Math.max(E[b]+1,E[b+1]);for(let i=E[b];i<z;i++)s+=Math.hypot(re[i],im[i]);O[f*16+b]=s/(z-E[b])}if(f%300===299)await new Promise(r=>setTimeout(r))}
 const R=new Uint8Array(n*16);for(let b=0;b<16;b++){const c=new Float32Array(n);for(let f=0;f<n;f++)c[f]=O[f*16+b];const m=c.slice().sort()[Math.floor(n*.98)]||1;for(let f=0;f<n;f++)R[f*16+b]=Math.min(1,c[f]/m)**.8*255}return R}

/* ---- your own songs, kept in this browser ---- */
const db=(m,f)=>new Promise(r=>{try{const q=indexedDB.open('murmur',1);q.onupgradeneeded=()=>q.result.createObjectStore('songs',{keyPath:'id'});q.onerror=()=>r(null);q.onsuccess=()=>{try{const t=q.result.transaction('songs',m),x=f(t.objectStore('songs'));t.oncomplete=()=>r(x.result??true);t.onerror=t.onabort=()=>r(null)}catch{r(null)}}}catch{r(null)}});
const keep=({id,t,a,d,p,h,file,b})=>db('readwrite',s=>s.put({id,t,a,d,p,h,file,b}));
const mk=o=>({...o,mine:true,k:'own'+o.h,art:own(o.h),img:svg(own(o.h)),bg:`hsl(${o.h} 50% 32%)`,deep:`hsl(${o.h} 55% 14%)`,acc:`hsl(${(o.h+45)%360} 92% 76%)`,src:URL.createObjectURL(o.file),bpm:0,root:9,minor:1});
$('lib').addEventListener('change',async e=>{if(e.target.id!=='files')return;const fs=[...e.target.files];e.target.value='';let n=0,kept=true,bad=0;if(fs.length)say('Reading your '+(fs.length>1?'songs':'song')+'…');
 for(const file of fs){try{const x=new(window.AudioContext||window.webkitAudioContext)(),b=await x.decodeAudioData(await file.arrayBuffer());x.close();const c=b.getChannelData(0),k=Math.floor(c.length/60);let p=[...Array(60)].map((_,i)=>{let s=0,q=0;for(let j=i*k;j<(i+1)*k;j+=40){s+=c[j]*c[j];q++}return Math.sqrt(s/q)});const m=Math.max(...p)||1;p=p.map(v=>Math.max(8,Math.round((v/m)**1.3*100)));
  const nm=file.name.replace(/\.[^.]+$/,'').replace(/_/g,' '),sp=nm.split(' - '),o=mk({id:'u'+Date.now()+n,t:(sp[1]||nm).trim(),a:sp[1]?sp[0].trim():'Your music',d:b.duration,p,h:[...nm].reduce((a,c)=>(a*31+c.charCodeAt(0))%360,7),file,b:await analyse(b)});
  lib.push(o);queue.push(o);n++;if(!await keep(o))kept=false}catch{bad++}}
 if(n){covers();list();save()}if(fs.length)say(n?`Added ${n} song${n>1?'s':''}`+(kept?'':', but only until you close this page'):bad?"That file couldn't be read as audio":'')});

async function boot(){const mine=await Promise.race([db('readonly',o=>o.getAll()),new Promise(r=>setTimeout(r,1500,[]))]);if(Array.isArray(mine))lib.push(...mine.map(mk));
 const o=S.order;if(o)lib.sort((a,b)=>{const x=o.indexOf(a.id),y=o.indexOf(b.id);return(x<0?1e3:x)-(y<0?1e3:y)});
 queue=(S.queue||[]).map(byId).filter(Boolean);if(!queue.length)queue=[...lib];cur=S.cur&&queue[S.ci]?.id===S.cur?S.ci:Math.max(0,queue.findIndex(s=>s.id===S.cur));
 document.body.classList.toggle('calm',calm());repUI();covers();go(cur,false,S.pos||0);center();sndUI();infoUI();document.fonts?.ready.then(()=>{center();tilt()});
 addEventListener('resize',()=>{center();tilt()});addEventListener('pagehide',save);startViz();
 for(const s of [...base].sort((a,b)=>(b===now())-(a===now())))try{const r=await fetch(s.src);if(r.ok)s.blob=URL.createObjectURL(new Blob([await r.arrayBuffer()],{type:'audio/mpeg'}));if(s.blob&&s===now()&&au.paused){pend=pend||au.currentTime;au.src=s.blob;rateOn()}}catch{}}
