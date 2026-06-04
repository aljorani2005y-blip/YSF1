const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
const themeBtn = document.getElementById('themeBtn');
const cursorGlow = document.getElementById('cursorGlow');
const filterButtons = document.querySelectorAll('[data-filter]');
const workCards = document.querySelectorAll('.work-card');
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');

document.getElementById('year').textContent = new Date().getFullYear();

menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('light');
  themeBtn.textContent = document.body.classList.contains('light') ? '☀' : '☾';
});

window.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    workCards.forEach(card => {
      card.classList.toggle('hide', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

form.addEventListener('submit', (e) => {
  e.preventDefault();
  note.textContent = 'تم تسجيل رسالتك تجريبياً ✅ اربط النموذج لاحقاً ببريد أو قاعدة بيانات.';
  form.reset();
});
