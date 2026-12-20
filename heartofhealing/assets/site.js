// Only JS on the site: mobile nav toggle. Pages work fully without it.
document.addEventListener('DOMContentLoaded',()=>{
  const b=document.querySelector('.nav-toggle'),n=document.getElementById('primary-nav');
  if(!b||!n)return;
  b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus()}});
});
