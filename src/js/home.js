// ---------- Home: scrolly phone, redaction reveals, media cards ----------
(function () {
  const sl = document.getElementById('home-sp-slide'); if (sl && typeof slideHTML === 'function') sl.innerHTML = slideHTML(0, false);
  const fd = document.getElementById('home-sp-feed'); if (fd && typeof feedHTML === 'function') fd.innerHTML = feedHTML('home');
  const ci = document.getElementById('home-sp-concept'); if (ci) ci.src = SHOTS.n_home_m;
  const mb = document.getElementById('home-mc-brand'); if (mb && typeof slideHTML === 'function') mb.innerHTML = slideHTML(1, false);
  const mw = document.getElementById('home-mc-watch'); if (mw) mw.src = SHOTS.n_home_d;
  const screens = document.querySelectorAll('.sp-screen');
  const steps = [...document.querySelectorAll('.sc-step')];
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
