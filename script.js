// Tema claro/escuro: guarda a preferência no navegador.
const themeButton = document.querySelector('#theme');
const root = document.documentElement;
function applyTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === 'dark';
  themeButton.textContent = dark ? '☀' : '☾';
  themeButton.setAttribute('aria-label', dark ? 'Ativar tema claro' : 'Ativar tema escuro');
  try { localStorage.setItem('portfolio-theme', theme); } catch (error) { /* arquivo local ou bloqueio do navegador */ }
}
let initialTheme = 'light';
try { initialTheme = localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light'; } catch (error) {}
applyTheme(initialTheme);
themeButton.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

// Menu para telas pequenas.
const menu = document.querySelector('#menu');
const menuButton = document.querySelector('#menu-toggle');
function closeMenu() {
  menu.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menu');
  menuButton.textContent = '☰';
}
menuButton.addEventListener('click', () => {
  if (menu.classList.contains('open')) { closeMenu(); return; }
  menu.classList.add('open');
  menuButton.setAttribute('aria-expanded', 'true');
  menuButton.setAttribute('aria-label', 'Fechar menu');
  menuButton.textContent = '×';
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

// Filtro dos projetos: mostra somente as categorias selecionadas.
const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
filters.forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.filter;
  let count = 0;
  filters.forEach(item => {
    item.classList.toggle('selected', item === button);
    item.setAttribute('aria-pressed', String(item === button));
  });
  projects.forEach(project => {
    const visible = selected === 'todos' || project.dataset.category.split(' ').includes(selected);
    project.hidden = !visible;
    if (visible) count++;
  });
  document.querySelector('#filter-status').textContent = `${count} projeto(s) exibido(s).`;
}));

// Indica a seção atual no menu ao rolar a página.
const navLinks = [...menu.querySelectorAll('a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
function updateNavigation() {
  let index = 0;
  for (let i = 1; i < sections.length; i++) {
    if (sections[i].getBoundingClientRect().top <= 145) index = i;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) index = sections.length - 1;
  navLinks.forEach((link, i) => {
    link.classList.toggle('active', i === index);
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, { passive: true });
updateNavigation();
document.querySelector('#print').addEventListener('click', () => window.print());
document.querySelector('#year').textContent = new Date().getFullYear();
