// ---------- Brand and Creative: Lillia's designs, rebuilt live ----------
const EPISODES = [
  { tab: 'Means', title: 'Is your budget <em>split-brained</em>?', ep: 'Money in 60 seconds, episode 1',
    txt: 'Saving $100 on Monday and spending $150 by Friday is split-brain budgeting. Try 50/30/20: 50% to needs, 30% to fun, 20% to savings before you spend a dollar.',
    tryThis: 'Set an automatic transfer to savings on payday.', flag: '',
    beats: [['Hook, 0 to 5s', 'On screen: "Is your budget split-brained?" Creator holds an iced coffee and a phone showing a low balance. "Payday hits Friday. By Wednesday it\'s gone. Sound familiar?"'],
            ['Lesson, 5 to 40s', '"Try the 50/30/20 rule. Half your paycheck covers needs. Thirty percent is for fun. Twenty percent goes to savings before you spend a single dollar. Living within your means isn\'t about cutting out fun. It\'s about giving every dollar a job."'],
            ['Action, 40 to 52s', '"Set up an automatic transfer to savings on payday. If you never see it, you never spend it."'],
            ['Close, 52 to 60s', 'Link and QR on screen. "Open an account and you get $200 when you join." <span class="ph">[CONFIRM CURRENT TERMS]</span> End card: #ad, Member FDIC, <span class="ph">[TERMS LINK]</span>.']],
    vcap: '#ad Paid partnership with Regent Bank. Payday on Friday, gone by Wednesday? Try 50/30/20: 50% to needs, 30% to fun, 20% to savings before you spend. Step one: set an automatic transfer on payday. Link in bio.',
    scap: '#ad Paid partnership with Regent Bank. The 50/30/20 rule, in one slide. Go check out my video for more info.', cut: '' },
  { tab: 'Wants', title: 'Need it or <em>want</em> it?', ep: 'Money in 60 seconds, episode 2',
    txt: 'Shopping apps are built to get you buying in a few taps. Needs are rent, groceries, gas. Wants are the third hoodie and the subscription you forgot. Pause 48 hours: cart it, close the app, wait two days.',
    tryThis: 'Audit your banking feed today. Cancel subscriptions you haven\'t used this month.', flag: '',
    beats: [['Hook, 0 to 5s', 'On screen: "Need it vs. want it?" Rapid cuts of sale notifications; the creator swipes them away.'],
            ['Lesson, 5 to 40s', '"Shopping apps are built to get you buying in a few taps. A need is rent, groceries, gas. A want is a third hoodie or a subscription you forgot. Try the 48 hour pause: put it in the cart, close the app, wait two days. Still want it, and it fits your fun budget? Buy it."'],
            ['Action, 40 to 52s', '"Look through your banking feed today and cancel any subscription you haven\'t used this month."'],
            ['Close, 52 to 60s', 'Link and QR on screen. End card with #ad, Member FDIC, <span class="ph">[TERMS LINK]</span>.']],
    vcap: '#ad Paid partnership with Regent Bank. Cart it, close the app, wait 48 hours. Still want it, and it fits your fun budget? Buy it. Then check your banking feed and cancel what you forgot you were paying for.',
    scap: '#ad Paid partnership with Regent Bank. The 48 hour pause, in one slide. Go check out my video for more info.', cut: '' },
  { tab: 'Debt', title: 'The <em>minimum</em> payment trap.', ep: 'Money in 60 seconds, episode 3',
    txt: 'Paying only the minimum lets interest pile up. Treat your credit card like a debit card: if the cash isn\'t in checking, don\'t swipe it.',
    tryThis: 'Turn on autopay for your full statement balance.', flag: '[Sourced stat, confirm]',
    beats: [['Hook, 0 to 5s', 'On screen: "The minimum payment trap." The creator sketches a small purchase growing on a clear board.'],
            ['Lesson, 5 to 40s', '"Paying only the minimum lets interest pile up. Treat your credit card like a debit card: if the cash isn\'t in your checking account, don\'t swipe." <span class="ph">[SOURCED STAT, CONFIRM]</span>'],
            ['Action, 40 to 52s', '"Turn on autopay for your full statement balance."'],
            ['Close, 52 to 60s', 'Link and QR on screen. End card with #ad, Member FDIC, <span class="ph">[TERMS LINK]</span>.']],
    vcap: '#ad Paid partnership with Regent Bank. Treat your credit card like a debit card: if the cash isn\'t in your checking account, don\'t swipe it. Turn on autopay for your full statement balance. <span class="ph">[SOURCED STAT, CONFIRM]</span>',
    scap: '#ad Paid partnership with Regent Bank. The minimum payment trap, in one slide. Go check out my video for more info.',
    cut: 'Cut from the first draft: the unsourced 62% figure and the claim that interest "doubles the price."' },
  { tab: 'Growth', title: 'Hype vs. <em>real</em> growth.', ep: 'Money in 60 seconds, episode 4',
    txt: 'Viral get-rich-quick plays are a gamble. Steady habits beat hype. Start small, stay consistent, and let time do the work.',
    tryThis: 'Pick one steady monthly habit and automate it.', flag: '[X.XX% APY, Regent to confirm] [Compliance review: no investment advice]',
    beats: [['Hook, 0 to 5s', 'On screen: "Hype vs. real growth." The creator swipes away a viral meme to reveal a steady chart.'],
            ['Lesson, 5 to 40s', '"Viral get-rich-quick plays are a gamble. Steady habits beat hype. Start small, stay consistent, and let time do the work."'],
            ['Action, 40 to 52s', '"Automate one monthly transfer into savings." <span class="ph">[X.XX% APY, REGENT TO CONFIRM]</span>'],
            ['Close, 52 to 60s', 'Link and QR on screen. End card with #ad, Member FDIC, <span class="ph">[TERMS LINK]</span>.']],
    vcap: '#ad Paid partnership with Regent Bank. Viral get-rich-quick plays are a gamble. Steady habits win: automate one monthly transfer to savings. <span class="ph">[X.XX% APY, REGENT TO CONFIRM]</span>',
    scap: '#ad Paid partnership with Regent Bank. Hype vs. steady growth, in one slide. Go check out my video for more info.',
    cut: 'Cut from the first draft: index fund advice and an unsourced 75% figure. Regent can\'t present investment advice, and investments aren\'t FDIC insured. <span class="ph">[COMPLIANCE REVIEW]</span>' },
  { tab: 'Give', title: 'Automate your <em>impact</em>.', ep: 'Money in 60 seconds, episode 5',
    txt: 'Money is also stewardship. Round-ups turn spare change into savings or giving, one purchase at a time.',
    tryThis: 'Check your banking app for round-up savings.', flag: '[Confirm Regent offers round-ups before this episode runs]',
    beats: [['Hook, 0 to 5s', 'On screen: "Automate your impact." The creator taps a round-up feature in a banking app.'],
            ['Lesson, 5 to 40s', '"Money is also about stewardship. Round-ups can turn spare change into savings or giving, one purchase at a time."'],
            ['Action, 40 to 52s', '"Check your banking app for round-ups."'],
            ['Close, 52 to 60s', 'Link and QR on screen. End card with #ad, Member FDIC, <span class="ph">[TERMS LINK]</span>.']],
    vcap: '#ad Paid partnership with Regent Bank. Money is more than what you keep. Round-ups can turn spare change into savings or giving, one purchase at a time. Check your banking app.',
    scap: '#ad Paid partnership with Regent Bank. Automating your giving, in one slide. Go check out my video for more info.',
    cut: 'Cut from the first draft: an unsourced 75% figure. <span class="ph">[CONFIRM REGENT OFFERS ROUND-UPS BEFORE THIS EPISODE RUNS]</span>' },
  { tab: 'Start', title: 'Ready to <em>start</em>?', ep: 'Start', start: true,
    txt: 'Open an account with my link. $200 when you join. $100 when you refer. [Confirm current terms]', tryThis: '', flag: '' }
];

function slideHTML(i, interactive) {
  const e = EPISODES[i];
  const tabs = EPISODES.map((t, j) =>
    `<button type="button" class="${j === i ? 'on' : ''}" data-ep="${j}" ${interactive ? '' : 'tabindex="-1"'} aria-label="${t.tab}">${j < 5 ? (j + 1) + ' ' : ''}${t.tab}</button>`).join('');
  const body = e.start
    ? `<p class="txt" style="font-size:13px">${e.txt}</p><div style="margin-top:auto;display:flex;gap:10px;align-items:center"><div class="qrbox">[REFER LIVE QR]</div><span style="font-size:10px;line-height:1.4">Member FDIC.<br>Terms at [Terms link].</span></div>`
    : `<p class="txt">${e.txt}</p>${e.flag ? `<div class="flag">${e.flag}</div>` : ''}<div class="try"><span>Try this</span>${e.tryThis}</div>`;
  return `<div class="slide" role="img" aria-label="Rundown slide: ${e.tab}">
    <div class="top"><span class="ad">#AD</span><span class="pp">Paid partnership with Regent Bank</span></div>
    <div class="paper"><div class="inner"><span class="ep">${e.ep}</span><h5>${e.title}</h5>${body}</div><div class="tabs">${tabs}</div></div>
    <span class="swipe">Swipe → [@creator]</span></div>`;
}

// Episode explorer on the creator page
const pick = document.getElementById('ep-pick');
function showEp(i) {
  const e = EPISODES[i];
  document.getElementById('ep-slide').innerHTML = slideHTML(i, true);
  if (pick) pick.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === i));
  const beats = document.getElementById('ep-beats');
  if (e.start) {
    beats.innerHTML = `<div class="beat"><span class="t">The end card</span><p>The last slide in the pinned folder: the creator's Refer Live link and QR code, the offer, Member FDIC, and the terms link.</p></div>`;
    document.getElementById('ep-vcap').innerHTML = 'Posted with the pinned folder. See the folder caption below.';
    document.getElementById('ep-scap').innerHTML = '#ad Paid partnership with Regent Bank. Open an account with my link: $200 when you join, $100 when you refer. <span class="ph">[CONFIRM CURRENT TERMS]</span>';
    document.getElementById('ep-cut').innerHTML = '';
  } else {
    beats.innerHTML = e.beats.map(([t, p]) => `<div class="beat"><span class="t">${t}</span><p>${p}</p></div>`).join('');
    document.getElementById('ep-vcap').innerHTML = e.vcap;
    document.getElementById('ep-scap').innerHTML = e.scap;
    document.getElementById('ep-cut').innerHTML = e.cut ? `<strong>Edited for compliance:</strong> ${e.cut}` : '';
  }
}
if (pick) {
  pick.innerHTML = EPISODES.map((e, i) => `<button type="button" data-ep="${i}">${i < 5 ? 'Ep ' + (i + 1) + ' · ' : ''}${e.tab}</button>`).join('');
  pick.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) showEp(+b.dataset.ep); });
  document.getElementById('ep-slide').addEventListener('click', ev => { const b = ev.target.closest('button[data-ep]'); if (b) showEp(+b.dataset.ep); });
  showEp(0);
}

// Gallery: all six slides
const gs = document.getElementById('gallery-slides');
if (gs) gs.innerHTML = EPISODES.map((e, i) => `<div>${slideHTML(i, false)}<p class="mock-note">${i < 5 ? (i + 1) + ' ' : ''}${e.tab}</p></div>`).join('');

// ORU campus feed
const ICON = {
  pin: '<path d="M12 21s-6-5.5-6-10a6 6 0 1 1 12 0c0 4.5-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',
  people: '<circle cx="9" cy="9" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 19c0-3 3-5 6-5s6 2 6 5M15 15c3 0 6 1.5 6 4"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  q: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'
};
const HL = [['pin', 'Find the ATM'], ['card', 'Open an account'], ['people', 'Dorm challenge'], ['cal', 'Info sessions'], ['q', 'Q&A'], ['play', 'Money in 60'], ['star', '[Mascot]']];
const TILES = [
  { cls: 'pano photo', html: '<span class="lbl">ORU photo across three tiles · permission required</span><span class="h">Move in to commencement.<span>This is ORU.</span></span>',
    t: 'Strip post · first three tiles', cap: 'No caption, by design. The first strip is only about ORU.', warn: 'Needs a real ORU photo with written permission and student releases.' },
  { bg: '#13245A', html: '<span class="lbl">New on campus</span><span class="h">Your ATM is here.</span><span class="s">[Building name], [floor]. Member FDIC.</span>',
    t: 'Tile · your ATM is here', cap: 'New on campus: your Regent ATM is at [Building name], [floor]. Come see it, try it, and tell us what you think. Member FDIC. [CONFIRM ATM FEE AND NETWORK TERMS]' },
  { cls: 'photo', html: '<span class="ph-lbl">Photo slot<br>Real ORU student at the ATM<br>Release required</span>',
    t: 'Photo · student at the ATM', cap: 'First time at a campus ATM? Card in, PIN, done. Not sure how something works? Ask us in the comments or find us at [Building name] on [Date].', warn: 'Swap in a real ORU student with a signed release.' },
  { bg: '#B89547', html: '<span class="lbl">Dorm challenge</span><span class="h" style="color:#13245A">[Dorm] vs. [Dorm].</span><span class="s" style="color:#13245A">Most referrals wins [$ AMOUNT]. Official rules required. Member FDIC.</span>',
    t: 'Tile · dorm challenge', cap: '[Dorm] vs. [Dorm]. Refer friends to Regent, and the dorm with the most referrals wins [$ AMOUNT]. Friends who join get $200 and you get $100. [CONFIRM CURRENT TERMS] Official rules: [Rules link]. Member FDIC.', warn: 'Compliance review: official rules and a no purchase necessary entry method.' },
  { bg: '#9CC1EA', html: '<span class="lbl" style="color:#13245A">Info session</span><span class="h" style="color:#13245A">Show up. Get [$ amount] in a new savings account.</span><span class="s" style="color:#13245A">[Confirm terms and X.XX% APY] Member FDIC.</span>',
    t: 'Tile · info session', cap: 'Come to a Regent info session on [Date] at [Location]. Attend and we\'ll deposit [$ AMOUNT] into a new savings account for you. [CONFIRM TERMS AND X.XX% APY] Member FDIC.', warn: 'Offer is a placeholder until Regent confirms.' },
  { cls: 'photo', html: '<span class="ph-lbl">Photo slot<br>Ask a Student<br>Real photo, releases</span>',
    t: 'Photo · Ask a Student', cap: 'We\'re asking students if they would save or splurge. Find us on campus this week and give us your answer on camera. Part 1 drops [Date].', warn: 'The stand-in photo in the draft may be AI generated, so it\'s replaced with a slot. Use a real, cleared photo.' },
  { cls: 'photo', html: '<span class="ph-lbl">Photo slot<br>[Mascot] at game day<br>ORU permission</span>',
    t: 'Photo · mascot, game day', cap: 'Game day at [Campus Name]. Regent will be at [Event] on [Date] with the info table. Come say hi.', warn: 'Mascot photo needs ORU permission.' }
];
function feedHTML(n) {
  return `<div class="ig">
    <div class="ig-head"><div class="ig-av">ORU</div><div><div class="ig-name">[CAMPUS ACCOUNT HANDLE]</div><div class="ig-bio">Oral Roberts University · with Regent Bank · Member FDIC</div></div></div>
    <div class="hl">${HL.map(([i, l]) => `<div><i><svg viewBox="0 0 24 24">${ICON[i]}</svg></i>${l}</div>`).join('')}</div>
    <div class="grid9">${TILES.map((t, i) => `<button type="button" class="tile ${t.cls || ''}" data-tile="${i}" style="${t.bg ? 'background:' + t.bg : ''}">${t.html}</button>`).join('')}</div>
    <div class="ig-cap" id="igcap-${n}"><span class="t">Tap a tile</span>Each tile shows its caption here.</div></div>`;
}
document.querySelectorAll('.ig-mount').forEach(m => {
  const n = m.dataset.feed; m.innerHTML = feedHTML(n);
  m.addEventListener('click', ev => {
    const b = ev.target.closest('.tile'); if (!b) return;
    m.querySelectorAll('.tile').forEach(x => x.classList.toggle('on', x === b));
    const t = TILES[+b.dataset.tile];
    document.getElementById('igcap-' + n).innerHTML = `<span class="t">${t.t}</span>${t.cap}${t.warn ? `<span class="warn">${t.warn}</span>` : ''}`;
  });
});

// Gallery captions
const gc = document.getElementById('gallery-caps');
if (gc) gc.innerHTML =
  TILES.map(t => `<div class="capcard"><span class="t">Campus · ${t.t}</span>${t.cap}</div>`).join('') +
  EPISODES.slice(0, 5).map((e, i) => `<div class="capcard"><span class="t">Creator · episode ${i + 1} video</span>${e.vcap}</div><div class="capcard"><span class="t">Creator · episode ${i + 1} rundown slide</span>${e.scap}</div>`).join('');

// Story frames from Lillia's story ideas
const STORIES = [
  { k: 'Countdown', bg: 'linear-gradient(170deg,#0B1530,#1D2F66)', html: `<p class="st-k">Something new is coming to ORU</p><div class="st-stick countdown"><span>ATM reveal</span><b>[DAYS] : [HRS] : [MIN]</b><em>Remind me</em></div><p class="st-s">Back from break? Look for the bow.</p>` },
  { k: 'Poll', bg: 'linear-gradient(170deg,#13245A,#0B1530)', html: `<p class="st-k">Ask a Student, part 1</p><p class="st-h">Would you save or splurge?</p><div class="st-stick poll"><span>Save it</span><span>Splurge</span></div><p class="st-s">Tell us on camera this week. Find us at [BUILDING].</p>` },
  { k: 'Quiz', bg: 'linear-gradient(170deg,#B89547,#8E6E2C)', html: `<p class="st-k" style="color:#13245A">Quiz</p><p class="st-h" style="color:#13245A">Your move-in budget in three numbers</p><div class="st-stick quiz"><span>A · Rent, food, fun</span><span>B · Needs, wants, savings</span><span>C · 50 / 30 / 20</span></div>` },
  { k: 'Q&A', bg: 'linear-gradient(170deg,#1D2F66,#0B1530)', html: `<p class="st-k">Q&amp;A</p><div class="st-stick qa"><span>Ask a Regent banker anything</span><b>Type something…</b></div><p class="st-s">Real answers from a real person this Thursday.</p>` },
  { k: 'Scoreboard', bg: 'linear-gradient(170deg,#0B1530,#13245A)', html: `<p class="st-k">Dorm challenge · week 2</p><p class="st-h">[DORM] vs. [DORM]</p><div class="st-stick score"><div><span>[DORM]</span><i style="width:72%"></i></div><div><span>[DORM]</span><i style="width:58%"></i></div></div><p class="st-s">Real numbers only, once Regent confirms. Official rules: [LINK]. Member FDIC.</p>` },
  { k: 'Day on campus', bg: 'linear-gradient(170deg,#13245A,#2A3E73)', html: `<p class="st-k">A day on campus</p><div class="st-photo">Photo slot<br>A Regent team member close to students' age<br>Release required</div><p class="st-s">Behind the scenes with Regent at ORU.</p>` }
];
document.querySelectorAll('.story-mount').forEach(m => {
  m.innerHTML = STORIES.map(s => `<figure class="story"><div class="st" style="background:${s.bg}"><div class="st-bars">${STORIES.map((_, j) => '<i></i>').join('')}</div><div class="st-top"><span class="st-av">ORU</span><span>[campus account]</span></div>${s.html}</div><figcaption>${s.k}</figcaption></figure>`).join('');
});
