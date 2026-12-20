const homeTitle = document.title;
const lightbox = document.getElementById('lightbox');
let previousFocus;
function showDialog(dialog) {
  if (dialog.classList.contains('open')) return;
  previousFocus = document.activeElement;
  document.querySelector('.app-shell').inert = true;
  document.body.classList.add('dialog-open');
  dialog.inert = false;
  dialog.classList.add('open');
  (dialog.querySelector('button') || dialog).focus({preventScroll:true});
}
function dismiss(dialog) {
  if (!dialog.classList.contains('open')) return;
  dialog.classList.remove('open');
  dialog.inert = true;
  document.querySelector('.app-shell').inert = false;
  document.body.classList.remove('dialog-open');
  previousFocus?.focus({preventScroll:true});
}
function openProfile() { showDialog(profileModal); }
function closeProfile() { dismiss(profileModal); }
function showWorkList(smooth = true) {
  const list = document.getElementById('homeIndexMode');
  list.focus({preventScroll:true});
  list.scrollIntoView({behavior:smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant'});
}
function openStamps() { location.hash = 'polaroids'; }
function peelToHome() {
  if (location.hash) location.hash = '';
  else window.scrollTo({top:0,behavior:'instant'});
}
let rememberedProject;
function returnToProject() {
  rememberedProject = projects[currentProjectIndex].slug;
  navigateToWork();
}
function renderRoute() {
  const slug = location.hash.slice(1);
  const index = projects.findIndex(p => p.slug === slug);
  dismiss(lightbox);
  closeProfile();
  document.title = homeTitle;
  if (index >= 0) {
    currentProjectIndex = index;
    setView('case');
    renderCaseStudy(index);
  } else if (slug === 'polaroids') {
    setView('stamps');
    renderStamps();
  } else {
    const onHome = currentView === 'home';
    if (!onHome || slug !== 'work') setView('home');
    if (slug === 'work') {
      document.getElementById('navWork').classList.add('active');
      if (rememberedProject) {
        const card = document.querySelector('[data-project="' + rememberedProject + '"]');
        rememberedProject = null;
        card.focus({ preventScroll:true });
        card.scrollIntoView({ block:'center', behavior:'instant' });
      } else {
        showWorkList(onHome && window.scrollY < document.getElementById('hero').offsetHeight);
      }
    }
  }
  const heading = document.querySelector('.view.active h1');
  if (heading && currentView !== 'home') {
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
  }
}
function navigateToWork() {
  if (location.hash === '#work') showWorkList();
  else location.hash = 'work';
}
window.addEventListener('hashchange', () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash === '#work' || (currentView === 'home' && !location.hash)) renderRoute();
  else triggerPageCurl(renderRoute);
});
document.querySelector('.timeline').addEventListener('click', e => {
  if (e.target.closest('a')) closeProfile();
});

async function copyText(value, message) {
  try {
    await navigator.clipboard.writeText(value);
    showToast(message);
  } catch {
    window.prompt(currentLang === 'th' ? 'เลือกและคัดลอกข้อความนี้' : 'Copy this text', value);
  }
}
function copyEmail() {
  copyText('peeraphat.lampoothong@gmail.com', i18n[currentLang].copiedToast);
}
