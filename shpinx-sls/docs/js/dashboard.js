// Sidebar toggle
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebarOverlay');

function openSidebar() {
  sidebar.classList.add('open');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

if (menuBtn) {
  menuBtn.addEventListener('click', openSidebar);
}
if (overlay) {
  overlay.addEventListener('click', closeSidebar);
}

// Exams & Grades submenu toggle
const examsBtn = document.getElementById('examsGradesBtn');
const examsSubmenu = document.getElementById('examsSubmenu');

if (examsBtn && examsSubmenu) {
  examsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    examsBtn.classList.toggle('open');
    examsSubmenu.classList.toggle('open');
  });
}

// Tabs
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));

    tab.classList.add('active');
    const target = tab.getAttribute('data-tab');
    const pane = document.getElementById('tab-' + target);
    if (pane) pane.classList.add('active');
  });
});
