/* Featured projects: four full screens, one after another, moved only by the scroll.
   Text, stack and links are the site's own; pictures are each project's own first page (StockRiskAgent has none, so its real workflow is drawn). */
window.projCov=false;
/* a long projects section must not rush the sunrise: the day is measured without the extra length */
const PE=$('#projects'),dayP=(y,h)=>{const g=box(PE),X=Math.max(0,g.h-h*.85);return clamp((y-X*clamp((y-g.top)/g.h))/Math.max(1,PH-h-X))};
{const GH='https://github.com/krishnendu-developer05/',P=[
{k:'rapidcare',i:'rapid',n:['Rapid','Care'],c:'#d32a28',d:'#9c1520',a:'#ff7a5c',t:'#fff',s:'Ambulance dispatch with live hospital bed tracking.',f:['Node.js','Express','Leaflet.js'],l:'https://rapidcare-4gzf.onrender.com/choose_User/',g:GH+'RAPIDCARE_SIH'},
{k:'muleshield',i:'mule',n:['Mule','Shield'],c:'#1769d2',d:'#0c418c',a:'#55a5ff',t:'#fff',s:'Spots money-mule networks with graph analysis.',f:['Next.js','React','Python / TS'],l:'https://muleshield-sooty.vercel.app',g:GH+'MULESHILD'},
{k:'pujaghar',i:'puja',n:['Puja','Ghar'],c:'#ffc21c',d:'#e08a12',a:'#ffe48a',t:'#101a33',s:'Purohit booking, puja supplies and daily Geeta Paath.',f:['Next.js','React','Node.js'],l:'https://pujopurohit.vercel.app'},
{k:'stockriskagent',i:'stock',n:['StockRisk','Agent'],c:'#0f7a4a',d:'#07492c',a:'#3fc98a',t:'#fff',s:'An AI agent that turns market data into risk reports.',f:['TypeScript','Node.js','Agentic Loop'],g:GH+'stockriskagent'}];
const root=document.documentElement,nav=$('.nav'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(hover:hover) and (pointer:fine)').matches,TALL=()=>innerWidth<innerHeight*.8;
const seg=(u,a,b)=>clamp((u-a)/(b-a)),io=x=>x*x*(3-2*x),f3=x=>x.toFixed(3),f1=x=>x.toFixed(1);
const A1='M0 300V190L90 130 170 176 260 92 352 168 430 120 540 196 640 108 742 178 830 138 930 200 1040 84 1150 172 1240 124 1330 184 1430 104 1520 150 1600 190V300Z',A2='M0 300V246L120 196 210 236 330 176 450 240 560 200 690 252 800 190 920 244 1050 186 1180 246 1290 204 1400 250 1510 196 1600 246V300Z',rid=`<svg class="q-rd" viewBox="0 0 1600 300" preserveAspectRatio="none" aria-hidden="true"><path d="${A1}" fill="var(--d)" opacity=".45"/><path d="${A2}" fill="var(--d)"/></svg>`;
const name=p=>p.n.join(''),up='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7.500 6H14v6.500"/></svg>',ext=(u,t,c)=>`<a class="q-pb ${c}" href="${u}" target="_blank" rel="noopener">${t}${up}</a>`;
const art=(p,i)=>`<article class="q-pp" data-i="${i}" style="--c:${p.c};--d:${p.d};--a:${p.a};--t:${p.t};--m:${Math.max(...p.n.map(x=>x.length))};--n:${name(p).length}" aria-label="Project ${i+1} of 4"><div class="q-inn"><div class="q-lf">${rid}<div class="q-tx"><h3 aria-label="${name(p)}">${p.n.map(x=>`<span class="q-ln"><i>${x}</i></span>`).join('')}</h3><p class="q-ds">${p.s}</p><ul class="q-tk">${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><div class="q-ac">${p.l?ext(p.l,'Live demo','on'):''}${p.g?ext(p.g,'GitHub',p.l?'':'on'):''}<button type="button" class="q-pb q-tx2" data-case="${p.k}">Details</button></div></div></div><div class="q-rt">${rid}<a class="q-sh" href="${p.l||p.g}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><span class="q-dv"><span class="q-br"><i></i><i></i><i></i></span><picture><source media="(max-aspect-ratio:4/5)" srcset="img/p-${p.i}-m.webp" width="485" height="842"><img src="img/p-${p.i}.webp" width="1374" height="859" alt="" decoding="async"${i?' loading="lazy"':''} draggable="false"></picture><span class="q-op">${p.l?'Open live demo':'Open on GitHub'}${up}</span></span></a></div></div><div class="q-sd"></div></article>`;
/* the original ropeway card */
const card=(p,i,x)=>`<div class="q-cd" ${x?'aria-hidden="true" inert':''} style="--c:${p.c};--k:${p.t}"><article class="cab"><div><h3>${name(p)}</h3><p>${p.s}</p><ul class="chips">${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><div class="acts"><a class="btn p" href="${p.l||p.g}" target="_blank" rel="noopener">${p.l?'Open':'GitHub'}</a><button type="button" class="btn" data-case="${p.k}">Details</button></div></div></article></div>`;
const H2='<h2 class="h">Featured Projects</h2>';
/* s runs -1 (waiting below) to 0 (reading) to 1 (gone above): the title rises out of its own line, the rest follows */
const words=(a,s)=>{const w=a._w||(a._w=[$$('.q-ln i',a),[...$$('.q-ds,.q-tk,.q-ac',a)]]),m=Math.abs(s),g=s<0?1:-1;w[0].forEach((e,i)=>{const q=io(clamp(m*1.25-(s<0?(1-i):i)*.2));put(e,'transform',q?`translate3d(0,${f1(g*q*116)}%,0)`:'none')});w[1].forEach((e,i)=>{const q=io(clamp(m*1.5-(s<0?(2-i)*.2:i*.1)));put(e,'transform',q?`translate3d(0,${f1(g*q*46)}px,0)`:'none');put(e,'opacity',f3(1-q))})};
/* The original ropeway, pinned. The rope brings a card to the middle, a mountain ridge in that card's colour climbs the screen and opens the project;
   it is read, rides away upward, the ropeway is there again, the rope brings the next card. All of it follows the scroll. */
const LEAD=.36,HOLD=.36,OUT=[.36,.64],ROPE=[.44,.78],IN=[-.27,0],END=LEAD+3+HOLD+.04,SIDE=3;let cur=null;
const mount=()=>{if(STILL){PE.innerHTML=`<div class="w head">${H2}</div><div class="q-calm">${P.map(art).join('')}</div>`;remeasure();return}
 const all=[];for(let i=-SIDE;i<4+SIDE;i++)all.push(card(P[(i+4)%4],i,i<0||i>3));
 PE.innerHTML=`<div class="q-pn"><div class="q-stg"><div class="q-rw"><div class="w head">${H2}</div><div class="q-ln0"></div><div class="q-tr">${all.join('')}</div></div>${P.map(art).join('')}</div></div>`;
 const b=$('.q-pn',PE),st=$('.q-stg',PE),rw=$('.q-rw',PE),tr=$('.q-tr',PE),ln=$('.q-ln0',PE),hd=$('.head',PE),cd=$$('.q-cd',PE),a=$$('.q-pp',PE).map(e=>({e,in:$('.q-inn',e),sh:$('.q-sh',e),dv:$('.q-dv',e)}));
 let u=1,on=-1,W=1,z=1,mid=0,pitch=1;
 const size=()=>{W=st.clientWidth;const V=Math.min(st.clientHeight,innerHeight),f=cd[0].offsetWidth,ch=Math.max(...cd.map(c=>c.offsetHeight)),top=hd.offsetTop+hd.offsetHeight,room=V-top-V*.05;pitch=cd[1].offsetLeft-cd[0].offsetLeft;z=Math.min(1.3,room/(ch+8),W*.86/f);mid=cd[SIDE].offsetLeft+f/2;
  const y=top+Math.max(0,(room-ch*z)*.42);tr.style.top=ln.style.top=f1(y)+'px';ln.style.setProperty('--z',f3(z));
  b.style.height=`calc(${f1(END*(TALL()?185:220))}svh + ${st.clientHeight}px)`;u=(b.offsetHeight-st.clientHeight)/END};size();
 const T=y=>(y-box(b).top)/u-LEAD;
 cur={size,T,top:()=>box(b).top,at:i=>box(b).top+(LEAD+i+HOLD*.4)*u,upd(y,h){const t=Math.min(T(y),3+HOLD),n=clamp(Math.floor(t),0,2),top=box(b).top;let full=false;
  const arrive=clamp((y-top+h)/(h+u*(LEAD+IN[0]))),k=t<0?-(1-io(arrive))*1.5:n+(t>n+1?1:io(seg(t-n,...ROPE)));
  a.forEach((c,i)=>{const d=t-i,v=d>IN[0]&&(i===3||d<OUT[1]);put(c.e,'visibility',v?'visible':'hidden');if(!v)return;
   if(d<0){const q=seg(d,...IN);if(RM){put(c.e,'opacity',f3(q));return}const r=1-io(q);put(c.e,'transform',r?`translate3d(0,${f1(r*102)}%,0)`:'none');put(c.in,'transform',r?`translate3d(0,${f1(-r*62)}%,0)`:'none');put(c.sh,'transform',r?`translate3d(0,${f1(r*12)}%,0) scale(${f3(1+r*.12)})`:'none');words(c.e,-(1-seg(q,.38,1)));return}
   words(c.e,0);put(c.sh,'transform','none');const q=i<3?seg(d,...OUT):0;if(RM){put(c.e,'opacity',f3(1-q));return}const e=q*q*(3-2*q);put(c.e,'transform',e?`translate3d(0,${f1(-e*103)}%,0)`:'none');put(c.in,'transform',e?`translate3d(0,${f1(e*34)}%,0)`:'none');if(!q)full=true});
  put(rw,'visibility',full?'hidden':'visible');
  if(!full){put(tr,'transform',`translate3d(${f1(W/2-z*(mid+k*pitch))}px,0,0) scale(${f3(z)})`);
   /* the card that is about to open steps forward */
   cd.forEach((c,j)=>{const i=j-SIDE,d=t-i,g=i<0||i>3?0:d<0?io(seg(d,IN[0]-.07,IN[0]+.16)):1-io(seg(d,OUT[0]+.06,ROPE[0]+.12));put(c,'transform',g>0?`scale(${f3(1+g*.07)})`:'none')})}
  projCov=full&&y>=top&&y<=top+END*u;const c=clamp(Math.round(t),0,3);if(c!==on){on=c;a.forEach((x,i)=>x.e.classList.toggle('q-cu',i===c))}}};
 /* the picture leans gently toward the mouse */
 if(FINE&&!RM){let id=0,mx=0,my=0;st.addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(!id)id=requestAnimationFrame(()=>{id=0;const d=$('.q-cu .q-dv',st);if(d){d.style.setProperty('--rx',f3(-my*4)+'deg');d.style.setProperty('--ry',f3(mx*6)+'deg')}})},{passive:true});st.addEventListener('pointerleave',()=>a.forEach(x=>{x.dv.style.removeProperty('--rx');x.dv.style.removeProperty('--ry')}))}
 geo.clear();PH=0;remeasure()};
const go=(y,d=1.3)=>window.lenis?lenis.scrollTo(y,{duration:d}):scrollTo({top:y,behavior:RM?'instant':'smooth'});
const again=()=>{if(cur){geo.clear();cur.size();remeasure()}};addEventListener('resize',again);addEventListener('load',again);document.fonts&&document.fonts.ready.then(again);
onScroll((y,h)=>{if(!cur)return;const g=box(PE);if(y+h<g.top||y>g.top+g.h){projCov=false;return}cur.upd(y,h)});
/* links to #projects land with the first project open */
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href="#projects"]');if(!a||!cur)return;e.preventDefault();const o=root.classList.contains('dr');if(!o)e.stopPropagation();setTimeout(()=>go(cur.at(0)),o?420:0)},true);
/* touch: let go and the page glides on to the next project, slowly enough to watch the rope bring it; a finger on the screen stops it */
{let down=false,tm=0,from=0,id=0;const stop=()=>{cancelAnimationFrame(id);id=0},glide=y=>{const a=scrollY,D=y-a,ms=clamp(Math.abs(D)/innerHeight/1.5)*1500+350;let t0=0;if(Math.abs(D)<3)return;if(RM)return scrollTo({top:y,behavior:'instant'});const f=t=>{t0=t0||t;const q=clamp((t-t0)/ms);scrollTo({top:a+D*(q<.5?2*q*q:1-2*(1-q)*(1-q)),behavior:'instant'});id=q<1?requestAnimationFrame(f):0};id=requestAnimationFrame(f)};
const settle=()=>{if(down||id||!cur||document.querySelector('dialog[open]'))return;const t=cur.T(scrollY),fw=scrollY>=from;if(t>=3)return;if(t<0){if(t>-LEAD&&fw)glide(cur.at(0));return}const n=Math.floor(t);if(t-n<=HOLD)return;glide(cur.at(fw?n+1:n))},arm=()=>{clearTimeout(tm);tm=setTimeout(settle,140)};
addEventListener('touchstart',()=>{down=true;stop();from=scrollY;clearTimeout(tm)},{passive:true});addEventListener('wheel',stop,{passive:true});for(const k of['touchend','touchcancel'])addEventListener(k,e=>{if(!e.touches.length){down=false;arm()}},{passive:true});addEventListener('scroll',()=>{if(tm&&!down&&!id)arm()},{passive:true})}
window.SHOW={get cur(){return cur}};mount()}
