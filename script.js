/* ---------- Settings: edit these three lines ---------- */
const SETTINGS = {
  email: 'samanjinadasa@gmail.com',
  phone: '+94 77 928 5416',            // WhatsApp number, with country code
  location: 'Rattanapitiya, Sri Lanka'
};
const WHATSAPP = `https://wa.me/${SETTINGS.phone.replace(/\D/g, '')}`;

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- Contact details ---------- */
function fillContact(key, href) {
  if (!SETTINGS[key]) return;
  const slot = $(`[data-contact="${key}"]`);
  slot.textContent = '';
  if (!href) { slot.textContent = SETTINGS[key]; return; }
  const link = document.createElement('a');
  link.href = href;
  link.textContent = SETTINGS[key];
  slot.append(link);
}
fillContact('email', `mailto:${SETTINGS.email}`);
fillContact('phone', WHATSAPP);
fillContact('location');
if (SETTINGS.email) $('[data-email-link]').href = `mailto:${SETTINGS.email}`;

/* ---------- Navigation ---------- */
const nav = $('.nav'), menu = $('#menu'), burger = $('.burger');
function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); }
});
const links = $$('#menu a:not(.btn)');
const targets = links.map(a => $(a.getAttribute('href')));
function onScroll() {
  nav.classList.toggle('stuck', scrollY > 8);
  let current = -1;
  targets.forEach((t, i) => { if (t.getBoundingClientRect().top < innerHeight * .35) current = i; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = links.length - 1;
  links.forEach((a, i) => a.classList.toggle('current', i === current));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Scroll reveal ---------- */
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.remove('wait');
    seen.unobserve(entry.target);
  }), { rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); seen.observe(el); }
  });
}

/* ---------- Project filter and details ---------- */
const projects = $$('.project'), filters = $$('.filters button');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  projects.forEach(p => { p.hidden = button.dataset.filter !== 'all' && p.dataset.cat !== button.dataset.filter; });
  $('#filter-status').textContent = `${projects.filter(p => !p.hidden).length} projects shown`;
}));
const modal = $('#modal');
$$('[data-open]').forEach(button => button.addEventListener('click', () => {
  const card = button.closest('.project');
  modal.dataset.cat = card.dataset.cat;
  $('#modal-cat').textContent = $('.cat', card).textContent;
  $('#modal-title').textContent = $('h3', card).textContent;
  $('#modal-role').textContent = $('.role', card).textContent;
  $('#modal-body').replaceChildren($('template', card).content.cloneNode(true));
  modal.showModal();
}));
$('.close', modal).addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

/* ---------- Music corner ---------- */
const tracks = $$('.tracks button');
tracks.forEach(track => track.addEventListener('click', () => {
  tracks.forEach(t => t.setAttribute('aria-pressed', t === track));
  $('#now-title').textContent = $('span', track).textContent;
  $('#now-si').textContent = track.dataset.si;
  $('#now-credits').textContent = track.dataset.credits;
}));

/* ---------- Contact form ---------- */
const form = $('#contact-form'), toast = $('#toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 7000);
}
$$('[data-service]').forEach(a => a.addEventListener('click', () => {
  form.elements.service.value = a.dataset.service;
  check(form.elements.service);
}));

const messages = {
  name: 'Please enter your name.',
  email: 'Please enter a valid email address, such as name@example.com.',
  service: 'Please choose a service, or "Not sure yet".',
  message: 'Please write a short message.'
};
const fields = Object.keys(messages).map(name => form.elements[name]);
function check(field) {
  const value = field.value.trim();
  const ok = field.name === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) : value !== '';
  field.setAttribute('aria-invalid', !ok);
  $(`#e-${field.name}`).textContent = ok ? '' : messages[field.name];
  return ok;
}
form.noValidate = true;
fields.forEach(f => f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); }));

/* The site has no server: the inquiry opens in the visitor's own WhatsApp or email app, ready to send. */
form.addEventListener('submit', event => {
  event.preventDefault();
  const invalid = fields.filter(f => !check(f));
  if (invalid.length) { invalid[0].focus(); return; }

  const [name, email, service, message] = fields.map(f => f.value.trim());
  const link = document.createElement('a');
  if (event.submitter?.value === 'email') {
    const subject = encodeURIComponent(`Consultation inquiry: ${service}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    link.href = `mailto:${SETTINGS.email}?subject=${subject}&body=${body}`;
    showToast('Your email app should open with the inquiry ready. Press send there to finish.');
  } else {
    const text = encodeURIComponent(`Hello Jayanath, I am ${name}.\nService: ${service}\n\n${message}\n\nEmail: ${email}`);
    link.href = `${WHATSAPP}?text=${text}`;
    link.target = '_blank';
    link.rel = 'noopener';
    showToast('WhatsApp should open with the inquiry ready. Press send there to finish.');
  }
  link.click();
});
