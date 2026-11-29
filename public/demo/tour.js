/* CrewTeams demo: guided tour + "What your office sees" panel (website only).
   Reads and sets the prototype's state through window.WC. Sample data only. */
(function () {
  'use strict';
  var WC = window.WC;
  if (!WC) return;
  var MIN = 60000, HR = 3600000;

  // ---------- state builders ----------
  // each scene runs at a realistic time of day (demo clock offset), on today's date
  function base(hhmm) {
    var cur = WC.S, s = WC.fresh();
    s.lang = cur.lang; s.demo.useCam = cur.demo.useCam; s.tourStep = cur.tourStep;
    ['mmode', 'welcomed', 'hintTour', 'hintExplore', 'tourMin'].forEach(function (k) { s[k] = cur[k]; });
    var p = (hhmm || '6:20').split(':'), d = new Date(); d.setHours(+p[0], +p[1], 0, 0);
    s.demo.offsetMin = Math.round((d.getTime() - Date.now()) / MIN);
    return s;
  }
  function tn(s) { return Date.now() + s.demo.offsetMin * MIN; }
  function push(s, type, t, detail, extra) {
    var e = { id: ++s.seq, type: type, t: t, offline: false, synced: true, syncedAt: null, detail: detail || '', unv: false };
    for (var k in (extra || {})) e[k] = extra[k];
    s.events.push(e); return e;
  }
  function onShift(s, h) {
    var t = tn(s) - h * HR;
    s.briefingSigned = true; s._bAt = t - 6 * MIN;
    s.clock = { inAt: t, outAt: null, task: 'Concrete pour', zone: 'L3', onBreak: false, breakStart: null, breaks: [], done: false };
    push(s, 'in', t, 'Site 14 · Level 3, east core');
    return s;
  }
  function apply(s, tab, screen, back) {
    s.tab = tab; s.screen = screen; s.back = back || [];
    WC.S = s; WC.render();
  }

  // ---------- the tour ----------
  var TAGS = {
    credit: ['Records', '#0000C1', '#E8E8FF'],
    osha: ['OSHA risk', '#8A2A00', '#FFE9DC'],
    fraud: ['Time fraud', '#5A1670', '#F5E6FA'],
    pay: ['Payroll accuracy', '#0F4450', '#E1F7FA'],
    keep: ['Retention', '#1D5A0E', '#E4F8D6'],
    day: ['A day on Site 14', '#112337', '#EEF1F6']
  };
  var STEPS = [
    { tag: 'day', title: 'One crew record, built as the work happens',
      worker: 'Meet Luis, a second-year laborer apprentice on a substation project. Everything he does on his phone today also builds his employer\'s records.',
      win: 'Follow one workday. Alongside the phone is what your office sees, updating as he works.',
      focus: null,
      go: function () { apply(base('6:20'), 'punch', 'home'); } },
    { tag: 'credit', title: 'Private screening at hire',
      worker: 'With his onboarding forms, Luis answers six short questions on his phone. It\'s optional and private.',
      win: 'Screening starts with the onboarding forms, so nothing is chased later. Answers are private and never shown to supervisors; where a hiring credit applies, your payroll provider or tax advisor files it.',
      stat: null,
      focus: 'credit',
      go: function () { apply(base('6:21'), 'personal', 'docs', ['personalHome']); } },
    { tag: 'osha', title: 'No briefing, no clock-in',
      worker: 'Before he can clock in, Luis signs today\'s safety briefing on working near open edges. It\'s in Spanish if he prefers.',
      win: 'Every briefing is signed and time-stamped for each worker, and his credentials for this site and role are checked before work starts.',
      stat: ['39.2%', 'of construction deaths in 2023 were falls, slips and trips.', 'U.S. Bureau of Labor Statistics, CFOI 2023'],
      focus: 'safety',
      go: function () { var s = base('6:24'); s.afterBriefing = 'in'; apply(s, 'punch', 'briefing', ['home']); } },
    { tag: 'fraud', title: 'Who\'s really here?',
      worker: 'Luis clocks in with a quick face check on his own phone. It confirms a live person, inside the site radius, on Level 3.',
      win: 'This stops buddy punching and clocking in from the parking lot. Every punch carries proof of who, where and when.',
      stat: ['$400B', 'a year in lost productivity from time theft at U.S. employers, and up to 5% of gross payroll.', 'American Payroll Association estimates'],
      focus: 'time',
      go: function () { var s = base('6:27'); s.briefingSigned = true; s._bAt = tn(s) - 4 * MIN; apply(s, 'punch', 'home'); WC.A.clockIn(); } },
    { tag: 'osha', title: 'An expired card stops at the gate',
      worker: 'Another day, Luis\'s OSHA-10 card has lapsed. The app won\'t let him clock in, and it shows him how to fix it: photograph the renewed card.',
      win: 'Uncertified workers don\'t start work. The blocked attempt is logged with its reason, and the supervisor is told at once.',
      stat: ['$16,550', 'maximum OSHA penalty per serious violation in 2026; $165,514 if willful or repeated.', 'OSHA, May 2026'],
      focus: 'safety',
      go: function () { var s = base('6:26'); s.briefingSigned = true; s._bAt = tn(s) - 3 * MIN; s.demo.credExpired = true; apply(s, 'punch', 'home'); WC.A.clockIn(); } },
    { tag: 'fraud', title: 'Leaves the site mid-shift',
      worker: 'Mid-morning, Luis drives off site. His shift pauses on its own and his supervisor is alerted.',
      win: 'Time spent off site isn\'t paid by default. Paused minutes are held for the supervisor to approve or not.',
      stat: ['2.2%', 'of gross payroll is lost to buddy punching alone, on average.', 'Nucleus Research'],
      focus: 'time',
      go: function () {
        var s = onShift(base('9:05'), 2.6); s.demo.outside = true;
        s.clock.pauseStart = tn(s) - 12 * MIN;
        push(s, 'pause', s.clock.pauseStart, 'Supervisor alerted');
        apply(s, 'punch', 'home');
      } },
    { tag: 'fraud', title: 'No signal at a remote site',
      worker: 'On the far end of the site there\'s no signal. Luis switches tasks anyway. It\'s saved on the phone and syncs later, in the order it happened.',
      win: 'Remote sites stay covered. The geofence and credential checks still run offline, and a changed phone clock is flagged for review.',
      focus: 'time',
      go: function () {
        var s = onShift(base('9:40'), 3.2); s.demo.offline = true;
        var t = tn(s) - 9 * MIN; s.clock.task = 'Formwork stripping';
        push(s, 'switch', t, 'Concrete pour → Formwork stripping', { offline: true, synced: false });
        apply(s, 'punch', 'home');
      } },
    { tag: 'credit', title: 'Apprentice hours, recorded live',
      worker: 'Luis sees his verified hours count toward his apprenticeship, by work process, and his next pay step.',
      win: 'Apprentice hours, ratios and wage steps are recorded as they happen, so prevailing-wage and apprenticeship rules are met on the job, not reconstructed later.',
      stat: null,
      focus: 'credit',
      go: function () { var s = onShift(base('10:30'), 4); apply(s, 'wallet', 'appr', ['walletHome']); } },
    { tag: 'osha', title: 'A hazard, reported in seconds',
      worker: 'Luis spots a loose guardrail. The app asks "Danger right now?" first, with one-tap calls, then takes a written report.',
      win: 'Hazards reach the supervisor while they can still be fixed, translated if needed. Reporting earns points; going without injuries doesn\'t.',
      stat: ['1,075', 'construction workers died on the job in 2023, the most of any U.S. sector.', 'U.S. Bureau of Labor Statistics, CFOI 2023'],
      focus: 'safety',
      go: function () { var s = onShift(base('11:00'), 4.5); apply(s, 'today', 'report', ['todayHome', 'tasks']); } },
    { tag: 'pay', title: 'Clock-out with sign-off',
      worker: 'At the end of the shift, Luis confirms his breaks and that he wasn\'t hurt, then clocks out with a face check.',
      win: 'Hours arrive verified, with break and injury answers attached. Payroll doesn\'t re-key timesheets, and any dispute stays on the record.',
      stat: ['$259M', 'in back wages recovered by the U.S. Department of Labor for about 177,000 workers in fiscal 2025.', 'U.S. Department of Labor, Wage and Hour Division'],
      focus: 'pay',
      go: function () {
        var s = onShift(base('15:05'), 8.6), b0 = s.clock.inAt + 4.5 * HR, b1 = b0 + 31 * MIN;
        s.clock.breaks = [[b0, b1]];
        push(s, 'breakStart', b0, ''); push(s, 'breakEnd', b1, '31:00');
        s.clock.outAt = tn(s); s.co = { meal: 'yes', rest: 'yes', hurt: 'no', attest: true };
        push(s, 'out', s.clock.outAt, 'Breaks: taken');
        apply(s, 'punch', 'outDone');
      } },
    { tag: 'keep', title: 'Paid the same shift, in his language',
      worker: 'Once the shift is verified, Luis can send part of today\'s pay to his card. Here he\'s using the app in Spanish.',
      win: 'Same-shift pay, recognition and the worker\'s own language help keep trained crews, and every replacement hire costs time and money.',
      stat: ['349,000', 'net new construction workers needed in 2026, and 456,000 in 2027.', 'Associated Builders and Contractors'],
      focus: 'pay',
      go: function () {
        var s = onShift(base('15:12'), 8.6), b0 = s.clock.inAt + 4.5 * HR;
        s.clock.breaks = [[b0, b0 + 31 * MIN]]; s.clock.outAt = tn(s); s.co = { meal: 'yes', rest: 'yes', hurt: 'no', attest: true };
        push(s, 'out', s.clock.outAt, 'Breaks: taken'); s.lang = 'es';
        apply(s, 'wallet', 'getPaid', ['walletHome']);
      } },
    { tag: 'day', title: 'That\'s one worker, one day',
      worker: 'Multiply it across every crew and subcontractor on every project.',
      win: 'One record for every worker, crew and subcontractor, from first day to payday. Start on one or two sites and scale on what you measure.',
      focus: null, end: true,
      go: function () { var s = base('6:20'); s.lang = 'en'; apply(s, 'punch', 'home'); } }
  ];

  // ---------- office panel ----------
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function t12(ms) { return WC.fmtT(ms); }
  function hm(ms) { return WC.dur(ms); }
  function line(ok, label, val) {
    var ic = ok === true ? '<i class="ok">✓</i>' : ok === false ? '<i class="bad">!</i>' : '<i class="wait">•</i>';
    return '<div class="ol">' + ic + '<span>' + label + '</span><b>' + val + '</b></div>';
  }
  function feedText(e) {
    var m = {
      'in': 'Clocked in · face + live person ✓ · inside geofence ✓ · OSHA-10 ✓',
      out: 'Clocked out · face ✓ · breaks and injury answers attached',
      blocked: 'Clock-in blocked · ' + e.detail + ' · supervisor notified',
      pause: 'Left site radius · supervisor alerted · time held for review',
      resume: 'Back inside site radius',
      'switch': 'Task change · ' + e.detail + ' · cost code updated',
      breakStart: 'Meal break started',
      breakEnd: 'Meal break ended' + (e.detail ? ' · ' + e.detail : '')
    }[e.type] || e.type;
    var f = e.offline ? (e.synced ? ' · recorded offline, synced in order' : ' · saved on phone, waiting for signal') : '';
    if (e.unv) f += ' · time unverified, needs review';
    return m + f;
  }
  function office() {
    var S = WC.S, h = WC.todayH(), ev = S.events;
    var blocked = ev.filter(function (e) { return e.type === 'blocked'; }).length;
    var checks = ev.filter(function (e) { return e.type === 'in' || e.type === 'out'; }).length;
    var offline = ev.filter(function (e) { return e.offline; }).length, pend = WC.pending().length;
    var unv = ev.filter(function (e) { return e.unv; }).length;
    var hazards = S.tasks.filter(function (x) { return /Safety issue|Problema de seguridad/.test(x.t); }).length;
    var paused = WC.pausedMs(), done = !!S.clock.outAt;
    var focus = (STEPS[S.tourStep || 0] || {}).focus;
    function sec(key, title, body) { return '<section class="os' + (focus === key ? ' hot' : '') + '"><h4>' + title + '</h4>' + body + '</section>'; }
    var credit = sec('credit', 'Labor file · built live',
      line(h > 0 ? true : null, 'Verified hours today', h > 0 ? h.toFixed(2) + ' h' : '—') +
      line(h > 0 ? true : null, 'Apprentice hours · Laborer L2', h > 0 ? h.toFixed(2) + ' h · concrete' : '—') +
      line(true, 'Project apprentice share (sample)', '15.4% · needs 15%') +
      line(true, 'Wage line vs determination', '$32.50 + $7.64 ✓') +
      line(S.form.done ? true : null, 'Hiring-credit screening', S.form.done ? 'Submitted · private' : 'Sent at hire · private'));
    var safety = sec('safety', 'Safety and OSHA',
      line(S.briefingSigned ? true : null, 'Today\'s briefing', S.briefingSigned ? 'Signed ' + t12(S._bAt || WC.now()) : 'Not signed yet') +
      line(S.demo.credExpired ? false : true, 'Credentials for site and role', S.demo.credExpired ? 'OSHA-10 expired · blocked' : 'Current') +
      line(hazards ? true : null, 'Hazards reported', hazards ? hazards + ' · supervisor has it' : 'None today') +
      line(done ? true : null, 'Injury answer at clock-out', done ? (S.co.hurt === 'yes' ? 'Injury reported' : 'Not hurt') : 'At clock-out'));
    var time = sec('time', 'Time integrity',
      line(checks ? true : null, 'Face + live-person checks', checks ? checks + ' passed' : '—') +
      line(checks ? true : null, 'Match result on each punch', checks ? 'Luis Moreno ✓' : '—') +
      line(S.demo.outside ? false : (checks ? true : null), 'Geofence', S.demo.outside ? 'Outside · paused' : checks ? 'Inside Site 14' : '—') +
      line(paused >= MIN ? false : true, 'Paused time for review', paused >= MIN ? hm(paused) + ' pending' : 'None') +
      line(blocked ? false : true, 'Blocked attempts logged', blocked ? blocked + ' with reason' : 'None') +
      line(pend ? null : true, 'Offline punches', offline ? (pend ? pend + ' waiting for signal' : offline + ' synced in order') : 'None') +
      (unv ? line(false, 'Time unverified', unv + ' for review') : ''));
    var pay = sec('pay', 'Payroll',
      line(done ? true : null, 'Hours to payroll', done ? h.toFixed(2) + ' h verified' : 'After clock-out') +
      line(done ? true : null, 'Meal and rest breaks', done ? 'Taken · attested' : 'Tracked') +
      line(S.cashed ? true : null, 'Same-shift pay', S.cashed ? 'Sent · deducted from payday' : done ? 'Available' : 'After verification'));
    var feed = ev.slice().sort(function (a, b) { return b.t - a.t; }).slice(0, 5).map(function (e) {
      return '<li><time>' + t12(e.t) + '</time><span>' + esc(feedText(e)) + '</span></li>';
    }).join('') || '<li class="empty">No activity yet today.</li>';
    return '<div class="oh"><span>What your office sees</span><small>Site 14 · Luis M. · live</small></div>' +
      credit + safety + time + pay + '<section class="os"><h4>Activity</h4><ul class="feed">' + feed + '</ul></section>' +
      '<p class="onote">Sample data.</p>';
  }

  // ---------- layout ----------
  var stage = document.querySelector('.stage');
  var demoAside = document.getElementById('demo');
  var tourEl = document.createElement('aside'); tourEl.className = 'tour'; tourEl.setAttribute('aria-label', 'Guided tour');
  var offEl = document.createElement('aside'); offEl.className = 'office'; offEl.setAttribute('aria-label', 'What your office sees');
  var offBody = document.createElement('div'); offBody.className = 'office-body'; offEl.appendChild(offBody);
  var det = document.createElement('details'); det.className = 'ctl';
  det.innerHTML = '<summary>Demo controls</summary>'; det.appendChild(demoAside);
  var left = document.createElement('div'); left.className = 'left';
  left.appendChild(tourEl); left.appendChild(det);
  stage.insertBefore(left, stage.firstChild); stage.appendChild(offEl);

  // ---------- phone experience (<=520px): welcome sheet, tour card, demo controls with mode switch ----------
  var mq = window.matchMedia('(max-width: 520px)');
  var mobile = function () { return mq.matches; };
  var mcard = document.createElement('div'); mcard.className = 'mtour'; mcard.setAttribute('aria-label', 'Guided tour'); document.body.appendChild(mcard);
  var q = new URLSearchParams(location.search).get('mode');
  if (q === 'tour' || q === 'explore') { WC.S.mmode = q; WC.S.welcomed = true; }

  function tourHTML(compact) {
    var S = WC.S, i = S.tourStep || 0, st = STEPS[i], tg = TAGS[st.tag];
    var dots = STEPS.map(function (_, k) { return '<button class="dot' + (k === i ? ' on' : '') + '" data-step="' + k + '" aria-label="Step ' + (k + 1) + '"></button>'; }).join('');
    return '<div class="tk"><span class="tag" style="color:' + tg[1] + ';background:' + tg[2] + '">' + tg[0] + '</span><span class="cnt">' + (i + 1) + ' of ' + STEPS.length + '</span></div>' +
      '<h3>' + st.title + '</h3><p class="w">' + st.worker + '</p><div class="win"><b>For your business</b><p>' + st.win + '</p></div>' +
      (st.stat ? '<div class="stat"><b>' + st.stat[0] + '</b><span>' + st.stat[1] + '<small>Source: ' + st.stat[2] + '</small></span></div>' : '') +
      (compact ? '<button class="olink" data-office="1">See what your office sees →</button>' : '') +
      (st.end ? '<a class="tb-btn tb-blue" href="/#demo"><i>→</i>Talk to us</a><a class="tb-btn tb-cyan" href="/diagnostic/"><i>→</i>Run the 5-minute diagnostic</a>' + (compact ? '<button class="nb" data-wmode="explore">Try the app myself</button>' : '') : '') +
      '<div class="nav2"><button class="nb" data-prev="1"' + (i ? '' : ' disabled') + '>Back</button><button class="nb pri" data-next="1">' + (i === 0 ? 'Start the tour' : st.end ? 'Start over' : 'Next') + '</button></div>' +
      (compact ? '' : '<div class="dots">' + dots + '</div><p class="hint">Or explore on your own: the phone is fully clickable.</p>');
  }
  function paintMobile() {
    var S = WC.S, on = mobile() && S.welcomed && S.mmode === 'tour';
    document.body.classList.toggle('m-tour', on);
    mcard.hidden = !on;
    if (!on) return;
    var i = S.tourStep || 0;
    var head = '<button class="mt-head" data-tmin="1" aria-expanded="' + (!S.tourMin) + '"><span><b>Guided tour</b> · ' + (i + 1) + ' of ' + STEPS.length + (S.tourMin ? ' · ' + STEPS[i].title : '') + '</span><span>' + (S.tourMin ? 'Show ▴' : 'Hide ▾') + '</span></button>';
    mcard.classList.toggle('min', !!S.tourMin);
    mcard.innerHTML = head + (S.tourMin ? '' : '<div class="mt-body">' + tourHTML(true) + '</div>');
  }
  function paint() {
    tourEl.innerHTML = tourHTML(false);
    offBody.innerHTML = office();
    paintMobile();
    var ov = document.querySelector('.moffice .mo-body'); if (ov) ov.innerHTML = office();
    maybeHint();
  }
  function goStep(i) {
    i = (i + STEPS.length) % STEPS.length;
    var cur = WC.S; cur.tourStep = i; cur.tourMin = false;
    STEPS[i].go(); WC.S.tourStep = i; WC.render();
  }
  function setMode(m) {
    var S = WC.S; S.mmode = m; S.welcomed = true; S.tourMin = false;
    closeWelcome(); var sh = document.querySelector('#app .sheet'); if (sh) sh.remove();
    if (m === 'tour') goStep(S.tourStep || 0); else { WC.render(); }
  }
  // welcome sheet
  function openWelcome() {
    closeWelcome();
    var d = document.createElement('div'); d.className = 'mwelcome'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'mw-h');
    d.innerHTML = '<div class="mw-card"><p class="mw-k">CrewTeams worker app · demo</p><h2 id="mw-h">See CrewTeams the way your crews will</h2>' +
      '<button class="mw-opt rec" data-wmode="tour"><span class="mw-tag">Recommended</span><b>Take the guided tour · 3 min</b><span>Follow one worker’s day, and see what your office gets at each step.</span></button>' +
      '<button class="mw-opt" data-wmode="explore"><b>Try the app myself</b><span>Clock in, take a break, switch tasks. Simulate the jobsite from the demo controls.</span></button>' +
      '<p class="mw-note">Switch anytime: tap <b>CrewTeams ▾</b> at the top of the app for the tour, jobsite controls and the office view.</p>' +
      '<a class="mw-talk" href="/#demo">Talk to us instead →</a></div>';
    document.body.appendChild(d);
    var f = d.querySelector('.mw-opt'); if (f) f.focus();
  }
  function closeWelcome() { var d = document.querySelector('.mwelcome'); if (d) d.remove(); }
  // office view, full screen
  function openOffice() {
    closeOffice();
    var d = document.createElement('div'); d.className = 'moffice'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'What your office sees');
    d.innerHTML = '<div class="mo-top"><button class="nb" data-oclose="1">← Back to the phone</button></div><div class="mo-body office-body">' + office() + '</div>';
    document.body.appendChild(d);
  }
  function closeOffice() { var d = document.querySelector('.moffice'); if (d) d.remove(); }
  // one-time hint pointing at the brand label
  var hintT;
  function maybeHint() {
    var S = WC.S; if (!mobile() || !S.welcomed || document.querySelector('.mwelcome')) return;
    var key = S.mmode === 'tour' ? 'hintTour' : 'hintExplore';
    if (S[key] || document.querySelector('.mhint')) return;
    var brand = document.querySelector('#app [data-a="demoSheet"]'); if (!brand) return;
    S[key] = true;
    var r = brand.getBoundingClientRect();
    var h = document.createElement('div'); h.className = 'mhint'; h.setAttribute('role', 'status');
    h.style.top = (r.bottom + 8) + 'px'; h.style.left = Math.max(8, r.left) + 'px';
    h.textContent = S.mmode === 'tour' ? 'Tap here to leave the tour, simulate the jobsite or see the office view.' : 'Tap here for the guided tour, jobsite controls or the office view.';
    document.body.appendChild(h);
    var kill = function () { h.remove(); document.removeEventListener('click', kill, true); };
    setTimeout(function () { document.addEventListener('click', kill, true); }, 50);
    clearTimeout(hintT); hintT = setTimeout(kill, 7000);
  }
  // add the mode switch and extra rows to the app's demo-controls sheet (phone only)
  function decorateSheet() {
    if (!mobile()) return;
    var box = document.querySelector('#app .sheet > div'); if (!box || box.querySelector('.mseg')) return;
    var S = WC.S, t = S.mmode === 'tour';
    var top = document.createElement('div'); top.className = 'mseg-wrap';
    top.innerHTML = '<div class="mseg" role="group" aria-label="Demo mode"><button data-wmode="tour" aria-pressed="' + t + '">Guided tour</button><button data-wmode="explore" aria-pressed="' + !t + '">Try it myself</button></div>' +
      (t ? '<button class="mrow" data-restart="1">Start the tour over</button>' : '') +
      '<button class="mrow" data-office="1">What your office sees →</button>';
    var h2 = box.querySelector('h2');
    if (h2) h2.insertAdjacentElement('afterend', top); else box.insertBefore(top, box.firstChild);
    var close = box.querySelector('[data-close]');
    if (close && !box.querySelector('.mtalk')) { var a = document.createElement('a'); a.className = 'mrow mtalk'; a.href = '/#demo'; a.textContent = 'Talk to us →'; close.insertAdjacentElement('beforebegin', a); }
  }
  new MutationObserver(function () { decorateSheet(); }).observe(document.getElementById('app'), { childList: true, subtree: true });

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-next],[data-prev],[data-step],[data-wmode],[data-office],[data-oclose],[data-tmin],[data-restart]');
    if (!b) {
      // tapping the app while the tour card is open folds it down
      if (mobile() && WC.S.mmode === 'tour' && !WC.S.tourMin && e.target.closest('#app') && !e.target.closest('.sheet')) { WC.S.tourMin = true; paintMobile(); }
      return;
    }
    if (!(b.closest('.tour') || b.closest('.mtour') || b.closest('.mwelcome') || b.closest('.moffice') || b.closest('#app .sheet'))) return;
    var i = WC.S.tourStep || 0;
    if (b.dataset.next) goStep(STEPS[i].end ? 0 : i + 1);
    else if (b.dataset.prev) goStep(i - 1);
    else if (b.dataset.step) goStep(+b.dataset.step);
    else if (b.dataset.wmode) setMode(b.dataset.wmode);
    else if (b.dataset.office) { var sh = document.querySelector('#app .sheet'); if (sh) sh.remove(); openOffice(); }
    else if (b.dataset.oclose) closeOffice();
    else if (b.dataset.tmin) { WC.S.tourMin = !WC.S.tourMin; paintMobile(); }
    else if (b.dataset.restart) { WC.S.mmode = 'tour'; var sh2 = document.querySelector('#app .sheet'); if (sh2) sh2.remove(); goStep(0); }
  });
  WC.hooks.push(paint);
  setInterval(function () { offBody.innerHTML = office(); var o = document.querySelector('.moffice .mo-body'); if (o) o.innerHTML = office(); }, 1000);
  mq.addEventListener ? mq.addEventListener('change', paint) : mq.addListener(paint);
  if (mobile() && !WC.S.welcomed) openWelcome();
  paint();
  if (mobile() && WC.S.welcomed && WC.S.mmode === 'tour' && q !== 'tour') { WC.toast('Resuming the guided tour at step ' + ((WC.S.tourStep || 0) + 1) + '.'); }
  if (q === 'tour') goStep(WC.S.tourStep || 0);
})();
