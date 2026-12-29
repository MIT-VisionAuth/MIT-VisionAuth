// Edit these with your real links
const CONFIG = {
  signInUrl: '..\\Signup-in-Page\\index.html',
  email: 'support@example.com',
  // Add only real names, e.g. { name: 'ABC College', logo: 'images/abc.png' } (logo is optional)
  colleges: [
    // { name: 'College name', logo: 'images/college-logo.png' },
  ],
  sponsors: [
    // { name: 'Sponsor name', logo: 'images/sponsor-logo.png' },
  ],
  social: { linkedin: 'https://linkedin.com/', instagram: 'https://instagram.com/', github: 'https://github.com/' }
};
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

$$('[data-signin]').forEach(a => a.href = CONFIG.signInUrl);
$$('[data-social]').forEach(a => { a.href = CONFIG.social[a.dataset.social]; a.target = '_blank'; a.rel = 'noopener'; });
const mail = $('[data-mail]');
mail.href = 'mailto:' + CONFIG.email;
mail.textContent = CONFIG.email;
$('#year').textContent = new Date().getFullYear();

// Mobile menu
const menu = $('.menu'), nav = $('#nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = () => setMenu(false);

// Hero classroom demo (illustration only)
const seats = Array.from({ length: 40 }, () => $('#seats').appendChild(document.createElement('i')));
let timers = [];
function replay() {
  timers.forEach(clearTimeout);
  seats.forEach(s => s.classList.remove('on'));
  $('#count').textContent = 'Scanning class photo…';
  const present = seats.filter((_, i) => ![6, 19, 33].includes(i));
  timers = present.map((s, i) => setTimeout(() => {
    s.classList.add('on');
    if (i === present.length - 1) $('#count').textContent = `Demo: ${present.length} of ${seats.length} marked present`;
  }, 300 + i * 45));
}
$('#replay').onclick = replay;
replay();

// Dashboards: put images at images/student-1.png ... images/admin-4.png
function show(role) {
  const gallery = $('#gallery');
  gallery.innerHTML = '';
  for (let n = 1; n <= 4; n++) {
    const box = document.createElement('div');
    const img = new Image();
    const path = `images/${role}-${n}.png`;
    box.className = 'shot';
    img.alt = `${role} dashboard screenshot ${n}`;
    img.onerror = () => box.textContent = `Add ${path}`;
    img.src = path;
    box.appendChild(img);
    gallery.appendChild(box);
  }
  $$('.tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.role === role));
}
$$('.tabs button').forEach(b => b.onclick = () => show(b.dataset.role));
show('student');

// Feedback opens the visitor's email app (no server needed)
$('#fb').onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const body = `Name: ${d.name}\nEmail: ${d.email}\nRole: ${d.role}\nRating: ${d.rating}\n\n${d.message}`;
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('VisionAuth feedback')}&body=${encodeURIComponent(body)}`;
  $('#status').textContent = 'Your email app should open. Press send there to deliver your feedback.';
};

// Colleges and sponsors
function fill(id, list, emptyText) {
  const ul = $(id);
  if (!list.length) {
    const li = ul.appendChild(document.createElement('li'));
    li.className = 'empty';
    li.textContent = emptyText;
  }
  list.forEach(({ name, logo }) => {
    const li = ul.appendChild(document.createElement('li'));
    if (logo) {
      const img = li.appendChild(new Image());
      img.src = logo;
      img.alt = name;
    } else li.textContent = name;
  });
}
fill('#college-list', CONFIG.colleges, 'Your college could be the first name here');
fill('#sponsor-list', CONFIG.sponsors, 'Sponsor spot open');
const total = CONFIG.colleges.length;
if (total) $('#college-count').textContent = `${total} ${total === 1 ? 'college' : 'colleges'} and counting`;
$$('[data-enquire]').forEach(a => a.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(a.dataset.enquire)}`);

// Count up the numbers once on load
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  $$('[data-count]').forEach(el => {
    const end = +el.dataset.count;
    let n = 0;
    const t = setInterval(() => { el.textContent = ++n; if (n >= end) clearInterval(t); }, 1000 / end);
  });
}
