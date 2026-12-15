// ---------- Home: scrolly phone, redaction reveals, media cards ----------
(function () {
  const sl = document.getElementById('home-sp-slide'); if (sl && typeof slideHTML === 'function') sl.innerHTML = slideHTML(0, false);
  const fd = document.getElementById('home-sp-feed'); if (fd && typeof feedHTML === 'function') fd.innerHTML = feedHTML('home');
  const ci = document.getElementById('home-sp-concept'); if (ci) ci.src = SHOTS.n_home_m;
  const mb = document.getElementById('home-mc-brand'); if (mb && typeof slideHTML === 'function') mb.innerHTML = slideHTML(1, false);
  const mw = document.getElementById('home-mc-watch'); if (mw) mw.src = SHOTS.n_home_d;
  const screens = document.querySelectorAll('.sp-screen');
  const steps = [...document.querySelectorAll('.sc-step')];
  if (!steps.length) { window.homeScrollyPick = () => {}; return; }
  let cur = -1, ticking = false;
  function pick() {
    ticking = false;
    const vh = innerHeight, mobile = innerWidth < 900;
    let idx = 0;
    steps.forEach((s, i) => {
      const c = s.querySelector('.sc-card').getBoundingClientRect();
      if (c.height && (mobile ? c.top < vh * 0.72 : c.top < vh * 0.5)) idx = i;
    });
    if (idx === cur) return; cur = idx;
    const k = steps[idx].dataset.s;
    screens.forEach(x => x.classList.toggle('on', x.dataset.s === k));
    steps.forEach((x, i) => x.classList.toggle('on', i === idx));
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(pick); } };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
  window.homeScrollyPick = () => { cur = -1; pick(); };
  pick();
  if ('IntersectionObserver' in window) {
    const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('open'); ro.unobserve(e.target); } }), { threshold: 0.6 });
    document.querySelectorAll('.reveal-rd').forEach(el => ro.observe(el));
  } else { document.querySelectorAll('.reveal-rd').forEach(el => el.classList.add('open')); }
})();
// Fit the slide and feed inside the pinned phone at any size
function fitPhone() {
  document.querySelectorAll('.sp-scale').forEach(box => {
    const w = box.clientWidth; if (!w) return;
    const sl = box.querySelector('.slide'); if (sl) { sl.style.width = '320px'; sl.style.maxWidth = 'none'; sl.style.transform = `scale(${(w * 0.92) / 320})`; sl.style.flex = 'none'; }
    const ig = box.querySelector('.ig'); if (ig) { ig.style.width = '420px'; ig.style.transform = `scale(${w / 420})`; }
  });
}
fitPhone(); window.addEventListener('resize', fitPhone);
if ('ResizeObserver' in window) { const rob = new ResizeObserver(() => fitPhone()); document.querySelectorAll('.sp-scale').forEach(b => rob.observe(b)); }
addEventListener('hashchange', () => setTimeout(() => { fitPhone(); window.homeScrollyPick && window.homeScrollyPick(); }, 30));

// ---------- Home is one screen: no scrolling there ----------
function homeLock() {
  const h = location.hash.replace('#', '');
  document.documentElement.classList.toggle('home-lock', h === '' || h === 'home');
}
addEventListener('hashchange', homeLock); homeLock();

// ---------- Intro: words flip, the last one stays, the curtain lifts ----------
(function () {
  const el = document.getElementById('home-intro'); if (!el) return; document.body.appendChild(el);
  const h = location.hash.replace('#', '');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seen = false; try { seen = sessionStorage.getItem('introSeen') === '1'; } catch (e) {}
  if (seen || reduce || !(h === '' || h === 'home')) { el.remove(); return; }
  try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
  const words = ['ATM', 'Gift', 'First account', 'Creators', 'Campus', 'Playbooks', 'Redesign', 'ORU'];
  const last = 'Regent <b>&times; ACU</b>';
  const win = el.querySelector('.intro-win');
  words.forEach((w, i) => { const s = document.createElement('span'); s.className = 'w'; s.textContent = w; s.style.animationDelay = (0.15 + i * 0.18) + 's'; win.appendChild(s); });
  const f = document.createElement('span'); f.className = 'w last'; f.innerHTML = last; f.style.animationDelay = (0.15 + words.length * 0.18) + 's'; win.appendChild(f);
  document.documentElement.classList.add('intro-on');
  const L = (0.15 + words.length * 0.18 + 0.3 + 0.7) * 1000;
  let done = false;
  function lift() {
    if (done) return; done = true;
    el.classList.add('lift'); document.documentElement.classList.remove('intro-on'); document.documentElement.classList.add('intro-settle');
    setTimeout(() => { el.remove(); document.documentElement.classList.remove('intro-settle'); }, 1100);
  }
  setTimeout(lift, L); el.addEventListener('click', lift);
})();

// ---------- Journey timeline: arrow buttons for mouse users ----------
(function () {
  document.querySelectorAll('.jr-swipe').forEach(t => {
    const nav = document.createElement('div'); nav.className = 'jr-nav';
    nav.innerHTML = '<button type="button" aria-label="Previous">&larr;</button><button type="button" aria-label="Next">&rarr;</button>';
    const [prev, next] = nav.querySelectorAll('button');
    const step = () => (t.firstElementChild ? t.firstElementChild.getBoundingClientRect().width + 14 : 300);
    prev.onclick = () => t.scrollBy({ left: -step(), behavior: 'smooth' });
    next.onclick = () => t.scrollBy({ left: step(), behavior: 'smooth' });
    t.after(nav);
  });
})();
