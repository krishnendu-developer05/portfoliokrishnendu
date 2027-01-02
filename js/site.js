/* Shared behaviour for all demos */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* the tallest screen seen so far; phones grow when their address bar hides */
{let w=0,m=0;const f=()=>{if(innerWidth!==w){w=innerWidth;m=0}if(innerHeight>m){m=innerHeight;document.documentElement.style.setProperty('--ih',m+'px')}};f();addEventListener('resize',f)}
const STILL=document.documentElement.classList.contains('still'),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
/* sections are measured once and again only when the page changes size, so scrolling never has to measure anything */
const geo=new Map();let PH=0;const box=e=>{let g=geo.get(e);if(!g){const r=e.getBoundingClientRect();geo.set(e,g={top:r.top+scrollY,h:r.height})}return g},remeasure=()=>{geo.clear();PH=0;queue()};
/* writes a style only when its value really changed */
const put=(e,k,v)=>{const c=e._s||(e._s={});if(c[k]!==v)e.style[k]=c[k]=v};
/* heavy preparation waits until the splash has left the screen */
const afterSplash=f=>{const s=$('#spl');s&&!STILL?s.addEventListener('gone',f,{once:true}):f()},idle=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:600}):setTimeout(f,60);
let Y=0;const subs=[];let tick=0;const run=()=>{tick=0;const y=Y=scrollY,h=innerHeight;if(!PH)PH=document.documentElement.scrollHeight;const m=PH-h;subs.forEach(f=>f(y,h,m>0?clamp(y/m):0))};
const queue=()=>{if(!tick)tick=requestAnimationFrame(run)};const onScroll=f=>{subs.push(f);queue()};
addEventListener('scroll',queue,{passive:true});addEventListener('resize',remeasure);addEventListener('load',remeasure);new ResizeObserver(remeasure).observe(document.body);
const mix=(a,b,t)=>'rgb('+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t))).join(',')+')';
/* progress of an element through the viewport: 0 when its top reaches the top, 1 when its bottom reaches the bottom */
const through=(e,h)=>{const g=box(e);return clamp((Y-g.top)/Math.max(1,g.h-h))};
const seen=(e,f,o={threshold:.05})=>{const io=new IntersectionObserver(x=>f(x[x.length-1].isIntersecting),o);io.observe(e)};
{const io=new IntersectionObserver(x=>x.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.08});$$('.rv').forEach(e=>io.observe(e));
const nav=$('.nav'),mb=$('.mb');mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open'));nav.addEventListener('click',e=>{if(e.target.closest('ul')){nav.classList.remove('open');mb.setAttribute('aria-expanded',false)}});
const toast=$('.toast');let tt;const say=t=>{toast.textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),2200)};
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
document.addEventListener('click',e=>{const t=e.target.closest('[data-case],[data-open],[data-copy],[data-close]');if(!t)return;
 if(t.dataset.copy){navigator.clipboard?.writeText(t.dataset.copy).then(()=>say('Copied: '+t.dataset.copy),()=>say(t.dataset.copy));return}
 if('close'in t.dataset){t.closest('dialog').close();return}
 if(t.dataset.open==='fly'){flySend('');return}
 if(t.dataset.open){$('#'+t.dataset.open).showModal();return}
 const k=t.dataset.case,c=CASES[k],p=PROJ[k];$('#case .in').innerHTML=`<h2>${p.n}</h2><p style="font-size:19px;margin-top:10px">${p.brief}</p><h3>Problem &amp; solution</h3><p>${p.prob}</p><h3>Key features</h3><ul class="feat">${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><h3>Tech stack</h3><ul class="chips">${p.s.map(x=>`<li>${x}</li>`).join('')}</ul><div class="acts"><a class="btn p" href="${p.live[0]}" target="_blank" rel="noopener">${p.live[1]}</a>${p.code?`<a class="btn" href="${p.code[0]}" target="_blank" rel="noopener">${p.code[1]}</a>`:''}</div><details><summary>Full case study</summary>${c.caseStudySections.map(s=>`<h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>${s.diagram?`<pre>${esc(s.diagram)}</pre>`:''}`).join('')}</details><details><summary>Deployment details</summary>${c.telemetryHtml}</details><details><summary>Code sample</summary><pre>${esc(c.cppCode)}</pre></details>`;$('#case').showModal();$('#case').scrollTop=0});
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
$('form').addEventListener('submit',e=>{e.preventDefault();const f=e.target,v=k=>f.elements[k].value.trim(),m=$('.msg');const bad=v('name').length<2?['name','Please enter your name (minimum 2 characters).']:!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))?['email','Please enter a valid email address.']:v('subject').length<3?['subject','Please enter a subject (minimum 3 characters).']:v('message').length<10?['message','Please enter a message (minimum 10 characters).']:0;
 if(bad){m.textContent=bad[1];f.elements[bad[0]].focus()}else{m.textContent='';sendMail(f,m)}})}

if(STILL||matchMedia('(prefers-reduced-motion: reduce)').matches){const b=document.createElement('button');b.className='mo';b.textContent=STILL?'Turn animations on':'Turn animations off';b.onclick=()=>{try{localStorage.setItem('motion',STILL?'on':'off')}catch(e){}location.reload()};$('footer .eb').append(b)}

/* contact form: delivers through Web3Forms, and the summit animation plays only after the message is accepted */
async function sendMail(f,m){const v=n=>f.elements[n].value.trim(),b=f.querySelector('button.p'),label=b.textContent;if(b.disabled)return;if(f.elements.botcheck.checked)return;b.disabled=true;b.textContent='Sending…';m.textContent='Sending your message…';
 const sorry='Your message was not sent. Please email krishnenduroy607@gmail.com directly.';
 try{const r=await fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:v('access_key'),name:v('name'),email:v('email'),replyto:v('email'),from_name:v('name')+' via Portfolio',subject:'[Portfolio Inquiry] '+v('subject'),message:v('message')})}),o=await r.json().catch(()=>({}));
  if(r.ok&&o.success!==false){m.textContent='Message sent. Thank you!';const n=v('name');f.reset();flySend(n)}else m.textContent=sorry}
 catch(e){m.textContent=sorry}finally{b.disabled=false;b.textContent=label}}
