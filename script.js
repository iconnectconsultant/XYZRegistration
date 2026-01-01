// Shared JS
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile menu
const burger = document.getElementById('burger');
const mobile = document.getElementById('mobileMenu');
const closeMobile = document.getElementById('closeMobile');
const backdrop = document.getElementById('backdrop');

function openMenu(){
  if(!mobile || !burger) return;
  mobile.classList.add('open');
  burger.setAttribute('aria-expanded', 'true');
  mobile.setAttribute('aria-hidden', 'false');
}
function closeMenuFn(){
  if(!mobile || !burger) return;
  mobile.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  mobile.setAttribute('aria-hidden', 'true');
}
if (burger) burger.addEventListener('click', openMenu);
if (closeMobile) closeMobile.addEventListener('click', closeMenuFn);
if (backdrop) backdrop.addEventListener('click', closeMenuFn);
$$('.mobile__link').forEach(a => a.addEventListener('click', closeMenuFn));

// Apply links from config
function applyLinks(){
  const demoUrl = (window.ICC && window.ICC.demoFormUrl) ? window.ICC.demoFormUrl : '#';
  ['ctaTop','ctaHero','ctaCard','ctaMobile','ctaBand','ctaFooter','ctaFloat'].forEach(id => {
    const el = document.getElementById(id);
    if(el && el.tagName.toLowerCase() === 'a') el.href = demoUrl;
  });

  const waMsg = encodeURIComponent((window.ICC && window.ICC.whatsappMessage) ? window.ICC.whatsappMessage : 'Hi, I want to register for the FREE Demo Session.');
  const waNumber = (window.ICC && window.ICC.whatsappNumber1) ? window.ICC.whatsappNumber1 : '9100946797';
  const waUrl = `https://wa.me/91${waNumber}?text=${waMsg}`;
  const w1 = document.getElementById('wa1');
  const w2 = document.getElementById('wa2');
  if (w1) w1.href = waUrl;
  if (w2) w2.href = waUrl;
}
applyLinks();

// Slider (only on index)
if (window.Swiper && document.getElementById('heroSwiper')){
  new Swiper('#heroSwiper', {
    slidesPerView: 1,
    loop: true,
    speed: 650,
    autoplay: { delay: 2800, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
  });
}

// Reveal animations
if (window.gsap && window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger);
  document.querySelectorAll('.reveal').forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.55,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });
}

// Floating CTA (only on index)
const floatbar = document.getElementById('floatbar');
const hero = document.querySelector('.hero');
if (floatbar && hero){
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if (e.isIntersecting) floatbar.classList.remove('show');
      else floatbar.classList.add('show');
    });
  }, { threshold: 0.2 });
  io.observe(hero);
}
