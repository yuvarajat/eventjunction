const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const header = document.querySelector('.header-inner');
const mobile = window.matchMedia('(max-width: 760px)');

function setMenu(open) {
  nav.hidden = mobile.matches && !open;
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

function syncMenu() {
  menu.hidden = !mobile.matches;
  setMenu(false);
}

header.classList.add('has-menu');
syncMenu();
mobile.addEventListener('change', syncMenu);
menu.addEventListener('click', () => setMenu(nav.hidden));
nav.addEventListener('click', event => {
  if (mobile.matches && event.target.closest('a')) setMenu(false);
});
document.addEventListener('click', event => {
  if (mobile.matches && !header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const video = document.querySelector('.hero-media video');
const videoButton = document.querySelector('.video-toggle');
const videoIcon = videoButton.querySelector('use');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const smallVideo = window.matchMedia('(max-width: 640px)');

function updateVideoButton(playing) {
  videoButton.setAttribute('aria-label', playing ? 'Pause background video' : 'Play background video');
  videoIcon.setAttribute('href', playing ? '#icon-pause' : '#icon-play');
}

function playVideo() {
  if (!video.hasAttribute('src')) {
    video.src = smallVideo.matches ? video.dataset.srcMobile : video.dataset.src;
  }
  video.muted = true;
  video.play().catch(() => updateVideoButton(!video.paused));
}

videoButton.hidden = false;
videoButton.addEventListener('click', () => {
  if (video.paused) playVideo();
  else video.pause();
});
video.addEventListener('playing', () => {
  video.hidden = false;
  updateVideoButton(true);
});
video.addEventListener('pause', () => updateVideoButton(false));
video.addEventListener('error', () => {
  video.hidden = true;
  videoButton.hidden = true;
});
reduceMotion.addEventListener('change', event => {
  if (event.matches) {
    video.pause();
    video.hidden = true;
  }
});

if (!reduceMotion.matches && !navigator.connection?.saveData) {
  const autoplay = () => {
    if (!reduceMotion.matches && !video.hasAttribute('src')) playVideo();
  };
  if (document.readyState === 'complete') autoplay();
  else window.addEventListener('load', autoplay, { once: true });
}

const form = document.querySelector('.enquiry-form');
const eventType = document.querySelector('#event-type');
const date = document.querySelector('#event-date');
const venue = document.querySelector('#venue');
const message = document.querySelector('#enquiry-message');

form.hidden = false;
for (const link of document.querySelectorAll('[data-event]')) {
  link.addEventListener('click', () => { eventType.value = link.dataset.event; });
}
form.addEventListener('submit', () => {
  const lines = ["Hello Event Junction! I’d like to ask about an event quote."];
  if (eventType.value) lines.push('Event: ' + eventType.value);
  if (date.value) lines.push('Preferred date: ' + date.value);
  if (venue.value.trim()) lines.push('Venue: ' + venue.value.trim());
  lines.push('Could you share availability and pricing?');
  message.value = lines.join('\n');
});
