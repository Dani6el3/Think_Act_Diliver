
// ---------- helpers ----------
function el(tag, cls, html){ const e = document.createElement(tag); if(cls) e.className = cls; if(html!==undefined) e.innerHTML = html; return e; }

// ---------- theme toggle ----------
const themeBtn = document.getElementById('themeToggle');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// ---------- mobile menu ----------
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
navToggle.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  navToggle.setAttribute('aria-expanded','false');
}));

// ---------- reveal on scroll ----------
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(elm => io.observe(elm));
} else { revealEls.forEach(elm => elm.classList.add('in')); }

// ---------- read progress bar ----------
const progressBar = document.getElementById('readProgress');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  progressBar.style.width = scrolled + '%';
});

// ---------- TIMELINE ----------
const tlTrack = document.getElementById('tlTrack');
const tlDetail = document.getElementById('tlDetail');
function renderTimelineDetail(idx){
  const t = TIMELINE[idx];
  tlDetail.innerHTML = `
    <div class="col"><span class="lbl">The Problem</span><p>${t.problem}</p></div>
    <div class="col"><span class="lbl">The Approach</span><p>${t.solution}</p></div>
    <div class="col"><span class="lbl">The Impact</span><p>${t.impact}</p></div>
  `;
}
TIMELINE.forEach((t, i) => {
  const node = el('div', 'tl-node' + (i===0?' active':''));
  node.innerHTML = `<span class="when mono">${t.when}</span><div class="role">${t.role}</div><h4>${t.title}</h4><span class="arrow">→</span>`;
  node.addEventListener('click', () => {
    document.querySelectorAll('.tl-node').forEach(n => n.classList.remove('active'));
    node.classList.add('active');
    renderTimelineDetail(i);
  });
  tlTrack.appendChild(node);
});
renderTimelineDetail(0);

// ---------- PORTFOLIO TABS ----------
const pfTabs = document.getElementById('pfTabs');
const pfPanels = document.getElementById('pfPanels');
const pfKeys = Object.keys(PORTFOLIO);
pfKeys.forEach((key, i) => {
  const btn = el('button', 'tab-btn' + (i===0?' active':''), key);
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('panel-' + i).classList.add('active');
  });
  pfTabs.appendChild(btn);

  const panel = el('div', 'tab-panel' + (i===0?' active':''));
  panel.id = 'panel-' + i;
  PORTFOLIO[key].forEach(([name, meta]) => {
    const isSkill = key === 'Skills';
    const item = el('div', 'pf-item' + (isSkill ? ' skill' : ''));
    item.innerHTML = isSkill ? name : `<h4>${name}</h4>${meta ? `<span>${meta}</span>` : ''}`;
    panel.appendChild(item);
  });
  pfPanels.appendChild(panel);
});

// ---------- PILLARS ACCORDION ----------
const pillarList = document.getElementById('pillarList');
PILLARS.forEach((p, i) => {
  const wrap = el('div', 'pillar' + (i===0?' open':''));
  wrap.innerHTML = `
    <button class="pillar-head">
      <div class="left"><span class="n mono">${p.n}</span><div><h3>${p.title}</h3><span class="sub">${p.sub}</span></div></div>
      <span class="plus">+</span>
    </button>
    <div class="pillar-body">
      <div class="pillar-body-inner">
        <div class="col"><span class="lbl">Why It Matters</span><p>${p.why}</p></div>
        <div class="col"><span class="lbl">How</span><p>${p.how}</p></div>
        <div class="col"><span class="lbl">Who Coordinates</span><p>${p.who}</p></div>
        <div class="col"><span class="lbl">Timeline</span><p>${p.timeline}</p></div>
        <div class="col"><span class="lbl">Expected Outcome</span><p>${p.outcome}</p></div>
      </div>
    </div>
  `;
  wrap.querySelector('.pillar-head').addEventListener('click', () => {
    wrap.classList.toggle('open');
  });
  pillarList.appendChild(wrap);
});

// ---------- score bars animate when visible ----------
const scoreFills = document.querySelectorAll('.score-fill');
if ('IntersectionObserver' in window) {
  const io2 = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.pct + '%';
        io2.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  scoreFills.forEach(f => io2.observe(f));
}

// ---------- SIGNATURE PROJECTS ----------
const projGrid = document.getElementById('projGrid');
PROJECTS.forEach(p => {
  const card = el('div', 'proj-card');
  card.innerHTML = `
    <h3>${p.title}</h3>
    <div class="field"><span class="lbl">Vision</span><p>${p.vision}</p></div>
    <div class="field"><span class="lbl">Objectives</span><p>${p.objectives}</p></div>
    <div class="field"><span class="lbl">Sustainability</span><p>${p.sustainability}</p></div>
  `;
  projGrid.appendChild(card);
});

// ---------- MANIFESTO READER ----------
const toc = document.getElementById('toc');
const chaptersEl = document.getElementById('chapters');
let totalWords = 0;
CHAPTERS.forEach((c, i) => {
  const link = el('a', i===0?'active':'', `${c.n} — ${c.title}`);
  link.href = '#ch-' + c.id;
  toc.appendChild(link);

  const wordCount = c.body.join(' ').split(/\\s+/).length;
  totalWords += wordCount;

  const chap = el('div', 'chapter');
  chap.id = 'ch-' + c.id;
  chap.innerHTML = `
    <span class="chn mono">CHAPTER ${c.n}</span>
    <h3>${c.title}</h3>
    <blockquote>${c.quote}</blockquote>
    ${c.body.map(p => `<p>${p}</p>`).join('')}
  `;
  chaptersEl.appendChild(chap);
});
document.getElementById('readTime').textContent = '~' + Math.max(1, Math.round(totalWords / 200)) + ' MIN READ';

// active chapter highlight on scroll
const chapterEls = document.querySelectorAll('.chapter');
const tocLinks = document.querySelectorAll('.toc a');
if ('IntersectionObserver' in window) {
  const io3 = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = [...chapterEls].indexOf(entry.target);
        tocLinks.forEach(l => l.classList.remove('active'));
        if (tocLinks[idx]) tocLinks[idx].classList.add('active');
      }
    });
  }, { threshold: 0, rootMargin: '-40% 0px -55% 0px' });
  chapterEls.forEach(c => io3.observe(c));
}
