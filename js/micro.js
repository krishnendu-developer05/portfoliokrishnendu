/* small responses to touch, hover and typing */
{const sp=$('#spl');if(sp){const off=()=>{sp.dispatchEvent(new Event('gone'));sp.remove()};sp.addEventListener('animationend',e=>{if(e.target===sp)off()});sp.addEventListener('click',()=>{sp.style.animation='sE .6s cubic-bezier(.76,0,.24,1) forwards'});if(STILL)off()}
/* press ripple */
document.addEventListener('pointerdown',e=>{const b=!STILL&&e.target.closest('.btn,.ib,.cn li');if(!b||b.classList.contains('hold'))return;const r=b.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height)*2.1;s.className='rp';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left}px;top:${e.clientY-r.top}px`;b.append(s);s.addEventListener('animationend',()=>s.remove())});
/* the menu marks where you are */
{const L=$$('.nav ul a').filter(a=>a.hash!=='#contact').map(a=>[a,$(a.hash)]);let cur;onScroll((y,h)=>{let on=null;L.forEach(p=>{if(p[1]&&box(p[1]).top-y<h*.5)on=p[0]});const c=box($('#contact')).top-y<h*.5;if(c)on=null;if(on===cur)return;cur=on;L.forEach(p=>p[0]===on?p[0].setAttribute('aria-current','true'):p[0].removeAttribute('aria-current'))})}
/* copy turns into a tick */
$$('.cn [data-copy]').forEach(b=>{const o=b.innerHTML;b.addEventListener('click',()=>setTimeout(()=>{b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';b.classList.add('dn');clearTimeout(b.t);b.t=setTimeout(()=>{b.innerHTML=o;b.classList.remove('dn')},1600)}))});
/* a tick when a field is good to go */
{const f=$('form'),ok={name:v=>v.length>1,email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),subject:v=>v.length>2,message:v=>v.length>9};const ck=()=>Object.keys(ok).forEach(k=>f.elements[k].closest('label').classList.toggle('ok',ok[k](f.elements[k].value.trim())));f.addEventListener('input',ck);f.addEventListener('reset',()=>setTimeout(ck))}
/* community rows jump to their stop on the climb */
$$('[data-stop]').forEach(b=>b.addEventListener('click',()=>{const J=$('.jr');if(STILL)return J.scrollIntoView();const r=J.getBoundingClientRect(),y=scrollY+r.top+(r.height-innerHeight)*(.9*b.dataset.stop/6+.004);window.lenis?lenis.scrollTo(y,{duration:1.6}):scrollTo({top:y,behavior:'smooth'})}));
/* blocks rise once as they arrive */
if(!STILL){const io=new IntersectionObserver(x=>x.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});['.bn>*','.prs>div','.cu li','.edu li','.rs>*'].forEach(s=>$$(s).forEach((e,i)=>{e.classList.add('up');e.style.setProperty('--d',i);io.observe(e)}))}}
