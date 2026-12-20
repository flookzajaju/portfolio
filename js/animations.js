// Rotate through the portraits without a scroll timeline.
const swap = document.getElementById('swapPhoto');
const portraitImage = swap.querySelector('img');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let photo = 0;
const portraitPaths = [...avatars].sort();
let swapId = 0;
async function showPortrait(step) {
  const token = ++swapId;
  photo = (photo + step + portraitPaths.length) % portraitPaths.length;
  const next = new Image();
  next.src = portraitPaths[photo];
  try { await next.decode(); } catch { return; }
  if (token !== swapId) return;
  portraitImage.src = next.src;
  document.getElementById('photoCount').textContent = '0' + (photo + 1) + ' / 05';
}
// Keep vertical page scrolling available when the gesture starts on a photo.
let touchStart;
let swiped = false;
swap.addEventListener('pointerdown', e => {
  swiped = false;
  if (e.pointerType === 'touch') touchStart = e.clientX;
});
swap.addEventListener('pointercancel', () => { touchStart = undefined; });
swap.addEventListener('pointerup', e => {
  if (touchStart === undefined) return;
  const delta = e.clientX - touchStart;
  touchStart = undefined;
  if (Math.abs(delta) < 40) return;
  swiped = true;
  showPortrait(delta < 0 ? 1 : -1);
});
swap.onclick = e => {
  if (!swiped || e.detail === 0) showPortrait(1);
};
document.getElementById('prevPhoto').onclick = () => showPortrait(-1);
document.getElementById('nextPhoto').onclick = () => showPortrait(1);
document.getElementById('seeWork').onclick = navigateToWork;
document.getElementById('brandHome').onclick = peelToHome;

const gridButton = document.getElementById('gridView');
const listButton = document.getElementById('listView');
const rows = document.getElementById('indexRows');
function changeLayout(list) {
  gridButton.setAttribute('aria-pressed', String(!list));
  listButton.setAttribute('aria-pressed', String(list));
  rows.classList.toggle('compact', list);
  if (!reduced.matches) {
    Array.from(rows.children).forEach((item,i) => item.animate([
      { opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }
    ], {duration: 260, delay: i * 35, fill:'backwards', easing:'ease-out'}));
  }
}
gridButton.onclick = () => changeLayout(false);
listButton.onclick = () => changeLayout(true);

const stack = document.querySelector('.prints');
const stage = document.querySelector('.hero-portrait');
stage.addEventListener('pointermove', e => {
  if (reduced.matches || e.pointerType !== 'mouse') return;
  const box = stage.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width - .5;
  const y = (e.clientY - box.top) / box.height - .5;
  stack.style.rotate = [-y, x, 0, Math.hypot(x,y) * 14 + 'deg'].join(' ');
});
stage.addEventListener('pointerleave', () => stack.style.rotate = '');

if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!reduced.matches && !rows.classList.contains('compact')) {
        entry.target.animate([
          { transform:'translateY(32px) rotate(-2deg)' },
          { transform:'none' }
        ], { duration:550, easing:'cubic-bezier(.2,.9,.24,1)' });
      }
      reveal.unobserve(entry.target);
    }
  });
  for (const card of rows.children) reveal.observe(card);
}
