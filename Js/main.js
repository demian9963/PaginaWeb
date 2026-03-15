const toggle = document.getElementById('themeToggle');
const lbl    = document.getElementById('themeLabel');
const html   = document.documentElement;
const saved  = localStorage.getItem('aurelia-theme');

if (saved) {
  html.setAttribute('data-theme', saved);
  lbl.textContent = saved === 'dark' ? 'Modo claro' : 'Modo oscuro';
}

toggle.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  lbl.textContent = next === 'dark' ? 'Modo claro' : 'Modo oscuro';
  localStorage.setItem('aurelia-theme', next);
});
