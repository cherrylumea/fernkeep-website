// ~1 KB, no libraries. Everything degrades: without JS all content is visible.
document.addEventListener('DOMContentLoaded',()=>{
  const b=document.querySelector('.nav-toggle'),n=document.getElementById('primary-nav');
  if(b&&n){
    b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus()}});
  }
  const head=document.querySelector('.site-header');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const path=document.querySelector('.path-svg path'),wrap=document.querySelector('.path-wrap');
  let ticking=false;
  const onScroll=()=>{ticking=false;
    head&&head.classList.toggle('scrolled',scrollY>8);
    if(path&&wrap&&!reduce){const r=wrap.getBoundingClientRect(),vh=innerHeight;
      const p=Math.min(1,Math.max(0,(vh-r.top)/(vh*.7)));path.style.setProperty('--p',1-p);}
  };
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
  onScroll();
  if(reduce||!('IntersectionObserver' in window)){path&&path.style.setProperty('--p',0);return;}
  document.documentElement.classList.add('js-motion');
  const els=document.querySelectorAll('main h2,main .lede,main .card,main .steps li,main .team-strip li,main .trust li,main .table-wrap,main .callout,main details,main .art');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach(el=>{
    if(el.closest('.hero'))return;
    const sib=[...el.parentElement.children].indexOf(el);
    el.style.setProperty('--d',Math.min(sib,5)*0.08+'s');
    el.classList.add('reveal');io.observe(el);
  });
});
