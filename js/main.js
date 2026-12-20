let currentLang = 'th';
let currentView = 'home';
let currentProjectIndex = 0;
let avatarIndex = 0;
let lightboxItems = [];
let lightboxIdx = 0;

const avatars = ['images/profile/avatar-2.jpg', 'images/profile/avatar-1.jpg', 'images/profile/avatar-3.jpg', 'images/profile/avatar-4.jpg', 'images/profile/avatar-5.jpg'];

/* =========================================================================
   3D PAPER PAGE-CURL ENGINE
========================================================================= */
const peelCanvas = document.getElementById('peelCanvas');
const pCtx = peelCanvas.getContext('2d');
let dpr = Math.min(window.devicePixelRatio || 1, 2);
let isPeeling = false;

function resizeCanvas() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  peelCanvas.width = Math.floor(window.innerWidth * dpr);
  peelCanvas.height = Math.floor(window.innerHeight * dpr);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function drawScallopStrip(ctx, x1, y1, x2, y2, nx, ny, offset, color, r) {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
  if (len < 8) return;
  const ux = dx / len, uy = dy / len;
  const step = r * 1.95;
  const count = Math.ceil(len / step) + 2;
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  const bx = nx * (offset - r * 2.2), by = ny * (offset - r * 2.2);
  ctx.moveTo(x1 - ux * step + bx, y1 - uy * step + by);
  ctx.lineTo(x2 + ux * step + bx, y2 + uy * step + by);
  ctx.lineTo(x2 + ux * step + nx * offset, y2 + uy * step + ny * offset);
  ctx.lineTo(x1 - ux * step + nx * offset, y1 - uy * step + ny * offset);
  ctx.closePath();
  ctx.fill();
  for (let i = -1; i < count; i++) {
    ctx.beginPath();
    ctx.arc(x1 + ux * i * step + nx * offset, y1 + uy * i * step + ny * offset, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawCurl(progress, isFull) {
  const W = window.innerWidth, H = window.innerHeight;
  pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  pCtx.clearRect(0, 0, W, H);
  if (progress <= 0.002) return;

  const d = progress * (isFull ? (W + H) * 1.15 : 320);
  const ax = d, ay = 0, bx = 0, by = d;
  const inv = Math.SQRT1_2;

  pCtx.save();
  pCtx.beginPath();
  pCtx.moveTo(0, 0);
  pCtx.lineTo(ax, ay);
  pCtx.lineTo(bx, by);
  pCtx.closePath();
  pCtx.clip();

  pCtx.fillStyle = '#F2F1EC';
  pCtx.fillRect(0, 0, d + 4, d + 4);

  const sr = isFull ? 10 : 6;
  const gap = isFull ? 9 : 5.2;
  drawScallopStrip(pCtx, bx, by, ax, ay, -inv, -inv, gap * 2.4, '#111110', sr);
  drawScallopStrip(pCtx, bx, by, ax, ay, -inv, -inv, gap * 1.3, '#E5391A', sr);
  drawScallopStrip(pCtx, bx, by, ax, ay, -inv, -inv, gap * 0.3, '#E8E6DF', sr);
  pCtx.restore();

  const radius = isFull
    ? Math.min(68, Math.max(22, Math.sin(Math.min(1, progress) * Math.PI) * 72 + 18))
    : Math.min(24, d * 0.28);

  pCtx.save();
  const midX = (ax + bx) * 0.5, midY = (ay + by) * 0.5;
  const len = Math.hypot(ax - bx, ay - by) + 120;
  pCtx.translate(midX, midY);
  pCtx.rotate(-Math.PI / 4);

  const shadow = pCtx.createLinearGradient(0, 0, 0, radius * 1.45);
  shadow.addColorStop(0, 'rgba(17, 17, 16, 0.25)');
  shadow.addColorStop(1, 'rgba(17, 17, 16, 0)');
  pCtx.fillStyle = shadow;
  pCtx.fillRect(-len / 2, 0, len, radius * 1.45);

  const roll = pCtx.createLinearGradient(0, -radius * 1.12, 0, 2);
  roll.addColorStop(0.0, '#E0DED7');
  roll.addColorStop(0.45, '#FFFFFF');
  roll.addColorStop(0.85, '#F2F1EC');
  roll.addColorStop(1.0, '#D4D2CA');
  pCtx.fillStyle = roll;
  pCtx.beginPath();
  pCtx.roundRect(-len / 2, -radius * 1.12, len, radius * 1.14, 14);
  pCtx.fill();
  pCtx.restore();
}


function triggerPageCurl(onMidpoint) {
  if (isPeeling) { onMidpoint(); return; }
  isPeeling = true;
  const start = performance.now();
  const dur = 430;
  let swapped = false;
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function step(now) {
    const raw = Math.min(1, (now - start) / dur);
    if (raw >= 0.48 && !swapped) { swapped = true; onMidpoint(); }
    drawCurl(ease(raw) * 1.14, true);
    if (raw < 1) requestAnimationFrame(step);
    else {
      pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      isPeeling = false;
    }
  }
  requestAnimationFrame(step);
}

function renderIndexList() {
  document.getElementById('indexRows').innerHTML = projects.map(p => `
    <a class="project" href="#${p.slug}" data-project="${p.slug}">
      <div class="proof">
        <div class="project-art">
          <img src="${p.thumb}" alt="" loading="lazy">
        </div>
        <div class="samples" aria-hidden="true">
          ${p.images.filter(im => im.src !== p.thumb).slice(0,2).map(im => `<img loading="lazy" src="${im.src}" alt="">`).join('')}
        </div>
      </div>
      <div class="project-info">
        <h3>${p.title[currentLang]}</h3>
        <p>${p.tag[currentLang]}</p>
      </div>
      <div class="project-stack">${p.stack.slice(0,3).map(label=>`<span>${label}</span>`).join('')}</div>
    </a>
  `).join('');
}

/* =========================================================================
   POLAROID DESK (DRAG, DROP, 3D FLIP, SCATTER & TIDY)
========================================================================= */
let polaroidTopZ = 20;
let polaroidPositions = null;

function getDefaultScatterPositions() {
  return polaroids.map(p => ({ x: p.pos.x, y: p.pos.y, r: p.pos.r }));
}

function getTidyGridPositions() {
  const cols = [6, 37, 68];
  const rows = [5, 53];
  return polaroids.map((_, i) => ({
    x: cols[i % 3],
    y: rows[Math.floor(i / 3)],
    r: 0
  }));
}

function renderStamps() {
  const desk = document.getElementById('polaroidDesk');
  if (!desk) return;
  const d = i18n[currentLang];
  if (!polaroidPositions) polaroidPositions = getDefaultScatterPositions();

  desk.innerHTML = polaroids.map((p, i) => {
    const pos = polaroidPositions[i];
    return `
      <div class="polaroid-card" tabindex="0" aria-label="${p.title[currentLang]}" data-pidx="${i}" style="left:${pos.x}%; top:${pos.y}%; transform:rotate(${pos.r}deg); z-index:${10 + i};">
        <div class="polaroid-inner">
          <div class="polaroid-face polaroid-front">
            <div class="polaroid-photo">
              <img src="${p.src}" alt="" loading="lazy" draggable="false" />
            </div>
            <span class="polaroid-label">${p.title[currentLang]}</span>
          </div>
          <div class="polaroid-face polaroid-back">
            <div>
              <span class="polaroid-date">${p.date?.[currentLang] || ''}</span>
              <h3 class="polaroid-back-title">${p.title[currentLang]}</h3>
              <p class="polaroid-back-note">${p.note[currentLang]}</p>
            </div>
            <div class="polaroid-back-foot">
              <span>${d.flipBackHint}</span>
              <button class="polaroid-zoom-btn text-link" type="button" data-zoom-idx="${i}">${d.zoomPhoto}</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  desk.querySelectorAll('.polaroid-card').forEach(bindPolaroidCard);
}

function bindPolaroidCard(card) {
  const idx = parseInt(card.getAttribute('data-pidx'), 10);
  const desk = document.getElementById('polaroidDesk');

  const zoomBtn = card.querySelector('.polaroid-zoom-btn');
  function flip() {
    zoomBtn.tabIndex = card.classList.toggle('is-flipped') ? 0 : -1;
  }
  zoomBtn.tabIndex = -1;
  card.addEventListener('keydown', e => {
    if (e.target !== card || !['Enter', ' '].includes(e.key)) return;
    e.preventDefault();
    flip();
  });
  if (zoomBtn) {
    zoomBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
    zoomBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const p = polaroids[idx];
      openSingleLightbox(p.src, `${p.title[currentLang]} — ${p.note[currentLang]}`);
    });
  }

  let dragging = false;
  let startX = 0, startY = 0;
  let origLeft = 0, origTop = 0;
  let moved = 0;

  card.addEventListener('pointerdown', (e) => {
    if (getComputedStyle(card).position !== 'absolute') return; // Mobile uses simple tap-to-flip
    if (e.target.closest('.polaroid-zoom-btn')) return;
    dragging = true;
    moved = 0;
    polaroidTopZ += 1;
    card.style.zIndex = String(polaroidTopZ);
    card.classList.add('is-dragging');
    card.setPointerCapture(e.pointerId);

    startX = e.clientX;
    startY = e.clientY;
    origLeft = card.offsetLeft;
    origTop = card.offsetTop;
    card.style.left = `${origLeft}px`;
    card.style.top = `${origTop}px`;
    card.style.transform = `rotate(0deg) scale(1.04)`;
  });

  card.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    moved = Math.hypot(dx, dy);
    const deskRect = desk.getBoundingClientRect();
    const maxLeft = Math.max(0, deskRect.width - card.offsetWidth);
    const maxTop = Math.max(0, deskRect.height - card.offsetHeight);
    const nl = Math.min(maxLeft, Math.max(0, origLeft + dx));
    const nt = Math.min(maxTop, Math.max(0, origTop + dy));
    card.style.left = `${nl}px`;
    card.style.top = `${nt}px`;
  });

  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    card.classList.remove('is-dragging');
    try { card.releasePointerCapture(e.pointerId); } catch (_) {}

    const deskRect = desk.getBoundingClientRect();
    const finalLeftPct = ((parseFloat(card.style.left) || 0) / deskRect.width) * 100;
    const finalTopPct = ((parseFloat(card.style.top) || 0) / deskRect.height) * 100;
    const tilt = polaroidPositions[idx].r;
    polaroidPositions[idx] = { x: finalLeftPct, y: finalTopPct, r: tilt };
    card.style.left = `${finalLeftPct.toFixed(2)}%`;
    card.style.top = `${finalTopPct.toFixed(2)}%`;
    card.style.transform = `rotate(${tilt}deg)`;

    if (moved < 6) {
      flip();
    }
  }

  card.addEventListener('pointerup', endDrag);
  card.addEventListener('pointercancel', endDrag);

  // Mobile tap-to-flip fallback
  card.addEventListener('click', (e) => {
    if (getComputedStyle(card).position === 'absolute') return;
    if (e.target.closest('.polaroid-zoom-btn')) return;
    flip();
  });
}

document.getElementById('deskScatterBtn').addEventListener('click', () => {
  polaroidPositions = polaroids.map((p, i) => ({
    x: Math.max(3, Math.min(69, p.pos.x + (Math.random() * 4 - 2))),
    y: Math.max(4, Math.min(54, p.pos.y + (Math.random() * 2 - 1))),
    r: Math.round(Math.random() * 14 - 7)
  }));
  document.querySelectorAll('#polaroidDesk .polaroid-card').forEach((card, i) => {
    const pos = polaroidPositions[i];
    card.style.left = `${pos.x.toFixed(1)}%`;
    card.style.top = `${pos.y.toFixed(1)}%`;
    card.style.transform = `rotate(${pos.r}deg)`;
  });
});

document.getElementById('deskTidyBtn').addEventListener('click', () => {
  polaroidPositions = getTidyGridPositions();
  document.querySelectorAll('#polaroidDesk .polaroid-card').forEach((card, i) => {
    const pos = polaroidPositions[i];
    card.style.left = `${pos.x}%`;
    card.style.top = `${pos.y}%`;
    card.style.transform = `rotate(0deg)`;
  });
});

document.getElementById('deskFlipResetBtn').addEventListener('click', () => {
  document.querySelectorAll('#polaroidDesk .polaroid-card.is-flipped').forEach(card => {
    card.classList.remove('is-flipped');
    card.querySelector('.polaroid-zoom-btn').tabIndex = -1;
  });
});

/* =========================================================================
   CASE STUDY VIEW
========================================================================= */
let revealObs = null;
function observeReveals() {
  if (revealObs) revealObs.disconnect();
  const els = document.querySelectorAll('.reveal-item');
  if (!('IntersectionObserver' in window)) {
    els.forEach(e => e.classList.add('revealed'));
    return;
  }
  revealObs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('revealed');
        revealObs.unobserve(en.target);
      }
    });
  }, { threshold: 0.08 });
  els.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i * 60, 220)}ms`;
    revealObs.observe(el);
  });
}


function renderCaseStudy(idx) {
  const p = projects[idx];
  const d = i18n[currentLang];

  const nextIdx = (idx + 1) % projects.length;
  const prevIdx = (idx - 1 + projects.length) % projects.length;
  function fillPager(id, target, label) {
    const project = projects[target];
    const link = document.getElementById(id);
    link.href = '#' + project.slug;
    link.innerHTML = `
      <img src="${project.thumb}" alt="" loading="lazy">
      <span>
        <span class="pager-label">
          <svg width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M2 8h16m-6-6 6 6-6 6"/>
          </svg>
          ${label}
        </span>
        <span class="pager-title">${project.title[currentLang]}</span>
      </span>`;
  }
  fillPager('prevProjectBtn', prevIdx, d.prevLabel);
  fillPager('nextProjectBtn', nextIdx, d.nextLabel);

  document.title = p.title[currentLang] + ' | Peeraphat Lampoothong';
  const th = currentLang === 'th';
  const linksHtml = `<div class="case-links">
    ${p.links.map(l => `<a class="text-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${th && l.label.startsWith('Website') ? 'เปิดเว็บไซต์' : l.label}</a>`).join('')}
    <button type="button" class="text-link" id="shareProject">${th ? 'คัดลอกลิงก์' : 'Copy link'}</button>
  </div>`;
  const galleryHtml = p.images.map((im, i) => `
    <figure class="gallery-item reveal-item ${im.wide ? 'wide' : ''}">
      <button type="button" class="gallery-frame ${im.portrait ? 'portrait' : ''}" onclick="openProjectLightbox(${idx}, ${i})">
        <img src="${im.src}" alt="${im.cap[currentLang]}" loading="${i === 0 || p.slug === 'iconnex-thailand' ? 'eager' : 'lazy'}" />
      </button>
      <figcaption class="gallery-cap">${im.cap[currentLang]}</figcaption>
    </figure>
  `).join('');

  document.getElementById('caseContent').innerHTML = `
    <div class="case-head">
      <h1 class="case-title">${p.title[currentLang]}</h1>
      <p class="case-lead">${p.short[currentLang]}</p>
      <div class="case-meta-grid">
        <div><div class="meta-block-label">${d.roleLabel}</div><div class="meta-block-val">${p.role[currentLang]}</div></div>
        <div><div class="meta-block-label">${d.periodLabel}</div><div class="meta-block-val">${p.period}</div></div>
        <div><div class="meta-block-label">${d.typeLabel}</div><div class="meta-block-val">${p.tag[currentLang]}</div></div>
      </div>
      <p class="project-tools">${p.stack.join(', ')}</p>
      ${linksHtml}
    </div>
    <div class="gallery-grid">${galleryHtml}</div>
    <section class="deck">
      <h2>${d.builtTitle}</h2>
      ${renderArchitecture(p.slug, currentLang)}
      ${p.built[currentLang].map((t, i) => `
        <details${i === 0 ? ' open' : ''}>
          <summary>${p.headings[currentLang][i]}</summary>
          <p>${t}</p>
        </details>`).join('')}
    </section>
  `;
  document.getElementById('shareProject').onclick = () =>
    copyText(location.href, th ? 'คัดลอกลิงก์แล้ว' : 'Project link copied');
  observeReveals();
}

/* =========================================================================
   NAVIGATION & VIEWS
========================================================================= */
function setView(name) {
  currentView = name;
  document.getElementById('viewHome').classList.toggle('active', name === 'home');
  document.getElementById('viewStamps').classList.toggle('active', name === 'stamps');
  document.getElementById('viewCase').classList.toggle('active', name === 'case');
  document.getElementById('navWork').classList.toggle('active', location.hash === '#work' || name === 'case');
  document.getElementById('navStamps').classList.toggle('active', name === 'stamps');
  window.scrollTo({ top: 0, behavior: 'instant' });
}


/* =========================================================================
   ABOUT MODAL, LIGHTBOX, I18N, EVENTS
========================================================================= */
const profileModal = document.getElementById('profileModal');
document.getElementById('navAbout').addEventListener('click', openProfile);
document.getElementById('openAboutTileBtn').addEventListener('click', openProfile);

document.getElementById('closeProfileBtn').addEventListener('click', closeProfile);
profileModal.addEventListener('click', (e) => { if (e.target === profileModal) closeProfile(); });

document.getElementById('modalAvatarBtn').addEventListener('click', () => {
  avatarIndex = (avatarIndex + 1) % avatars.length;
  document.getElementById('modalAvatarImg').src = avatars[avatarIndex];
});

function showLightbox(index) {
  if (!lightboxItems.length) return;
  lightboxIdx = (index + lightboxItems.length) % lightboxItems.length;
  document.getElementById('lightboxImg').src = lightboxItems[lightboxIdx].src;
  document.getElementById('lightboxCap').textContent = lightboxItems[lightboxIdx].cap;
  showDialog(lightbox);
}
function openProjectLightbox(projIdx, imgIdx) {
  lightboxItems = projects[projIdx].images.map(im => ({ src: im.src, cap: im.cap[currentLang] }));
  showLightbox(imgIdx);
}
function openSingleLightbox(src, cap) {
  lightboxItems = [{ src, cap }];
  showLightbox(0);
}
document.getElementById('lightbox').addEventListener('click', function () { dismiss(lightbox); });

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._tt);
  window._tt = setTimeout(() => t.classList.remove('show'), 2200);
}

function applyTranslations() {
  const d = i18n[currentLang];
  document.documentElement.lang = currentLang;
  document.getElementById('langToggleBtn').textContent = currentLang === 'th' ? 'EN' : 'TH';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (d[k]) el.textContent = d[k];
  });
  renderIndexList();
  if (currentView === 'stamps') renderStamps();
  if (currentView === 'case') renderCaseStudy(currentProjectIndex);
}

document.getElementById('langToggleBtn').addEventListener('click', () => {
  currentLang = currentLang === 'th' ? 'en' : 'th';
  applyTranslations();
});
document.getElementById('backWork').addEventListener('click', returnToProject);
document.getElementById('navWork').addEventListener('click', navigateToWork);
document.getElementById('navStamps').addEventListener('click', openStamps);
document.getElementById('openStampsTileBtn').addEventListener('click', openStamps);
document.getElementById('copyEmailBtn').addEventListener('click', copyEmail);
document.getElementById('modalCopyEmailBtn').addEventListener('click', copyEmail);
document.querySelectorAll('.js-peel-back').forEach(b => b.addEventListener('click', peelToHome));

document.addEventListener('keydown', (e) => {
  const lb = document.getElementById('lightbox');
  if (lb.classList.contains('open')) {
    if (e.key === 'Escape') dismiss(lb);
    else if (e.key === 'ArrowRight') showLightbox(lightboxIdx + 1);
    else if (e.key === 'ArrowLeft') showLightbox(lightboxIdx - 1);
  } else if (profileModal.classList.contains('open')) {
    if (e.key === 'Escape') closeProfile();
  } else if (e.key === 'Escape' && currentView !== 'home') {
    peelToHome();
  }
});

// Boot
applyTranslations();
if (location.hash) renderRoute();
