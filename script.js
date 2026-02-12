// Плавный скролл для меню
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Анимация появления блоков
const animated = document.querySelectorAll('section, .card, .gallery img');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:0.2});
animated.forEach(el => observer.observe(el));

// Кнопка "Наверх"
const topBtn = document.createElement('button');
topBtn.innerText = "↑ Наверх";
topBtn.id = "backToTop";
document.body.appendChild(topBtn);
Object.assign(topBtn.style,{
  position:'fixed', bottom:'20px', right:'20px', padding:'10px 15px',
  fontSize:'18px', border:'none', borderRadius:'5px',
  background:'#FFD700', color:'#0057B7', cursor:'pointer',
  boxShadow:'0 4px 10px rgba(0,0,0,0.2)', display:'none', zIndex:'1000',
  transition:'0.3s'
});
topBtn.addEventListener('click',()=>window.scrollTo({top:0, behavior:'smooth'}));
window.addEventListener('scroll',()=>{ topBtn.style.display = window.scrollY>300?'block':'none'; });

// Hero button hover
const heroBtn = document.querySelector('.hero button');
heroBtn.addEventListener('mouseenter',()=>heroBtn.style.transform='scale(1.1)');
heroBtn.addEventListener('mouseleave',()=>heroBtn.style.transform='scale(1)');
