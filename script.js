// Header: solid background once the page is scrolled
const header = document.querySelector('.site-header');
const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const setMenu = isOpen => {
  nav.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', translate(isOpen ? 'Close navigation' : 'Open navigation'));
};
menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menuToggle.focus();
  }
});

document.getElementById('year').textContent = new Date().getFullYear();

// Map: load it only when it is about to be seen, once its box has its final size
const map = document.querySelector('.map-card iframe');
const loadMap = () => { map.src = map.dataset.src; };
if ('IntersectionObserver' in window) {
  new IntersectionObserver((entries, observer) => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    loadMap();
  }, { rootMargin: '150px' }).observe(map);
} else {
  loadMap();
}
