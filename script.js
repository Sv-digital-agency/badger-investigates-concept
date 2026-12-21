document.addEventListener('DOMContentLoaded',()=>{
  const els=document.querySelectorAll('.file,.short,.step,.feature-card,.about-img');
  if(!('IntersectionObserver' in window))return;
  els.forEach(e=>e.classList.add('reveal'));
  const io=new IntersectionObserver(es=>{es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}})},{threshold:.12});
  els.forEach(e=>io.observe(e));
});
