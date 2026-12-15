// ---------- Regent Watch: Austin-David's work, one page ----------
const TOUR_PAGES = [
  ['Home', 'regent.bank', [['askregent', 'Regent\'s purpose leads the home page. "Ask Regent" and "Talk to a person" sit on every page.'], ['values', 'Regent\'s values, shown as things you can actually use: real people, plain fees, same-day debit cards, giving.'], ['steps1', 'How opening works: three steps, one sitting. A receipt fills in as you go.'], ['steps3', 'Step 3: add your first deposit. Simple Checking opens with $25.'], ['accounts', 'Five personal accounts, one line each.'], ['side', 'Pick your side of the bank: personal or business.'], ['person', 'Show you care: when you need help, a person picks up.'], ['give', 'Go above and beyond: banking that leaves room to give.']]],
  ['Students · ORU', 'regent.bank/students/oru', [['students', 'Banking for ORU. The campus page every QR code, ambassador link, and creator link leads to.'], ['students_quiz', 'A five-question student account finder.']]],
  ['First-time', 'regent.bank/first-time', [['firsttime', 'Your first account, made simple: five plain questions, no sign-up.'], ['firsttime_band', '"New to banking? Start here," right on the home page.']]],
  ['Personal', 'regent.bank/personal', [['personal', 'Personal banking, side by side.'], ['personal_table', 'Every personal account in one table: cost, what it takes to open, who it\'s for.']]],
  ['Business', 'regent.bank/business', [['business', 'Meet your local banker, by city.'], ['business_table', 'Every business account, one table.']]],
  ['Digital', 'regent.bank/digital', [['digital', 'Your bank, wherever you are.'], ['digital_tour', 'Seven things you\'ll use every week, each with a friendly error and empty state.']]],
  ['Help', 'regent.bank/help', [['help', 'How can we help today? Search first.'], ['help_answers', 'Answers in plain words, grouped by topic.']]],
  ['About', 'regent.bank/about', [['about', 'Regent\'s purpose, vision, and story since 1898.'], ['about_story', 'From one town to eight cities: the timeline.']]]
];
const BA = [
  ['home_d','Home','A referral promo fills the first screen, and a cookie pop-up covers a third of it.','Regent\'s purpose leads, with one clear headline and two actions. The cookie choice is a small note with equal buttons.'],
  ['business_d','Business','Three generic tiles, then a wall of awards.','A local banker for your city comes first, then every business account in one table.'],
  ['personal_d','Checking','A stock photo and one button. Comparing accounts means opening separate pages.','All six personal accounts side by side, with a "Help me choose" quiz for anyone unsure.'],
  ['open_d','Open: pick','A separate site with its own look, long product cards, and a dated rate.','The same site, five named steps, and a receipt that fills in as you go. Rates stay placeholders until Regent confirms them.'],
  ['openinfo_d','Open: your info','Six empty fields with no hint of what comes next.','Plain hints on each field, friendly errors, and "Save and finish later."'],
  ['refer_d','Refer a friend','The referral page opens with a long form that asks for the last 4 of your SSN.','A ticket you tear off and share, with the offer terms in plain words.'],
  ['app_d','Get the app','The app store links sit at the very bottom of the footer.','A section of its own, with store buttons and a code to scan from a computer.'],
  ['home_m','Phone: home','The holiday alert and two bars fill the top of the first screen before the logo.','Purpose, headline, and "Open an account" all fit on the first screen.'],
  ['menu_m','Phone: menu','Four broad headings that each hide another list.','Every destination named with a one-line description, including First-time bankers and Students.'],
  ['open_m','Phone: open','The logo failed to load, and the page switches to a different font and style.','The same brand as the site, a receipt summary on top, and big tap targets.']
];
const SPOTS = [
  ['home_d','Cookie consent','A pop-up covers a third of the first screen. The big button says Accept; opting out is small text.','A small note in the corner with equal "Reject all" and "Accept all" buttons. The page stays usable.'],
  ['home_m','First phone screen','The holiday alert, contact bar, and FDIC bar take about 38% of the screen before the logo.','One slim FDIC bar, then the header. The main action fits on screen.'],
  ['open_m','Signup logo','In the Nov 25 test, the logo image on open.regent.bank failed to load and showed its alt text.','The same header, type, and colors as every other page.'],
  ['openinfo_d','Signup form','Six empty fields and no sense of what comes next.','A receipt fills in as you type, beside five named steps and plain hints.'],
  ['empty','App empty states','"No available cards," with no next step.','Says what will show up here and gives one clear action: "Activate my card."']
];
const chipsHTML = (items, on) => items.map((t, i) => `<button type="button" class="${i === on ? 'on' : ''}" data-i="${i}">${t}</button>`).join('');
function wireChips(el, fn) { el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; el.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); fn(+b.dataset.i); }); }

// hero
const heroImg = document.getElementById('rw-hero-img'); if (heroImg) heroImg.src = SHOTS.n_home_d;

// tour viewer
const tChips = document.getElementById('tour-chips');
if (tChips) {
  const track = document.getElementById('tour-track'), cap = document.getElementById('tour-cap'), cnt = document.getElementById('tour-count');
  let page = 0, idx = 0;
  const show = () => { const shots = TOUR_PAGES[page][2]; cnt.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(shots.length).padStart(2, '0')}`; cap.textContent = shots[idx][1]; };
  const load = p => { page = p; idx = 0; const [, url, shots] = TOUR_PAGES[p]; document.getElementById('tour-url').textContent = url;
    track.innerHTML = shots.map(([k]) => `<div class="v-slide"><img src="${TOUR[k]}" alt="" loading="lazy"></div>`).join(''); track.scrollLeft = 0; show(); };
  track.addEventListener('scroll', () => { const i = Math.round(track.scrollLeft / track.clientWidth); if (i !== idx) { idx = i; show(); } }, { passive: true });
  const go = d => { const n = TOUR_PAGES[page][2].length; idx = Math.max(0, Math.min(n - 1, idx + d)); track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' }); show(); };
  document.getElementById('tour-prev').onclick = () => go(-1); document.getElementById('tour-next').onclick = () => go(1);
  tChips.innerHTML = chipsHTML(TOUR_PAGES.map(p => p[0]), 0); wireChips(tChips, load); load(0);
}

// soft crossfade when a viewer changes image
function fadeSwap(el, fn) { if (!el) return fn(); el.classList.add('swap-fade', 'out'); setTimeout(() => { fn(); requestAnimationFrame(() => el.classList.remove('out')); }, 180); }
// before/after viewer
const bChips = document.getElementById('ba-chips');
if (bChips) {
  const fr = document.getElementById('ba-frame'), rg = document.getElementById('ba-range');
  const load = i => { const [k, , t, c] = BA[i];
    document.getElementById('ba-old').src = SHOTS['o_' + k]; document.getElementById('ba-newimg').src = SHOTS['n_' + k];
    fr.classList.toggle('m', k.endsWith('_m')); rg.value = 50; fr.style.setProperty('--p', 50);
    document.getElementById('ba-notes').innerHTML = `<dt class="t">Today</dt><dd>${t}</dd><dt class="c">Concept</dt><dd>${c}</dd>`; };
  rg.addEventListener('input', () => fr.style.setProperty('--p', rg.value));
  bChips.innerHTML = chipsHTML(BA.map(b => b[1]), 0); wireChips(bChips, i => fadeSwap(fr, () => load(i))); load(0);
}

// phone row
const pr = document.getElementById('phone-gallery');
if (pr) pr.innerHTML = [['home_m','Home'],['menu_m','Menu'],['open_m','Open an account'],['empty','Your card']].map(([k, t]) => `<figure class="shot-fig phone-fig"><img src="${SHOTS['n_' + k]}" alt="Concept: ${t} on a phone" loading="lazy"><figcaption>${t}</figcaption></figure>`).join('');

// spotlights
const sChips = document.getElementById('spot-chips');
if (sChips) {
  let cur = 0, v = 't';
  const show = () => { const [k, , t, c] = SPOTS[cur]; document.getElementById('spot-img').src = SHOTS[(v === 't' ? 'o_' : 'n_') + k];
    document.getElementById('spot-text').innerHTML = v === 't' ? `<strong style="color:#C2410C">Today.</strong> ${t}` : `<strong style="color:#2E7D52">Concept.</strong> ${c}`; };
  sChips.innerHTML = chipsHTML(SPOTS.map(s => s[1]), 0); wireChips(sChips, i => { cur = i; fadeSwap(document.querySelector('.spot-img'), show); });
  document.getElementById('spot-seg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; v = b.dataset.v;
    document.querySelectorAll('#spot-seg button').forEach(x => x.classList.toggle('on', x === b)); fadeSwap(document.querySelector('.spot-img'), show); });
  show();
}
