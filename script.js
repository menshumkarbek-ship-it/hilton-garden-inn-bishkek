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

// Booking: validate dates, then hand them over to Hilton.com
const BOOKING_URL = 'https://www.hilton.com/en/book/reservation/deeplink/';
const HOTEL_CODE = 'FRUBSGI';

const checkin = document.getElementById('checkin');
const checkout = document.getElementById('checkout');
const adults = document.getElementById('adults');
const note = document.getElementById('booking-note');

const toISO = date => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};
const dayAfter = iso => {
  const date = new Date(iso + 'T12:00:00');
  date.setDate(date.getDate() + 1);
  return toISO(date);
};

checkin.min = checkin.value = toISO(new Date());
checkout.min = checkout.value = dayAfter(checkin.value);

checkin.addEventListener('change', () => {
  if (!checkin.value) return;
  checkout.min = dayAfter(checkin.value);
  if (!checkout.value || checkout.value <= checkin.value) checkout.value = checkout.min;
});

document.getElementById('booking-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!checkin.value || !checkout.value || checkout.value <= checkin.value) {
    setText(note, 'Please choose a valid check-in and check-out date.');
    return;
  }
  const params = new URLSearchParams({
    ctyhocn: HOTEL_CODE,
    arrivalDate: checkin.value,
    departureDate: checkout.value,
    room1NumAdults: adults.value
  });
  window.open(`${BOOKING_URL}?${params}`, '_blank', 'noopener');
  setText(note, 'Hilton.com has opened in a new tab. Please check your dates there before you book.');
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
