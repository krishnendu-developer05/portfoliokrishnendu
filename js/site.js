/* Shared behaviour for all demos */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const STILL=document.documentElement.classList.contains('still'),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
const subs=[];let tick=0;const run=()=>{tick=0;const y=scrollY,h=innerHeight,m=document.documentElement.scrollHeight-h;subs.forEach(f=>f(y,h,m>0?clamp(y/m):0))};
const queue=()=>{if(!tick)tick=requestAnimationFrame(run)};const onScroll=f=>{subs.push(f);queue()};
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);addEventListener('load',queue);
const mix=(a,b,t)=>'rgb('+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t))).join(',')+')';
/* progress of an element through the viewport: 0 when its top reaches the top, 1 when its bottom reaches the bottom */
const through=(e,h)=>{const r=e.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-h))};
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
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));$('.id').onclick=e=>e.currentTarget.classList.toggle('f');
$('form').addEventListener('submit',e=>{e.preventDefault();const f=e.target,v=k=>f.elements[k].value.trim(),m=$('.msg');const bad=v('name').length<2?['name','Please enter your name (minimum 2 characters).']:!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))?['email','Please enter a valid email address.']:v('subject').length<3?['subject','Please enter a subject (minimum 3 characters).']:v('message').length<10?['message','Please enter a message (minimum 10 characters).']:0;
 if(bad){m.textContent=bad[1];f.elements[bad[0]].focus()}else{m.textContent='';sendMail(f,m)}})}

/* endless drift for ropeway cabins and train wagons: pauses on hover, focus or the Pause button; scrolling speeds it up */
function drift(box,speed,onX){const tr=$('.track',box),set=[...tr.children],btn=$('.pause',box);let x=0,run=!STILL,hov=0,vis=0,raf=0,last=0,ly=scrollY,boost=0;
 if(STILL){box.classList.add('still');btn.hidden=true;return}
 for(let k=0;k<3;k++)set.forEach(e=>{const c=e.cloneNode(true);c.inert=true;c.setAttribute('aria-hidden','true');tr.append(c)});
 const step=t=>{raf=0;const dt=Math.min((t-last)/1000||0,.05);last=t;const w=tr.scrollWidth/4,dy=Math.abs(scrollY-ly);ly=scrollY;boost+=(Math.min(dy*9,520)-boost)*.08;if(run&&!hov)x+=(speed+boost)*dt;x=((x%w)+w)%w;tr.style.transform=`translate3d(${-x}px,0,0)`;onX&&onX(x,boost);if(vis)raf=requestAnimationFrame(step)};
 seen(box,v=>{vis=v;last=performance.now();if(v&&!raf)raf=requestAnimationFrame(step)});
 box.addEventListener('pointerover',e=>{if(e.pointerType==='mouse'&&e.target.closest('.track>*'))hov=1});box.addEventListener('pointerout',()=>hov=0);
 tr.addEventListener('focusin',e=>{hov=1;const c=e.target.closest('.track>*');if(c){box.scrollLeft=0;x=Math.max(0,c.offsetLeft-40)}});tr.addEventListener('focusout',()=>hov=0);
 btn.onclick=()=>{run=!run;btn.textContent=run?'Pause':'Play'}}

if(STILL||matchMedia('(prefers-reduced-motion: reduce)').matches){const b=document.createElement('button');b.className='mo';b.textContent=STILL?'Turn animations on':'Turn animations off';b.onclick=()=>{try{localStorage.setItem('motion',STILL?'on':'off')}catch(e){}location.reload()};$('footer .w').append(b)}

/* contact form: delivers through Web3Forms, and the summit animation plays only after the message is accepted */
async function sendMail(f,m){const v=n=>f.elements[n].value.trim(),b=f.querySelector('button.p'),label=b.textContent;if(b.disabled)return;if(f.elements.botcheck.checked)return;b.disabled=true;b.textContent='Sending…';m.textContent='Sending your message…';
 const sorry='Your message was not sent. Please email krishnenduroy607@gmail.com directly.';
 try{const r=await fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:v('access_key'),name:v('name'),email:v('email'),replyto:v('email'),from_name:v('name')+' via Portfolio',subject:'[Portfolio Inquiry] '+v('subject'),message:v('message')})}),o=await r.json().catch(()=>({}));
  if(r.ok&&o.success!==false){m.textContent='Message sent. Thank you!';const n=v('name');f.reset();flySend(n)}else m.textContent=sorry}
 catch(e){m.textContent=sorry}finally{b.disabled=false;b.textContent=label}}
