// Shared utilities for Friends Forever Zimbabwe

// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('nav-burger');
  const mobile = document.getElementById('nav-mobile');
  if (burger && mobile) {
    burger.addEventListener('click', () => mobile.classList.toggle('open'));
  }
  // Mark active nav link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
});

// Lazy-load images with placeholder fallback
function lazyImage(img) {
  img.addEventListener('error', () => { img.style.opacity = '0'; });
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { obs.unobserve(img); } });
    }, { rootMargin: '200px' });
    obs.observe(img);
  }
}
document.querySelectorAll('img[data-src]').forEach(img => {
  img.src = img.dataset.src;
  lazyImage(img);
});