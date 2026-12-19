(function () {
'use strict';
var DATA = window.PLAN_DATA;
var DAYS = DATA.days;
var KEY = 'mlst-state-v1';
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

/* ---------------- state ---------------- */
var state = load();
function defaults() { return { v: 1, ticks: {}, notes: {}, tracked: {}, custom: {}, mute: false, openNotes: {} }; }
function load() {
  var s = defaults();
  try { var raw = JSON.parse(localStorage.getItem(KEY) || 'null'); if (raw && typeof raw === 'object') { for (var k in s) if (raw[k] !== undefined) s[k] = raw[k]; } } catch (e) {}
  return s;
}
var saveTimer = null;
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { toast('Storage full! Backup le lo aur kuch image hata do.'); } }
function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(save, 300); }

/* ---------------- helpers ---------------- */
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function ms(x) { x = Math.round(x); return Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0'); }
function hm(sec) { var m = Math.round(sec / 60); return Math.floor(m / 60) + 'h ' + String(m % 60).padStart(2, '0') + 'm'; }
function mmss(sec) { sec = Math.max(0, Math.round(sec)); var m = Math.floor(sec / 60), s = sec % 60; return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); }
function uid() { return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function safeUrl(u) { u = String(u || '').trim(); if (!u) return ''; if (!/^https?:\/\//i.test(u)) u = 'https://' + u; try { var p = new URL(u); if (p.protocol === 'http:' || p.protocol === 'https:') return p.href; } catch (e) {} return ''; }
var toastT = null;
function toast(msg) { var t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 2600); }
function todayISO() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }

/* index of tickable items: plan items + custom videos */
var ITEMS = {}; // id -> {id, day, dayIdx, kind, p, n, title, studySec, type}
DAYS.forEach(function (d, di) {
  d.blocks.forEach(function (b) {
    b.items.forEach(function (it) {
      ITEMS[it.id] = { id: it.id, dayIdx: di, type: it.type, p: it.p, n: it.n, kind: it.kind, title: it.title, studySec: it.type === 'review' ? it.studyMin * 60 : it.studySec, review: it.kind === 'Final Review' };
    });
  });
});
function customOf(date) { return state.custom[date] || []; }
function registerCustom() {
  Object.keys(ITEMS).forEach(function (k) { if (ITEMS[k].custom) delete ITEMS[k]; });
  DAYS.forEach(function (d, di) {
    customOf(d.date).forEach(function (c) {
      if (c.type === 'video') ITEMS[c.id] = { id: c.id, dayIdx: di, type: 'video', title: c.title, studySec: (c.minutes || 30) * 60, custom: true };
    });
  });
}
function tickableIdsForDay(di) {
  var ids = [];
  DAYS[di].blocks.forEach(function (b) { b.items.forEach(function (it) { ids.push(it.id); }); });
  customOf(DAYS[di].date).forEach(function (c) { if (c.type === 'video') ids.push(c.id); });
  return ids;
}
function isDone(id) { return !!state.ticks[id]; }

/* ---------------- render ---------------- */
var track = $('#track');
var cur = 0;

function itemHTML(it) {
  var done = isDone(it.id);
  var note = state.notes[it.id] || '';
  var open = !!state.openNotes[it.id];
  var h = '<div class="item' + (done ? ' checked' : '') + '" data-id="' + esc(it.id) + '" id="it-' + esc(it.id) + '">';
  h += '<div class="item-main"><input type="checkbox" class="tick" data-tick="' + esc(it.id) + '"' + (done ? ' checked' : '') + ' aria-label="Tick karo">';
  h += '<div class="item-body">';
  if (it.type === 'review') {
    h += '<div class="item-top"><span class="badge part">📝 Review task</span><span class="badge note-has" data-notebadge' + (note ? '' : ' hidden') + '>📝 note</span></div>';
    h += '<div class="note-card-title">' + esc(it.title) + '</div><div class="review-detail">' + esc(it.detail) + '</div>';
  } else {
    h += '<div class="item-top"><span class="vn ' + esc(it.p) + '">' + esc(it.p) + ' #' + it.n + '</span>';
    if (it.parts > 1) h += '<span class="badge part">Part ' + it.part + '/' + it.parts + ' (' + ms(it.frm) + '–' + ms(it.to) + ')</span>';
    h += '<span class="badge ' + esc(it.kind) + '">' + esc(it.kind) + '</span><span class="badge">▶ ' + esc(it.speed) + '</span>';
    h += '<span class="badge note-has" data-notebadge' + (note ? '' : ' hidden') + '>📝 note</span></div>';
    h += '<a class="item-title" href="' + esc(it.url) + '" target="_blank" rel="noopener">' + esc(it.title) + '</a>';
    var meta = [];
    if (it.parts > 1) meta.push(ms(it.rawSec) + ' is part ka video · poora ' + ms(it.fullSec));
    else meta.push(ms(it.fullSec) + ' video');
    meta.push('~' + Math.round(it.studySec / 60) + ' min study');
    h += '<div class="item-meta">' + meta.join(' · ') + '</div>';
    h += '<a class="yt-link" href="' + esc(it.url) + '" target="_blank" rel="noopener">▶ YouTube pe kholo' + (it.parts > 1 && it.frm > 0 ? ' (' + ms(it.frm) + ' se)' : '') + ' ↗</a>';
  }
  h += timerHTML(it.id);
  h += '<button class="note-toggle" type="button" data-notetoggle="' + esc(it.id) + '">' + (open ? '▾' : '▸') + ' Notes</button>';
  h += '<div class="note-area" data-notearea="' + esc(it.id) + '"' + (open ? '' : ' hidden') + '><textarea data-note="' + esc(it.id) + '" placeholder="Is video ke baare mein 1-2 line note likh...">' + esc(note) + '</textarea><div class="note-saved">Auto-save hota hai ✓</div></div>';
  h += '</div></div></div>';
  return h;
}

function studySecOf(id) { return ITEMS[id] ? ITEMS[id].studySec : 30 * 60; }

function timerHTML(id) {
  return '<div class="timer" data-timer="' + esc(id) + '">' +
    '<div class="timer-row">' +
    '<button class="t-btn play" type="button" data-tplay="' + esc(id) + '">▶ Start</button>' +
    '<button class="t-btn" type="button" data-treset="' + esc(id) + '" title="Reset">↺</button>' +
    '<button class="t-btn" type="button" data-tplus="' + esc(id) + '">+5m</button>' +
    '<span class="t-time"><span data-tleft></span><small>left</small></span>' +
    '</div>' +
    '<div class="t-bar"><div class="t-fill" data-tfill></div></div>' +
    '<div class="t-elapsed" data-telapsed></div>' +
    '</div>';
}

function customHTML(c) {
  var h = '<div class="citem" data-cid="' + esc(c.id) + '">';
  if (c.type === 'video') {
    var done = isDone(c.id), note = state.notes[c.id] || '', open = !!state.openNotes[c.id];
    h = '<div class="citem item' + (done ? ' checked' : '') + '" data-id="' + esc(c.id) + '" id="it-' + esc(c.id) + '" data-cid="' + esc(c.id) + '">';
    h += '<div class="item-main"><input type="checkbox" class="tick" data-tick="' + esc(c.id) + '"' + (done ? ' checked' : '') + ' aria-label="Tick karo"><div class="item-body">';
    h += '<div class="item-top"><span class="vn custom">🎬 Mera video</span><span class="badge note-has" data-notebadge' + (note ? '' : ' hidden') + '>📝 note</span><span class="c-actions"><button class="btn small" type="button" data-cedit="' + esc(c.id) + '">✏️</button><button class="btn small danger" type="button" data-cdel="' + esc(c.id) + '">🗑</button></span></div>';
    if (c.url) h += '<a class="item-title" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.title) + '</a><div><a class="yt-link" href="' + esc(c.url) + '" target="_blank" rel="noopener">🔗 Link kholo ↗</a></div>';
    else h += '<div class="item-title">' + esc(c.title) + '</div>';
    h += '<div class="item-meta">~' + (c.minutes || 30) + ' min study</div>';
    h += timerHTML(c.id);
    h += '<button class="note-toggle" type="button" data-notetoggle="' + esc(c.id) + '">' + (open ? '▾' : '▸') + ' Notes</button>';
    h += '<div class="note-area" data-notearea="' + esc(c.id) + '"' + (open ? '' : ' hidden') + '><textarea data-note="' + esc(c.id) + '" placeholder="Note likh...">' + esc(note) + '</textarea></div>';
    h += '</div></div></div>';
    return h;
  }
  h += '<div class="item-top"><span class="vn custom">' + (c.type === 'note' ? '📝 Mera note' : (c.dataUrl ? '🖼 Image' : '📎 File / Link')) + '</span><span class="c-actions"><button class="btn small" type="button" data-cedit="' + esc(c.id) + '">✏️ Edit</button><button class="btn small danger" type="button" data-cdel="' + esc(c.id) + '">🗑</button></span></div>';
  if (c.title) h += '<div class="note-card-title">' + esc(c.title) + '</div>';
  if (c.type === 'note') h += '<div class="note-text">' + esc(c.text) + '</div>';
  if (c.type === 'file') {
    if (c.dataUrl) h += '<a href="' + esc(c.dataUrl) + '" target="_blank" rel="noopener"><img class="attach-img" src="' + esc(c.dataUrl) + '" alt="' + esc(c.title || 'attachment') + '"></a>';
    if (c.url) h += '<div><a class="yt-link" href="' + esc(c.url) + '" target="_blank" rel="noopener">🔗 ' + esc(c.url) + ' ↗</a></div>';
    if (c.fileName) h += '<div class="c-meta">' + esc(c.fileName) + '</div>';
  }
  h += '</div>';
  return h;
}

function dayStats(di) {
  var d = DAYS[di], raw = 0, st = 0, vids = {};
  d.blocks.forEach(function (b) { b.items.forEach(function (it) { if (it.type === 'review') { st += it.studyMin * 60; } else { raw += it.rawSec; st += it.studySec; if (!it.review) vids[it.p + it.n] = 1; } }); });
  if (di === 8) { /* review videos already counted in study */ }
  return { videos: Object.keys(vids).length, raw: raw, st: st };
}
function dayProgress(di) {
  var ids = tickableIdsForDay(di), done = ids.filter(isDone).length;
  return { done: done, total: ids.length, pct: ids.length ? Math.round(done * 100 / ids.length) : 0 };
}
function dayFocusSec(di) {
  var s = 0; tickableIdsForDay(di).forEach(function (id) { s += state.tracked[id] || 0; });
  // review video ids etc are included; fine
  return s;
}

function dayHTML(d, di) {
  var s = dayStats(di), pr = dayProgress(di);
  var h = '<section class="day" data-day="' + di + '"><div class="day-card">';
  h += '<div class="day-head"><div class="day-date">' + esc(d.weekday) + ', ' + esc(d.short.replace(/^\w+\s/, '')) + ' 2026<small>Din ' + (di + 1) + ' / 9' + (d.date === todayISO() ? ' · Aaj' : '') + '</small></div><div class="day-badge' + (pr.pct === 100 ? ' done' : '') + '" data-daybadge>' + (pr.pct === 100 ? '✅ Din complete' : pr.pct + '% done') + '</div></div>';
  h += '<div class="target"><b>Is din ka target:</b> ' + esc(d.target) + '</div>';
  h += '<div class="stats"><div class="stat"><div class="k">Videos</div><div class="v">' + s.videos + '</div></div><div class="stat"><div class="k">Video time</div><div class="v">' + hm(s.raw) + '</div></div><div class="stat"><div class="k">Study time</div><div class="v">~' + hm(s.st) + '</div></div></div>';
  h += '<div class="day-prog"><div class="day-prog-row"><span>Aaj ka progress</span><span data-dayprogtext>' + pr.done + ' / ' + pr.total + ' done</span></div><div class="bar"><div class="bar-fill" data-dayfill style="width:' + pr.pct + '%"></div></div><div class="day-focus" data-dayfocus>⏱ Aaj focus kiya: ' + Math.round(dayFocusSec(di) / 60) + ' min</div></div>';
  d.blocks.forEach(function (b, bi) {
    var allDone = b.items.length && b.items.every(function (it) { return isDone(it.id); });
    h += '<div class="block' + (allDone ? ' done' : '') + '" data-block="' + bi + '"><div class="block-head"><span class="block-n">Block ' + b.n + '</span><span class="block-time">' + esc(b.start) + ' – ' + esc(b.end) + '</span><span class="block-meta">' + esc(b.label) + '</span>';
    var tag = b.items.filter(function (it) { return it.type === 'review'; })[0];
    if (tag) h += '<span class="block-tag">' + esc(tag.title) + '</span>';
    h += '</div>';
    b.items.forEach(function (it) { h += itemHTML(it); });
    h += '</div>';
    if (b.gapAfter) h += '<div class="gap">🥪 Buffer / snack 4:55 – 5:30 PM · 🏋️ Gym 5:30 – 7:30 PM · 🍽 Dinner 7:30 – 8:15 PM · phir night blocks</div>';
  });
  var cs = customOf(d.date);
  h += '<div class="custom-section"><div class="custom-head"><h3>📌 Mere notes & attachments</h3><button class="btn add-btn" type="button" data-add="' + di + '">➕ Apna Note / Video Jodo</button></div>';
  h += '<div class="custom-list">' + (cs.length ? cs.map(customHTML).join('') : '<div class="custom-empty">Abhi kuch nahi joda. Apna video link, note ya screenshot yahan jod sakta hai.</div>') + '</div></div>';
  h += '</div></section>';
  return h;
}

function renderAll() {
  registerCustom();
  track.innerHTML = DAYS.map(dayHTML).join('');
  renderStrip();
  updateAll();
  setDay(cur, true);
  refreshTimers();
}
function renderStrip() {
  var t = todayISO();
  $('#strip').innerHTML = DAYS.map(function (d, i) {
    var pr = dayProgress(i);
    return '<button class="chip' + (i === cur ? ' active' : '') + (pr.pct === 100 ? ' complete' : '') + (d.date === t ? ' today' : '') + '" type="button" data-goto="' + i + '"><span class="chip-day">' + esc(d.short.split(' ')[0]) + '</span>' + d.short.split(' ')[1] + ' ' + (pr.pct === 100 ? '<span class="chip-check">✓</span>' : '') + '<span class="chip-dot"><i style="width:' + pr.pct + '%"></i></span></button>';
  }).join('');
}

/* ---------------- progress updates ---------------- */
function videoGroups(p) {
  // distinct videos per playlist from plan (excluding final-review repeats)
  var g = {};
  DAYS.forEach(function (d) { d.blocks.forEach(function (b) { b.items.forEach(function (it) { if (it.type === 'video' && it.p === p && !it.review) { var k = it.p + it.n; (g[k] = g[k] || { n: it.n, kind: it.kind, parts: [] }).parts.push(it.id); } }); }); });
  return Object.keys(g).map(function (k) { return g[k]; });
}
function updateAll() {
  var all = Object.keys(ITEMS), done = all.filter(isDone).length;
  var pct = all.length ? Math.round(done * 100 / all.length) : 0;
  $('#overallText').textContent = done + ' / ' + all.length + ' items done';
  $('#overallPct').textContent = pct + '%';
  $('#overallFill').style.width = pct + '%';
  ['NN', 'LLM'].forEach(function (p) {
    var g = videoGroups(p), gd = g.filter(function (v) { return v.parts.every(isDone); });
    var rev = g.filter(function (v) { return v.kind === 'Revision'; }), nw = g.filter(function (v) { return v.kind === 'New'; });
    $('#overall' + p).textContent = p + ' · ' + gd.length + '/' + g.length + ' videos (rev ' + rev.filter(function (v) { return v.parts.every(isDone); }).length + '/' + rev.length + ', naye ' + nw.filter(function (v) { return v.parts.every(isDone); }).length + '/' + nw.length + ')';
  });
  var tot = 0; Object.keys(state.tracked).forEach(function (k) { tot += state.tracked[k] || 0; });
  $('#overallFocus').textContent = '⏱ ' + Math.round(tot / 60) + ' min focus';
  DAYS.forEach(function (d, i) {
    var sec = track.querySelector('.day[data-day="' + i + '"]'); if (!sec) return;
    var pr = dayProgress(i);
    var b = sec.querySelector('[data-daybadge]'); b.textContent = pr.pct === 100 ? '✅ Din complete' : pr.pct + '% done'; b.classList.toggle('done', pr.pct === 100);
    sec.querySelector('[data-dayprogtext]').textContent = pr.done + ' / ' + pr.total + ' done';
    sec.querySelector('[data-dayfill]').style.width = pr.pct + '%';
    sec.querySelector('[data-dayfocus]').textContent = '⏱ Aaj focus kiya: ' + Math.round(dayFocusSec(i) / 60) + ' min';
    d.blocks.forEach(function (bl, bi) {
      var el = sec.querySelector('.block[data-block="' + bi + '"]');
      if (el) el.classList.toggle('done', bl.items.length > 0 && bl.items.every(function (it) { return isDone(it.id); }));
    });
  });
  $$('#strip .chip').forEach(function (c, i) {
    var pr = dayProgress(i);
    c.classList.toggle('complete', pr.pct === 100);
    c.querySelector('.chip-dot i').style.width = pr.pct + '%';
    var chk = c.querySelector('.chip-check');
    if (pr.pct === 100 && !chk) { var s = document.createElement('span'); s.className = 'chip-check'; s.textContent = '✓'; c.insertBefore(s, c.querySelector('.chip-dot')); }
    if (pr.pct !== 100 && chk) chk.remove();
  });
  if (!$('#reportModal').hidden) renderReport();
}

/* ---------------- day navigation ---------------- */
function setDay(i, instant) {
  i = Math.max(0, Math.min(DAYS.length - 1, i));
  cur = i;
  if (instant) track.classList.add('dragging');
  track.style.transform = 'translateX(' + (-i * 100) + '%)';
  if (instant) { void track.offsetWidth; track.classList.remove('dragging'); }
  $$('.day', track).forEach(function (s, k) { s.classList.toggle('active', k === i); });
  $$('#strip .chip').forEach(function (c, k) { c.classList.toggle('active', k === i); });
  var chip = $('#strip .chip.active'); if (chip && chip.scrollIntoView) chip.scrollIntoView({ inline: 'center', block: 'nearest', behavior: instant ? 'auto' : 'smooth' });
  $('#btnPrev').disabled = i === 0;
  $('#btnNext').disabled = i === DAYS.length - 1;
  $('#navMid').textContent = DAYS[i].short + ' · ' + (i + 1) + '/9';
  try { history.replaceState(null, '', '#day-' + (i + 1)); } catch (e) {}
  if (!instant) window.scrollTo({ top: 0, behavior: 'smooth' });
  updateMini();
}
$('#btnPrev').addEventListener('click', function () { setDay(cur - 1); });
$('#btnNext').addEventListener('click', function () { setDay(cur + 1); });
$('#strip').addEventListener('click', function (e) { var c = e.target.closest('[data-goto]'); if (c) setDay(+c.dataset.goto); });
document.addEventListener('keydown', function (e) {
  var tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || e.metaKey || e.ctrlKey || e.altKey) return;
  if (!$('#reportModal').hidden || !$('#addModal').hidden) { if (e.key === 'Escape') closeModals(); return; }
  if (e.key === 'ArrowLeft') { setDay(cur - 1); e.preventDefault(); }
  if (e.key === 'ArrowRight') { setDay(cur + 1); e.preventDefault(); }
});

/* swipe (touch) */
var sx = 0, sy = 0, st0 = 0, swiping = false, horiz = null;
track.addEventListener('touchstart', function (e) {
  if (e.touches.length !== 1) return;
  sx = e.touches[0].clientX; sy = e.touches[0].clientY; st0 = Date.now(); swiping = true; horiz = null;
}, { passive: true });
track.addEventListener('touchmove', function (e) {
  if (!swiping) return;
  var dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
  if (horiz === null && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) horiz = Math.abs(dx) > Math.abs(dy) * 1.2;
  if (horiz) {
    track.classList.add('dragging');
    var resist = ((cur === 0 && dx > 0) || (cur === DAYS.length - 1 && dx < 0)) ? 0.3 : 1;
    track.style.transform = 'translateX(calc(' + (-cur * 100) + '% + ' + (dx * resist) + 'px))';
  }
}, { passive: true });
track.addEventListener('touchend', function (e) {
  if (!swiping) return; swiping = false;
  track.classList.remove('dragging');
  var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy, dt = Date.now() - st0;
  if (horiz && Math.abs(dx) > Math.abs(dy) && (Math.abs(dx) > 55 || (Math.abs(dx) > 30 && dt < 300))) setDay(cur + (dx < 0 ? -1 : 1));
  else setDay(cur, true);
}, { passive: true });
track.addEventListener('touchcancel', function () { swiping = false; track.classList.remove('dragging'); setDay(cur, true); });
/* trackpad horizontal scroll */
var wheelAcc = 0, wheelLock = 0;
window.addEventListener('wheel', function (e) {
  if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.5 || Math.abs(e.deltaX) < 2) return;
  if (e.target.closest && (e.target.closest('.strip') || e.target.closest('.modal'))) return;
  var now = Date.now(); if (now < wheelLock) return;
  wheelAcc += e.deltaX;
  if (Math.abs(wheelAcc) > 70) { setDay(cur + (wheelAcc > 0 ? 1 : -1)); wheelAcc = 0; wheelLock = now + 450; }
}, { passive: true });

/* ---------------- timers ---------------- */
var T = {}; // id -> {total, left, elapsed, running, endAt, finished}
var activeId = null;
function tget(id) {
  if (!T[id]) { var s = studySecOf(id); T[id] = { total: s, left: s, elapsed: 0, running: false, endAt: 0, finished: false }; }
  return T[id];
}
function tLeft(id) { var t = tget(id); return t.running ? Math.max(0, (t.endAt - Date.now()) / 1000) : t.left; }
function tElapsed(id) { var t = tget(id); return t.elapsed + (t.running ? (t.left - tLeft(id)) : 0); }
function pauseActive() {
  if (activeId && T[activeId] && T[activeId].running) {
    var t = T[activeId]; var left = tLeft(activeId); t.elapsed += t.left - left; t.left = left; t.running = false;
  }
}
function tStart(id) {
  var t = tget(id);
  if (t.finished && t.left <= 0) { t.left = t.total; t.finished = false; }
  if (activeId && activeId !== id) pauseActive();
  unlockAudio();
  t.running = true; t.endAt = Date.now() + t.left * 1000; activeId = id;
  refreshTimers();
}
function tPause(id) { if (activeId === id) pauseActive(); refreshTimers(); }
function tReset(id) { var t = tget(id); if (activeId === id) { pauseActive(); } var s = studySecOf(id); t.total = s; t.left = s; t.elapsed = 0; t.running = false; t.finished = false; if (activeId === id) activeId = null; refreshTimers(); }
function tPlus(id) { var t = tget(id); if (activeId === id && t.running) { pauseActive(); t.left += 300; t.total += 300; t.finished = false; t.running = true; t.endAt = Date.now() + t.left * 1000; } else { t.left += 300; t.total += 300; t.finished = false; } refreshTimers(); }
function tDone(id) { var t = tget(id); if (activeId === id) pauseActive(); state.ticks[id] = true; save(); activeId = null; refreshChecks(id); updateAll(); refreshTimers(); toast('Done ✅ Shabash!'); }

function refreshChecks(id) {
  $$('[data-tick="' + cssq(id) + '"]').forEach(function (c) { c.checked = isDone(id); var it = c.closest('.item'); if (it) it.classList.toggle('checked', isDone(id)); });
}
function cssq(s) { return String(s).replace(/["\\]/g, '\\$&'); }

function refreshTimers() {
  $$('[data-timer]').forEach(function (el) {
    var id = el.dataset.timer, t = tget(id), left = tLeft(id), elp = tElapsed(id);
    var play = el.querySelector('[data-tplay]');
    play.textContent = t.running ? '⏸ Pause' : (t.elapsed > 0 && left > 0 ? '▶ Resume' : '▶ Start');
    play.classList.toggle('play', !t.running);
    el.classList.toggle('running', t.running);
    el.classList.toggle('finished', t.finished);
    el.querySelector('[data-tleft]').textContent = mmss(left);
    var pct = t.total ? Math.min(100, (1 - left / t.total) * 100) : 0;
    el.querySelector('[data-tfill]').style.width = pct + '%';
    var tracked = state.tracked[id] || 0;
    el.querySelector('[data-telapsed]').innerHTML = (t.finished ? '<span class="t-fin">⏰ Time khatam! Video tick kar do ya +5m lo.</span> · ' : '') + 'Is session: ' + mmss(elp) + ' · Kul tracked: ' + Math.round(tracked / 60) + ' min · Target ~' + Math.round(studySecOf(id) / 60) + ' min';
  });
  updateMini();
}
setInterval(function () {
  if (!activeId) return;
  var t = T[activeId]; if (!t || !t.running) return;
  var id = activeId;
  // log tracked time in 1s steps
  var left = tLeft(id);
  state.tracked[id] = (state.tracked[id] || 0) + 1;
  saveSoon();
  if (left <= 0) {
    t.elapsed += t.left; t.left = 0; t.running = false; t.finished = true;
    chime();
    toast('⏰ Time khatam! ' + (ITEMS[id] ? ITEMS[id].title : '').slice(0, 50));
    try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) {}
  }
  refreshTimers();
  if (Math.round(state.tracked[id]) % 30 === 0) updateFocusOnly();
}, 1000);
function updateFocusOnly() { updateAll(); }

/* audio chime */
var AC = null;
function unlockAudio() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {} }
function chime() {
  if (state.mute) return;
  try {
    unlockAudio(); if (!AC) return;
    var now = AC.currentTime;
    [[659.25, 0], [783.99, 0.22], [987.77, 0.44]].forEach(function (n) {
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = 'sine'; o.frequency.value = n[0];
      g.gain.setValueAtTime(0.0001, now + n[1]); g.gain.exponentialRampToValueAtTime(0.25, now + n[1] + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, now + n[1] + 0.9);
      o.connect(g); g.connect(AC.destination); o.start(now + n[1]); o.stop(now + n[1] + 1);
    });
  } catch (e) {}
}

/* sticky mini timer */
var mini = $('#miniTimer');
function updateMini() {
  if (!activeId || !T[activeId]) { mini.hidden = true; return; }
  var id = activeId, t = T[id];
  if (!t.running && t.elapsed <= 0 && !t.finished) { mini.hidden = true; return; }
  var el = document.querySelector('.day.active [data-timer="' + cssq(id) + '"]');
  var visible = false;
  if (el) { var r = el.getBoundingClientRect(); visible = r.bottom > 60 && r.top < window.innerHeight - 40; }
  mini.hidden = visible;
  var it = ITEMS[id] || {};
  $('#miniTitle').textContent = (t.finished ? '⏰ ' : (t.running ? '▶ ' : '⏸ ')) + (it.p ? it.p + ' #' + it.n + ' · ' : '') + (it.title || id);
  $('#miniLeft').textContent = mmss(tLeft(id)) + ' left';
  $('#miniElapsed').textContent = '· ' + mmss(tElapsed(id)) + ' hua';
  $('#miniFill').style.width = (t.total ? Math.min(100, (1 - tLeft(id) / t.total) * 100) : 0) + '%';
  $('#miniToggle').textContent = t.running ? '⏸' : '▶';
}
window.addEventListener('scroll', updateMini, { passive: true });
window.addEventListener('resize', updateMini);
$('#miniToggle').addEventListener('click', function () { if (!activeId) return; if (T[activeId].running) tPause(activeId); else tStart(activeId); });
$('#miniDone').addEventListener('click', function () { if (activeId) { var id = activeId; tDone(id); } });
$('#miniGo').addEventListener('click', function () {
  if (!activeId) return;
  var it = ITEMS[activeId]; if (!it) return;
  if (it.dayIdx !== cur) setDay(it.dayIdx, true);
  var el = document.getElementById('it-' + activeId); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

/* ---------------- events on items ---------------- */
track.addEventListener('change', function (e) {
  var c = e.target.closest('[data-tick]'); if (!c) return;
  var id = c.dataset.tick;
  if (c.checked) state.ticks[id] = true; else delete state.ticks[id];
  save(); refreshChecks(id); updateAll();
});
track.addEventListener('input', function (e) {
  var n = e.target.closest('[data-note]'); if (!n) return;
  var id = n.dataset.note;
  if (n.value.trim()) state.notes[id] = n.value; else delete state.notes[id];
  saveSoon();
  $$('[data-note="' + cssq(id) + '"]').forEach(function (o) { if (o !== n) o.value = n.value; });
  var item = n.closest('.item'); if (item) { var b = item.querySelector('[data-notebadge]'); if (b) b.hidden = !n.value.trim(); }
});
track.addEventListener('click', function (e) {
  var b;
  if ((b = e.target.closest('[data-tplay]'))) { var id = b.dataset.tplay; if (T[id] && T[id].running) tPause(id); else tStart(id); return; }
  if ((b = e.target.closest('[data-treset]'))) { tReset(b.dataset.treset); return; }
  if ((b = e.target.closest('[data-tplus]'))) { tPlus(b.dataset.tplus); return; }
  if ((b = e.target.closest('[data-notetoggle]'))) {
    var nid = b.dataset.notetoggle; state.openNotes[nid] = !state.openNotes[nid]; saveSoon();
    var area = b.parentElement.querySelector('[data-notearea]'); area.hidden = !state.openNotes[nid];
    b.textContent = (state.openNotes[nid] ? '▾' : '▸') + ' Notes';
    if (state.openNotes[nid]) area.querySelector('textarea').focus();
    return;
  }
  if ((b = e.target.closest('[data-add]'))) { openAdd(+b.dataset.add, null); return; }
  if ((b = e.target.closest('[data-cdel]'))) {
    var cid = b.dataset.cdel; if (!confirm('Isse delete kar dein?')) return;
    DAYS.forEach(function (d) { if (state.custom[d.date]) state.custom[d.date] = state.custom[d.date].filter(function (c) { return c.id !== cid; }); });
    delete state.ticks[cid]; delete state.notes[cid]; save(); renderAll(); toast('Delete ho gaya'); return;
  }
  if ((b = e.target.closest('[data-cedit]'))) {
    var eid = b.dataset.cedit, found = null, di = 0;
    DAYS.forEach(function (d, i) { customOf(d.date).forEach(function (c) { if (c.id === eid) { found = c; di = i; } }); });
    if (found) openAdd(di, found);
    return;
  }
});

/* ---------------- add / edit custom ---------------- */
var addDay = 0, editId = null, addTab = 'video', pendingImg = null;
function setTab(t) {
  addTab = t;
  $$('#addTabs .tab').forEach(function (b) { b.classList.toggle('active', b.dataset.tab === t); });
  $$('#addForm .pane').forEach(function (p) { p.hidden = p.dataset.pane !== t; });
}
$('#addTabs').addEventListener('click', function (e) { var b = e.target.closest('.tab'); if (b) setTab(b.dataset.tab); });
function openAdd(di, existing) {
  addDay = di; editId = existing ? existing.id : null; pendingImg = null;
  var f = $('#addForm'); f.reset(); $('#addErr').textContent = ''; $('#filePreview').innerHTML = '';
  setTab(existing ? existing.type : 'video');
  if (existing) {
    if (existing.type === 'video') { f.vtitle.value = existing.title || ''; f.vurl.value = existing.url || ''; f.vmin.value = existing.minutes || 30; }
    if (existing.type === 'note') { f.ntitle.value = existing.title || ''; f.ntext.value = existing.text || ''; }
    if (existing.type === 'file') { f.ftitle.value = existing.title || ''; f.furl.value = existing.url || ''; if (existing.dataUrl) { pendingImg = { dataUrl: existing.dataUrl, fileName: existing.fileName }; $('#filePreview').innerHTML = '<img src="' + esc(existing.dataUrl) + '" alt="">'; } }
  }
  $('#addTitle').textContent = (existing ? '✏️ Edit · ' : '➕ Apna Note / Video Jodo · ') + DAYS[di].short;
  $('#addModal').hidden = false;
}
$('#addForm').furl && 0;
$('[name=ffile]').addEventListener('change', function (e) {
  var file = e.target.files && e.target.files[0]; if (!file) return;
  if (file.size > 1.5 * 1024 * 1024) { $('#addErr').textContent = 'File bahut badi hai (' + (file.size / 1048576).toFixed(1) + ' MB). 1.5 MB se chhoti image lagao, ya link daalo.'; e.target.value = ''; return; }
  var r = new FileReader();
  r.onload = function () {
    // shrink large images to keep localStorage light
    var img = new Image();
    img.onload = function () {
      var max = 1280, w = img.width, h = img.height, sc = Math.min(1, max / Math.max(w, h));
      var c = document.createElement('canvas'); c.width = Math.round(w * sc); c.height = Math.round(h * sc);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      var out = file.type === 'image/png' && file.size < 400 * 1024 && sc === 1 ? r.result : c.toDataURL('image/jpeg', 0.82);
      pendingImg = { dataUrl: out, fileName: file.name };
      $('#filePreview').innerHTML = '<img src="' + out + '" alt="">'; $('#addErr').textContent = '';
    };
    img.onerror = function () { $('#addErr').textContent = 'Ye image padh nahi paya.'; };
    img.src = r.result;
  };
  r.readAsDataURL(file);
});
$('#addForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var f = e.target, err = $('#addErr'); err.textContent = '';
  var date = DAYS[addDay].date; state.custom[date] = state.custom[date] || [];
  var obj = editId ? state.custom[date].filter(function (c) { return c.id === editId; })[0] : null;
  var n;
  if (addTab === 'video') {
    var title = f.vtitle.value.trim(), url = safeUrl(f.vurl.value), mins = Math.max(1, Math.min(600, +f.vmin.value || 30));
    if (!title && !url) { err.textContent = 'Title ya URL daalo.'; return; }
    n = { type: 'video', title: title || url, url: url, minutes: mins };
  } else if (addTab === 'note') {
    var nt = f.ntitle.value.trim(), tx = f.ntext.value.trim();
    if (!nt && !tx) { err.textContent = 'Note likho.'; return; }
    n = { type: 'note', title: nt, text: tx };
  } else {
    var ft = f.ftitle.value.trim(), fu = f.furl.value.trim() ? safeUrl(f.furl.value) : '';
    if (f.furl.value.trim() && !fu) { err.textContent = 'URL sahi nahi lag raha.'; return; }
    if (!pendingImg && !fu) { err.textContent = 'Image chuno ya link daalo.'; return; }
    n = { type: 'file', title: ft, url: fu, dataUrl: pendingImg ? pendingImg.dataUrl : '', fileName: pendingImg ? pendingImg.fileName : '' };
  }
  if (obj) { if (obj.type !== n.type) { err.textContent = 'Type badal nahi sakte.'; return; } for (var k in n) obj[k] = n[k]; }
  else { n.id = uid(); n.created = Date.now(); state.custom[date].push(n); }
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (x) { if (!obj) state.custom[date].pop(); err.textContent = 'Storage full hai, chhoti image use karo.'; return; }
  closeModals(); renderAll(); toast(editId ? 'Update ho gaya ✓' : 'Jud gaya ✓');
});

/* ---------------- report + backup ---------------- */
function renderReport() {
  var all = Object.keys(ITEMS), done = all.filter(isDone).length, pct = all.length ? Math.round(done * 100 / all.length) : 0;
  var blocksTotal = 0, blocksDone = 0;
  DAYS.forEach(function (d) { d.blocks.forEach(function (b) { if (b.items.length) { blocksTotal++; if (b.items.every(function (it) { return isDone(it.id); })) blocksDone++; } }); });
  var h = '<div class="rep-hero"><div class="ring" style="--p:' + pct + '"><span>' + pct + '%</span></div><div class="rep-sub">' + done + ' / ' + all.length + ' items done · ' + blocksDone + ' / ' + blocksTotal + ' blocks complete</div></div>';
  h += '<div class="rep-grid">';
  ['NN', 'LLM'].forEach(function (p) {
    var pl = DATA.playlists[p], g = videoGroups(p);
    var rev = g.filter(function (v) { return v.kind === 'Revision'; }), nw = g.filter(function (v) { return v.kind === 'New'; });
    var rd = rev.filter(function (v) { return v.parts.every(isDone); }).length, nd = nw.filter(function (v) { return v.parts.every(isDone); }).length;
    var comp = rd + nd, pc = Math.round(comp * 100 / g.length);
    h += '<div class="rep-box"><h4>' + (p === 'NN' ? '🧠 ' : '🤖 ') + '<a href="' + esc(pl.url) + '" target="_blank" rel="noopener">' + esc(pl.name) + '</a></h4>';
    h += '<div class="rep-line"><span class="muted">Pehle dekh chuke</span><b>' + pl.watched + ' / ' + pl.total + '</b></div>';
    h += '<div class="rep-line"><span class="muted">Revision done (1.5x)</span><b>' + rd + ' / ' + rev.length + '</b></div>';
    h += '<div class="rep-line"><span class="muted">Naye videos done (1.25x)</span><b>' + nd + ' / ' + nw.length + '</b></div>';
    h += '<div class="rep-line"><span class="muted">Plan ke videos done</span><b>' + comp + ' / ' + g.length + '</b></div>';
    h += '<div class="mini-bar2"><i style="width:' + pc + '%"></i></div></div>';
  });
  var tot = 0; Object.keys(state.tracked).forEach(function (k) { tot += state.tracked[k] || 0; });
  var notesCount = Object.keys(state.notes).filter(function (k) { return (state.notes[k] || '').trim(); }).length;
  var customCount = 0; Object.keys(state.custom).forEach(function (k) { customCount += (state.custom[k] || []).length; });
  h += '<div class="rep-box"><h4>⏱ Focus time (timers se)</h4><div class="rep-line"><span class="muted">Kul tracked</span><b>' + Math.floor(tot / 3600) + 'h ' + Math.round((tot % 3600) / 60) + 'm</b></div><div class="rep-line"><span class="muted">Matlab</span><b>' + Math.round(tot / 60) + ' min</b></div></div>';
  h += '<div class="rep-box"><h4>📝 Notes & attachments</h4><div class="rep-line"><span class="muted">Video notes</span><b>' + notesCount + '</b></div><div class="rep-line"><span class="muted">Apne jode items</span><b>' + customCount + '</b></div></div>';
  h += '</div>';
  h += '<div class="rep-days"><h4>📅 Din-wise progress</h4>';
  DAYS.forEach(function (d, i) {
    var pr = dayProgress(i);
    h += '<div class="rep-day' + (pr.pct === 100 ? ' complete' : '') + '" data-goto="' + i + '"><span><b>' + esc(d.short) + '</b></span><div class="dbar"><i style="width:' + pr.pct + '%"></i></div><span class="cnt">' + pr.done + '/' + pr.total + (pr.pct === 100 ? ' ✓' : '') + '</span></div>';
  });
  h += '</div>';
  h += '<div class="backup"><button class="btn primary" type="button" id="btnExport">⬇️ Backup (Export JSON)</button><label class="btn" for="importFile">⬆️ Restore (Import JSON)</label><input type="file" id="importFile" accept="application/json,.json" hidden><button class="btn danger" type="button" id="btnResetAll">🗑 Sab reset</button><div class="hint">Ticks, notes, timers ka tracked time aur attachments isi browser mein save hote hain. Phone ↔ laptop le jaane ke liye backup file export/import karo.</div></div>';
  $('#reportBody').innerHTML = h;
}
function openReport() { renderReport(); $('#reportModal').hidden = false; }
function closeModals() { $('#reportModal').hidden = true; $('#addModal').hidden = true; }
$('#btnReport').addEventListener('click', openReport);
$('#overallBtn').addEventListener('click', openReport);
document.addEventListener('click', function (e) {
  if (e.target.closest('[data-close]')) closeModals();
  var g = e.target.closest('#reportBody [data-goto]');
  if (g) { closeModals(); setDay(+g.dataset.goto); }
  if (e.target.id === 'btnExport') exportJSON();
  if (e.target.id === 'btnResetAll') { if (confirm('Pakka? Saare ticks, notes aur attachments delete ho jayenge.')) { state = defaults(); save(); renderAll(); renderReport(); toast('Reset ho gaya'); } }
});
document.addEventListener('change', function (e) {
  if (e.target.id === 'importFile') {
    var f = e.target.files && e.target.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var d = JSON.parse(r.result); if (d && d.state) d = d.state;
        if (!d || typeof d !== 'object' || !d.ticks) throw new Error('bad');
        var s = defaults(); for (var k in s) if (d[k] !== undefined) s[k] = d[k];
        state = s; save(); renderAll(); renderReport(); toast('Restore ho gaya ✓');
      } catch (x) { toast('Ye backup file sahi nahi hai'); }
    };
    r.readAsText(f); e.target.value = '';
  }
});
function exportJSON() {
  save();
  var blob = new Blob([JSON.stringify({ app: 'ml-study-tracker', exported: new Date().toISOString(), state: state }, null, 2)], { type: 'application/json' });
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'ml-study-tracker-backup-' + todayISO() + '.json';
  document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  toast('Backup download ho gaya ✓');
}

/* ---------------- theme / mute ---------------- */
function applyTheme(t) { document.documentElement.setAttribute('data-theme', t); $('#btnTheme').textContent = t === 'dark' ? '🌙' : '☀️'; try { localStorage.setItem('mlst-theme', t); } catch (e) {} var m = $('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#0f1117' : '#f7f5f0'; }
applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');
$('#btnTheme').addEventListener('click', function () { applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); });
function applyMute() { $('#btnMute').textContent = state.mute ? '🔕' : '🔔'; }
applyMute();
$('#btnMute').addEventListener('click', function () { state.mute = !state.mute; save(); applyMute(); if (!state.mute) chime(); toast(state.mute ? 'Timer awaaz band 🔕' : 'Timer awaaz chalu 🔔'); });

/* ---------------- init ---------------- */
(function init() {
  var m = /#day-(\d)/.exec(location.hash || '');
  var t = todayISO(), idx = -1;
  DAYS.forEach(function (d, i) { if (d.date === t) idx = i; });
  if (m) idx = +m[1] - 1;
  cur = idx >= 0 && idx < 9 ? idx : 0;
  renderAll();
})();
})();
