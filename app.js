(function () {
'use strict';
var DATA = window.PLAN_DATA;
var DAYS = DATA.days;
var KEY = 'mlst-state-v1';
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

/* ---------------- state ---------------- */
var state = load();
function defaults() { return { v: 1, ticks: {}, notes: {}, tracked: {}, custom: {}, mute: false, openNotes: {}, watch: {}, timers: {} }; }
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
function ytId(u) { var m = /(?:[?&]v=|youtu\.be\/|\/embed\/|\/shorts\/)([A-Za-z0-9_-]{11})/.exec(String(u || '')); return m ? m[1] : ''; }
function thumbUrl(id) { return 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg'; }
var THUMB_ERR = "this.onerror=null;this.parentNode.classList.add('noimg')";
var RING_C = 163.36;
function ringSVG(cls, pct, label) {
  var off = RING_C * (1 - Math.max(0, Math.min(100, pct)) / 100);
  return '<div class="ring-wrap ' + cls + '"><svg viewBox="0 0 64 64" aria-hidden="true"><circle class="rg-bg" cx="32" cy="32" r="26"/><circle class="rg-fg" cx="32" cy="32" r="26" stroke-dasharray="' + RING_C.toFixed(2) + '" stroke-dashoffset="' + off.toFixed(2) + '"/></svg><div class="rg-label">' + label + '</div></div>';
}
var ART_NN = '<svg class="art" viewBox="0 0 220 140" aria-hidden="true"><g stroke="rgba(255,255,255,.35)" stroke-width="1.4"><path d="M30 30L95 22M30 30L95 70M30 70L95 22M30 70L95 70M30 70L95 118M30 110L95 70M30 110L95 118M95 22L160 45M95 22L160 95M95 70L160 45M95 70L160 95M95 118L160 45M95 118L160 95M160 45L205 70M160 95L205 70"/></g><g fill="#fff"><circle cx="30" cy="30" r="7" opacity=".9"/><circle cx="30" cy="70" r="7" opacity=".9"/><circle cx="30" cy="110" r="7" opacity=".9"/><circle cx="95" cy="22" r="8" opacity=".95"/><circle cx="95" cy="70" r="8" opacity=".95"/><circle cx="95" cy="118" r="8" opacity=".95"/><circle cx="160" cy="45" r="8"/><circle cx="160" cy="95" r="8"/><circle cx="205" cy="70" r="9"/></g></svg>';
var ART_LLM = '<svg class="art" viewBox="0 0 220 140" aria-hidden="true"><g fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.45)"><rect x="14" y="22" width="46" height="24" rx="7"/><rect x="70" y="22" width="38" height="24" rx="7"/><rect x="118" y="22" width="54" height="24" rx="7"/><rect x="14" y="58" width="60" height="24" rx="7"/><rect x="84" y="58" width="40" height="24" rx="7"/><rect x="134" y="58" width="34" height="24" rx="7"/><rect x="178" y="58" width="30" height="24" rx="7"/></g><g fill="#fff" font-family="ui-monospace,Menlo,monospace" font-size="11" font-weight="700" text-anchor="middle" opacity=".9"><text x="37" y="38">token</text><text x="89" y="38">embed</text><text x="145" y="38">attend</text><text x="44" y="74">GPT</text><text x="104" y="74">Q-K</text><text x="151" y="74">V</text></g><g stroke="rgba(255,255,255,.5)" stroke-width="1.5" fill="none"><path d="M20 112 C 60 88, 90 132, 130 106 S 190 90, 210 112"/></g><circle cx="210" cy="112" r="5" fill="#fff"/></svg>';
var ART_REVIEW = '<svg class="art sm" viewBox="0 0 120 80" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".95"><path d="M22 22h44M22 40h44M22 58h30"/><path d="M76 30l8 8 16-18"/><path d="M76 58l8 8 16-18" opacity=".6"/></g></svg>';
var ART_NOTE = '<svg class="art sm" viewBox="0 0 120 80" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".95"><path d="M34 12h40l14 14v42H34z"/><path d="M74 12v14h14"/><path d="M44 40h34M44 52h26"/></g></svg>';
var ART_LINK = '<svg class="art sm" viewBox="0 0 120 80" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".95"><path d="M52 30l-8 0a12 12 0 0 0 0 24l8 0"/><path d="M68 30l8 0a12 12 0 0 1 0 24l-8 0"/><path d="M48 42h24"/></g></svg>';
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

function thumbHTML(o) {
  var tag = o.play ? 'button' : 'div';
  var attrs = o.play ? ' type="button" data-play="' + esc(o.play) + '" aria-label="Player mein dekho"' : '';
  var h = '<' + tag + ' class="thumb ' + (o.artCls || '') + (o.img ? '' : ' art-thumb') + '"' + attrs + '>';
  if (o.img) h += '<img src="' + esc(o.img) + '" alt="" loading="lazy" decoding="async" onerror="' + THUMB_ERR + '">';
  if (o.art) h += '<div class="thumb-art">' + o.art + '</div>';
  h += '<span class="thumb-grad"></span>';
  if (o.badge) h += '<span class="thumb-badge ' + (o.badgeCls || '') + '">' + esc(o.badge) + '</span>';
  if (o.dur) h += '<span class="thumb-dur">' + esc(o.dur) + '</span>';
  if (o.play) h += '<span class="thumb-play"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span>';
  if (o.play) h += '<span class="thumb-resume" data-resume="' + esc(o.play) + '" hidden></span>';
  h += '<span class="thumb-done"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>';
  if (o.play) h += '<span class="watch-track"><span class="watch-fill" data-watchfill="' + esc(o.play) + '"></span></span><span class="watch-pct" data-watchpct="' + esc(o.play) + '" hidden></span>';
  h += '</' + tag + '>';
  return h;
}

/* ---------------- Miro & Quick Notes ---------------- */
var MN = window.MICRO_NOTES || {};
var SIR = window.SIR_LINKS || { strip: [], miro: [] };
var mnOpen = {};
try { mnOpen = JSON.parse(localStorage.getItem('mlst-mn-open') || '{}') || {}; } catch (e) { mnOpen = {}; }
var VID_OF = {};
DAYS.forEach(function (d) { d.blocks.forEach(function (b) { b.items.forEach(function (it) { if (it.type === 'video' && it.url) VID_OF[it.id] = ytId(it.url); }); }); });
function vidOfItem(id) { return VID_OF[id] || ''; }
function mnFlowHTML(flow) {
  return '<div class="mn-flow">' + flow.map(function (f, i) {
    return (i ? '<span class="mn-arrow">➜</span>' : '') + '<span class="mn-node n' + (i % 5) + '">' + esc(f) + '</span>';
  }).join('') + '</div>';
}
function mnLinksHTML(n) {
  var off = n.links.filter(function (l) { return l.kind === 'official'; });
  var ref = n.links.filter(function (l) { return l.kind !== 'official'; });
  var h = '';
  h += '<div class="mn-sec mn-official"><div class="mn-h">🧑‍🏫 Sir ke Official Links (video description se)</div><div class="mn-chips">';
  if (off.length) h += off.map(function (l) { return '<a class="mn-chip off" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>'; }).join('');
  else h += '<span class="mn-none">Is video ki description mein Sir ka code/notes link nahi diya gaya</span>';
  h += '<span class="mn-chip miro-missing" title="Description mein miro.com link nahi mila">🎨 Miro board: description mein public link nahi</span>';
  h += '</div></div>';
  if (ref.length) h += '<div class="mn-sec"><div class="mn-h">🔗 Companion links</div><div class="mn-chips">' + ref.map(function (l) { return '<a class="mn-chip" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>'; }).join('') + '</div></div>';
  return h;
}
function mnCardHTML(vid, itemId) {
  var n = MN[vid]; if (!n) return '';
  var h = '<div class="mn-card">';
  h += '<div class="mn-top"><span class="mn-key">' + esc(n.key) + '</span><span class="mn-src">Lecture description + chapters se quick notes</span></div>';
  h += mnFlowHTML(n.flow);
  h += '<div class="mn-tldr">⚡ ' + esc(n.tldr) + '</div>';
  if (n.formula) h += '<div class="mn-formula">🧮 ' + esc(n.formula) + '</div>';
  h += '<ul class="mn-points">' + n.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
  h += mnLinksHTML(n);
  if (n.chapters && n.chapters.length) {
    h += '<details class="mn-ch"><summary>⏱ Chapters (' + n.chapters.length + ')</summary><div class="mn-chlist">' + n.chapters.map(function (c) {
      var u = 'https://www.youtube.com/watch?v=' + vid + '&t=' + c.t + 's';
      return '<a href="' + u + '" target="_blank" rel="noopener"><b>' + ms(c.t) + '</b> ' + esc(c.title) + '</a>';
    }).join('') + '</div></details>';
  }
  h += '</div>';
  return h;
}
function mnBlock(id) {
  var vid = vidOfItem(id); if (!vid || !MN[vid]) return '';
  var open = !!mnOpen[vid];
  var n = MN[vid];
  var hasOff = n.links.some(function (l) { return l.kind === 'official'; });
  return '<div class="mn-wrap" data-mnwrap="' + vid + '"><button class="mn-toggle' + (open ? ' open' : '') + '" type="button" data-mntoggle="' + vid + '">' + (open ? '▾' : '▸') + ' 🎨 Miro & Quick Notes' + (hasOff ? ' <span class="mn-dot" title="Sir ka code/notes link hai">🧑‍🏫</span>' : '') + '</button>' +
    '<div class="mn-body" data-mnbody="' + vid + '"' + (open ? '' : ' hidden') + '>' + (open ? mnCardHTML(vid, id) : '') + '</div></div>';
}
function mnToggle(vid) {
  mnOpen[vid] = !mnOpen[vid];
  try { localStorage.setItem('mlst-mn-open', JSON.stringify(mnOpen)); } catch (e) {}
  $$('[data-mnbody="' + vid + '"]').forEach(function (b) { if (mnOpen[vid] && !b.innerHTML) b.innerHTML = mnCardHTML(vid); b.hidden = !mnOpen[vid]; });
  $$('[data-mntoggle="' + vid + '"]').forEach(function (t) { t.classList.toggle('open', !!mnOpen[vid]); t.firstChild.nodeValue = (mnOpen[vid] ? '▾' : '▸') + ' 🎨 Miro & Quick Notes'; });
}
function sirStripHTML(compact) {
  var h = '<div class="sir-strip' + (compact ? ' compact' : '') + '"><div class="sir-head">🎨 <b>Sir ke Official Notes & Links</b> <span class="sir-sub">Vizuara · Raj Dandekar</span></div>';
  h += '<div class="mn-chips">' + SIR.strip.map(function (l) { return '<a class="mn-chip off" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>'; }).join('') + '</div>';
  h += '<div class="sir-miro">🎨 <b>Miro boards:</b> ' + esc(SIR.note) + ' Har video ke code/notes Drive links us video ke "🎨 Miro & Quick Notes" mein hain. Agar Sir ne Miro link Telegram/members area mein diya hai, toh "➕ Apna Note / Video Jodo" se yahan attach kar sakte ho.</div>';
  return h + '</div>';
}
function noteBlock(id, note, open, ph) {
  return '<button class="note-toggle" type="button" data-notetoggle="' + esc(id) + '">' + (open ? '▾' : '▸') + ' 📝 Apna Note</button>' +
    '<div class="note-area" data-notearea="' + esc(id) + '"' + (open ? '' : ' hidden') + '><textarea data-note="' + esc(id) + '" placeholder="' + ph + '">' + esc(note) + '</textarea><div class="note-saved">Auto-save ✓</div></div>';
}
function itemHTML(it) {
  var done = isDone(it.id);
  var note = state.notes[it.id] || '';
  var open = !!state.openNotes[it.id];
  var h = '<div class="item vcard' + (done ? ' checked' : '') + (it.type === 'review' ? ' review-item' : '') + '" data-id="' + esc(it.id) + '" id="it-' + esc(it.id) + '">';
  if (it.type === 'review') {
    h += thumbHTML({ art: ART_REVIEW, artCls: 'art-review', badge: '📝 Review', badgeCls: 'b-review' });
  } else {
    var vid = ytId(it.url);
    h += thumbHTML({ play: it.id, img: vid ? thumbUrl(vid) : '', badge: it.p + ' #' + it.n, badgeCls: 'b-' + it.p, dur: ms(it.parts > 1 ? it.rawSec : it.fullSec), art: it.p === 'NN' ? ART_NN : ART_LLM, artCls: 'art-' + it.p.toLowerCase() });
  }
  h += '<div class="item-main"><label class="tick-wrap"><input type="checkbox" class="tick" data-tick="' + esc(it.id) + '"' + (done ? ' checked' : '') + ' aria-label="Tick karo"></label>';
  h += '<div class="item-body">';
  if (it.type === 'review') {
    h += '<div class="item-top"><span class="badge part">📝 Review task</span><span class="badge note-has" data-notebadge' + (note ? '' : ' hidden') + '>📝 note</span></div>';
    h += '<div class="note-card-title">' + esc(it.title) + '</div><div class="review-detail">' + esc(it.detail) + '</div>';
  } else {
    h += '<div class="item-top"><span class="vn ' + esc(it.p) + '">' + esc(it.p) + ' #' + it.n + '</span>';
    if (it.parts > 1) h += '<span class="badge part">Part ' + it.part + '/' + it.parts + ' · ' + ms(it.frm) + '–' + ms(it.to) + '</span>';
    h += '<span class="badge ' + esc(it.kind) + '">' + esc(it.kind) + '</span><span class="badge speed">▶ ' + esc(it.speed) + '</span>';
    h += '<span class="badge note-has" data-notebadge' + (note ? '' : ' hidden') + '>📝</span></div>';
    h += '<button class="item-title as-btn" type="button" data-play="' + esc(it.id) + '">' + esc(it.title) + '</button>';
    var meta = [];
    if (it.parts > 1) meta.push('🎬 ' + ms(it.rawSec) + ' part · poora ' + ms(it.fullSec));
    else meta.push('🎬 ' + ms(it.fullSec));
    meta.push('⏱ ~' + Math.round(it.studySec / 60) + 'm study');
    h += '<div class="item-meta"><span>' + meta.join('</span><span>') + '</span><button class="yt-link play-inline" type="button" data-play="' + esc(it.id) + '">▶ Play</button><a class="yt-link ext" data-ytout="' + esc(it.id) + '" href="' + esc(it.url) + '" target="_blank" rel="noopener">YouTube ↗</a></div>';
  }
  h += timerHTML(it.id);
  if (it.type !== 'review') h += mnBlock(it.id);
  h += noteBlock(it.id, note, open, 'Is video ke baare mein 1-2 line note...');
  h += '</div></div></div>';
  return h;
}

function studySecOf(id) { return ITEMS[id] ? ITEMS[id].studySec : 30 * 60; }

function timerHTML(id) {
  return '<div class="timer" data-timer="' + esc(id) + '">' +
    '<div class="tring">' +
      '<svg viewBox="0 0 64 64" aria-hidden="true"><circle class="rg-bg" cx="32" cy="32" r="26"/><circle class="rg-fg" data-tring cx="32" cy="32" r="26" stroke-dasharray="' + RING_C.toFixed(2) + '" stroke-dashoffset="0"/></svg>' +
      '<div class="tring-label"><span data-tleft></span><small>left</small></div>' +
    '</div>' +
    '<div class="timer-side">' +
      '<div class="timer-row">' +
      '<button class="t-btn play" type="button" data-tplay="' + esc(id) + '">▶ Start</button>' +
      '<button class="t-btn" type="button" data-treset="' + esc(id) + '" title="Timer reset" aria-label="Reset timer">↺ Reset</button>' +
      '<button class="t-btn" type="button" data-tplus="' + esc(id) + '">+5m</button>' +
      '<button class="t-btn pip-btn" type="button" data-pip="' + esc(id) + '" title="Timer ko YouTube ke upar float karo">📌 Float</button>' +
      '</div>' +
      '<div class="t-bar"><div class="t-fill" data-tfill></div></div>' +
      '<div class="t-elapsed" data-telapsed></div>' +
    '</div>' +
    '</div>';
}

function customHTML(c) {
  var h;
  var actions = '<span class="c-actions"><button class="btn small" type="button" data-cedit="' + esc(c.id) + '" aria-label="Edit">✏️</button><button class="btn small danger" type="button" data-cdel="' + esc(c.id) + '" aria-label="Delete">🗑</button></span>';
  if (c.type === 'video') {
    var done = isDone(c.id), note = state.notes[c.id] || '', open = !!state.openNotes[c.id];
    var vid = ytId(c.url);
    h = '<div class="citem item vcard' + (done ? ' checked' : '') + '" data-id="' + esc(c.id) + '" id="it-' + esc(c.id) + '" data-cid="' + esc(c.id) + '">';
    if (vid) h += thumbHTML({ play: c.id, img: thumbUrl(vid), badge: '🎬 Mera', badgeCls: 'b-custom', dur: '~' + (c.minutes || 30) + 'm', art: ART_LLM, artCls: 'art-custom' });
    else if (c.url) h += '<a class="thumb art-thumb art-custom" href="' + esc(c.url) + '" target="_blank" rel="noopener"><div class="thumb-art">' + ART_LINK + '</div><span class="thumb-grad"></span><span class="thumb-badge b-custom">🔗 Link</span></a>';
    else h += thumbHTML({ art: ART_LINK, artCls: 'art-custom', badge: '🎬 Mera', badgeCls: 'b-custom' });
    h += '<div class="item-main"><label class="tick-wrap"><input type="checkbox" class="tick" data-tick="' + esc(c.id) + '"' + (done ? ' checked' : '') + ' aria-label="Tick karo"></label><div class="item-body">';
    h += '<div class="item-top"><span class="vn custom">🎬 Mera video</span><span class="badge note-has" data-notebadge' + (note ? '' : ' hidden') + '>📝</span>' + actions + '</div>';
    if (vid) h += '<button class="item-title as-btn" type="button" data-play="' + esc(c.id) + '">' + esc(c.title) + '</button><div class="item-meta"><button class="yt-link play-inline" type="button" data-play="' + esc(c.id) + '">▶ Play</button><a class="yt-link ext" data-ytout="' + esc(c.id) + '" href="' + esc(c.url) + '" target="_blank" rel="noopener">YouTube ↗</a></div>';
    else if (c.url) h += '<a class="item-title" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.title) + '</a><div class="item-meta"><a class="yt-link ext" href="' + esc(c.url) + '" target="_blank" rel="noopener">🔗 Link kholo ↗</a></div>';
    else h += '<div class="item-title">' + esc(c.title) + '</div>';
    h += '<div class="item-meta"><span>⏱ ~' + (c.minutes || 30) + 'm study</span></div>';
    h += timerHTML(c.id);
    h += noteBlock(c.id, note, open, 'Note likh...');
    h += '</div></div></div>';
    return h;
  }
  h = '<div class="citem visual-c' + (c.type === 'note' ? ' is-note' : ' is-file') + '" data-cid="' + esc(c.id) + '">';
  var fy = c.type === 'file' && !c.dataUrl ? ytId(c.url) : '';
  if (c.type === 'file' && c.dataUrl) h += '<a class="thumb img-thumb" href="' + esc(c.dataUrl) + '" target="_blank" rel="noopener"><img src="' + esc(c.dataUrl) + '" alt="' + esc(c.title || 'attachment') + '"><span class="thumb-badge b-custom">🖼 Image</span></a>';
  else if (fy) h += '<a class="thumb" href="' + esc(c.url) + '" target="_blank" rel="noopener"><img src="' + thumbUrl(fy) + '" alt="" loading="lazy" onerror="' + THUMB_ERR + '"><span class="thumb-grad"></span><span class="thumb-badge b-custom">▶ YouTube</span></a>';
  else if (c.type === 'note') h += '<div class="thumb art-thumb art-note"><div class="thumb-art">' + ART_NOTE + '</div><span class="thumb-grad"></span><span class="thumb-badge b-custom">📝 Note</span></div>';
  else h += '<div class="thumb art-thumb art-link"><div class="thumb-art">' + ART_LINK + '</div><span class="thumb-grad"></span><span class="thumb-badge b-custom">📎 Link</span></div>';
  h += '<div class="c-body"><div class="item-top"><span class="vn custom">' + (c.type === 'note' ? '📝 Mera note' : (c.dataUrl ? '🖼 Image' : '📎 File / Link')) + '</span>' + actions + '</div>';
  if (c.title) h += '<div class="note-card-title">' + esc(c.title) + '</div>';
  if (c.type === 'note') h += '<div class="note-text">' + esc(c.text) + '</div>';
  if (c.type === 'file') {
    if (c.url) h += '<div><a class="yt-link ext" href="' + esc(c.url) + '" target="_blank" rel="noopener">🔗 ' + esc(c.url) + ' ↗</a></div>';
    if (c.fileName) h += '<div class="c-meta">' + esc(c.fileName) + '</div>';
  }
  h += '</div></div>';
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

function dayTheme(di) {
  var nn = 0, llm = 0;
  DAYS[di].blocks.forEach(function (b) { b.items.forEach(function (it) { if (it.p === 'NN') nn++; if (it.p === 'LLM') llm++; }); });
  if (di === 8) return 'final';
  if (nn && llm) return 'mix';
  return llm ? 'llm' : 'nn';
}
function rhythmHTML(di) {
  var segs = di === 0
    ? [['study', 'Shaam', 6 * 60, 15], ['free', '🌙', 15, 0]]
    : [['study', '☀️ Dopahar', 12 * 60 + 30, 4 * 60 + 55 - (12 * 60 + 30)], ['buf', '🥪', 0, 35], ['gym', '🏋️ Gym', 0, 120], ['food', '🍽', 0, 45], ['study night', '🌙 Raat', 0, 11 * 60 + 45 - (8 * 60 + 15)]];
  if (di === 0) segs = [['study', '🌆 6:00 PM – 12:15 AM · 7 blocks', 1, 1]];
  var total = segs.reduce(function (a, x) { return a + x[3]; }, 0);
  return '<div class="rhythm" aria-label="Din ka rhythm">' + segs.map(function (x) {
    return '<div class="rseg ' + x[0] + '" style="flex:' + (x[3] / total).toFixed(3) + '"><span>' + x[1] + '</span></div>';
  }).join('') + '</div>';
}
function dayHTML(d, di) {
  var s = dayStats(di), pr = dayProgress(di);
  var theme = dayTheme(di);
  var art = theme === 'nn' ? ART_NN : (theme === 'llm' ? ART_LLM : (theme === 'final' ? ART_REVIEW : ART_NN));
  var h = '<section class="day" data-day="' + di + '"><div class="day-card">';
  h += '<div class="hero hero-' + theme + '"><div class="hero-art">' + art + '</div><div class="hero-glow"></div>';
  h += '<div class="hero-main"><div class="hero-kicker">Din ' + (di + 1) + ' / 9' + (d.date === todayISO() ? ' · <span class="aaj">Aaj</span>' : '') + '</div>';
  h += '<div class="day-date">' + esc(d.weekday) + '<small>' + esc(d.short.replace(/^\w+\s/, '')) + ' 2026</small></div>';
  h += '<div class="target"><span class="tg-k">🎯 Target</span> <b>' + esc(d.target) + '</b></div>';
  h += '<div class="pills"><span class="pill">🎬 ' + s.videos + ' videos</span><span class="pill">📼 ' + hm(s.raw) + '</span><span class="pill">⏱ ~' + hm(s.st) + ' study</span><span class="pill focus" data-dayfocus>🔥 ' + Math.round(dayFocusSec(di) / 60) + 'm focus</span></div></div>';
  h += '<div class="hero-ring" data-dayring>' + ringSVG('day-ring' + (pr.pct === 100 ? ' done' : ''), pr.pct, '<b data-daybadge>' + pr.pct + '%</b><small data-dayprogtext>' + pr.done + '/' + pr.total + '</small>') + '</div>';
  h += rhythmHTML(di);
  h += '<div class="bar daybar" hidden><div class="bar-fill" data-dayfill style="width:' + pr.pct + '%"></div></div>';
  h += '</div>';
  h += sirStripHTML(true);
  d.blocks.forEach(function (b, bi) {
    var allDone = b.items.length && b.items.every(function (it) { return isDone(it.id); });
    h += '<div class="block' + (allDone ? ' done' : '') + '" data-block="' + bi + '"><div class="block-head"><span class="block-n">' + (allDone ? '✅' : '◻') + ' Block ' + b.n + '</span><span class="block-time">' + esc(b.start) + ' – ' + esc(b.end) + '</span><span class="block-meta">' + (b.label === 'Night' ? '🌙' : b.label === 'Afternoon' ? '☀️' : '🌆') + ' ' + esc(b.label) + '</span>';
    var tag = b.items.filter(function (it) { return it.type === 'review'; })[0];
    if (tag) h += '<span class="block-tag">' + esc(tag.title) + '</span>';
    var bst = b.items.reduce(function (a, it) { return a + (it.type === 'review' ? it.studyMin * 60 : it.studySec); }, 0);
    if (bst) h += '<span class="block-load">~' + Math.round(bst / 60) + 'm</span>';
    h += '</div><div class="block-items">';
    b.items.forEach(function (it) { h += itemHTML(it); });
    h += '</div></div>';
    if (b.gapAfter) h += '<div class="gap"><span>🥪 Buffer<br><small>4:55–5:30</small></span><span>🏋️ Gym<br><small>5:30–7:30</small></span><span>🍽 Dinner<br><small>7:30–8:15</small></span><span>🌙 Night<br><small>8:15 →</small></span></div>';
  });
  var cs = customOf(d.date);
  h += '<div class="custom-section"><div class="custom-head"><h3>📌 Mere notes & attachments</h3><button class="btn add-btn" type="button" data-add="' + di + '">➕ Apna Note / Video Jodo</button></div>';
  h += '<div class="custom-list' + (cs.length ? '' : ' empty') + '">' + (cs.length ? cs.map(customHTML).join('') : '<div class="custom-empty"><div class="ce-art">' + ART_NOTE + '</div><span>Apna video link, note ya screenshot yahan jodo</span></div>') + '</div></div>';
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
  refreshWatch();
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
    var b = sec.querySelector('[data-daybadge]'); b.textContent = pr.pct === 100 ? '✓' : pr.pct + '%';
    var rg = sec.querySelector('[data-dayring] .ring-wrap'); if (rg) { rg.classList.toggle('done', pr.pct === 100); var fg = rg.querySelector('.rg-fg'); if (fg) fg.style.strokeDashoffset = (RING_C * (1 - pr.pct / 100)).toFixed(2); }
    sec.querySelector('[data-dayprogtext]').textContent = pr.done + ' / ' + pr.total + ' done';
    sec.querySelector('[data-dayfill]').style.width = pr.pct + '%';
    sec.querySelector('[data-dayfocus]').textContent = '🔥 ' + Math.round(dayFocusSec(i) / 60) + 'm focus';
    d.blocks.forEach(function (bl, bi) {
      var el = sec.querySelector('.block[data-block="' + bi + '"]');
      if (el) { var bd = bl.items.length > 0 && bl.items.every(function (it) { return isDone(it.id); }); el.classList.toggle('done', bd); var bn = el.querySelector('.block-n'); if (bn) bn.textContent = (bd ? '✅' : '◻') + ' Block ' + bl.n; }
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
function persistTimers() {
  var o = {};
  Object.keys(T).forEach(function (k) {
    var t = T[k], base = studySecOf(k);
    var left = t.running ? Math.max(0, (t.endAt - Date.now()) / 1000) : t.left;
    var el = t.elapsed + (t.running ? Math.max(0, t.left - left) : 0);
    if (Math.abs(left - base) < 1 && el < 1 && Math.abs(t.total - base) < 1 && !t.finished) return;
    o[k] = { total: Math.round(t.total), left: Math.round(left), elapsed: Math.round(el), finished: !!t.finished };
  });
  state.timers = o;
  saveSoon();
}
function restoreTimers() {
  var o = state.timers || {};
  Object.keys(o).forEach(function (k) {
    var p = o[k] || {};
    T[k] = { total: +p.total || studySecOf(k), left: Math.max(0, +p.left || 0), elapsed: Math.max(0, +p.elapsed || 0), running: false, endAt: 0, finished: !!p.finished };
  });
}
/* Stop EVERY timer except keep (keep = null stops all). Guarantees one running timer. */
function stopAllExcept(keep) {
  Object.keys(T).forEach(function (k) {
    var t = T[k];
    if (k !== keep && t.running) {
      var left = Math.max(0, (t.endAt - Date.now()) / 1000);
      t.elapsed += Math.max(0, t.left - left); t.left = left; t.running = false;
    }
  });
}
function pauseActive() {
  if (activeId && T[activeId] && T[activeId].running) {
    var t = T[activeId]; var left = tLeft(activeId); t.elapsed += t.left - left; t.left = left;
  }
  stopAllExcept(null);
}
function tStart(id) {
  var t = tget(id);
  stopAllExcept(id);
  if (activeId && activeId !== id) activeId = null;
  if (t.finished && t.left <= 0) { t.left = t.total; t.finished = false; t.elapsed = 0; }
  unlockAudio();
  if (!t.running) { t.running = true; t.endAt = Date.now() + t.left * 1000; }
  activeId = id;
  persistTimers();
  refreshTimers();
}
function tPause(id) {
  if (T[id] && T[id].running) { var t = T[id]; var left = tLeft(id); t.elapsed += t.left - left; t.left = left; t.running = false; }
  persistTimers(); refreshTimers();
}
function tReset(id) {
  var t = tget(id);
  var s = studySecOf(id);
  t.running = false; t.total = s; t.left = s; t.elapsed = 0; t.finished = false; t.endAt = 0;
  if (activeId === id) activeId = null;
  persistTimers();
  refreshTimers();
  toast('↺ Timer reset');
}
function tPlus(id) {
  var t = tget(id);
  var wasRunning = t.running && activeId === id;
  if (wasRunning) { var left = tLeft(id); t.elapsed += t.left - left; t.left = left; t.running = false; }
  t.left += 300; t.total += 300; t.finished = false;
  if (wasRunning) { stopAllExcept(id); t.running = true; t.endAt = Date.now() + t.left * 1000; activeId = id; }
  persistTimers();
  refreshTimers();
}
function tDone(id) { if (T[id]) { if (T[id].running) { var left = tLeft(id); T[id].elapsed += T[id].left - left; T[id].left = left; } T[id].running = false; } if (activeId === id) activeId = null; state.ticks[id] = true; save(); refreshChecks(id); updateAll(); persistTimers(); refreshTimers(); toast('Done ✅ Shabash!'); }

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
    var rem = t.total ? left / t.total : 1;
    var zone = t.finished || rem <= 0.2 ? 'hot' : rem <= 0.5 ? 'warn' : 'ok';
    el.classList.remove('z-ok', 'z-warn', 'z-hot'); el.classList.add('z-' + zone);
    el.querySelector('[data-tfill]').style.width = pct + '%';
    var ring = el.querySelector('[data-tring]');
    if (ring) ring.style.strokeDashoffset = (RING_C * (1 - rem)).toFixed(2);
    var tracked = state.tracked[id] || 0;
    el.querySelector('[data-telapsed]').innerHTML = (t.finished ? '<span class="t-fin">⏰ Time khatam!</span> ' : '') + '<span>⏳ ' + mmss(elp) + '</span><span>📊 ' + Math.round(tracked / 60) + 'm</span><span>🎯 ~' + Math.round(studySecOf(id) / 60) + 'm</span>';
  });
  updateMini();
  if (typeof renderPip === 'function') renderPip();
}
setInterval(function () {
  // safety: never let more than one timer run
  var runningIds = Object.keys(T).filter(function (k) { return T[k].running; });
  if (runningIds.length > 1 || (runningIds.length === 1 && runningIds[0] !== activeId)) {
    var keep = (activeId && T[activeId] && T[activeId].running) ? activeId : runningIds[0];
    stopAllExcept(keep); activeId = keep;
  }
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
    persistTimers();
  }
  if (Math.round(state.tracked[id] || 0) % 5 === 0) persistTimers();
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
function thumbFor(id) {
  var img = document.querySelector('[data-id="' + cssq(id) + '"] .thumb img');
  if (img && !img.parentNode.classList.contains('noimg')) return img.getAttribute('src');
  return '';
}
var mini = $('#miniTimer');
function updateMini() {
  if (!activeId || !T[activeId]) { mini.hidden = true; return; }
  var id = activeId, t = T[id];
  if (!t.running && t.elapsed <= 0 && !t.finished) { mini.hidden = true; return; }
  mini.hidden = false;
  var it = ITEMS[id] || {};
  $('#miniTitle').textContent = (t.finished ? '⏰ ' : (t.running ? '▶ ' : '⏸ ')) + (it.p ? it.p + ' #' + it.n + ' · ' : '') + (it.title || id);
  $('#miniLeft').textContent = mmss(tLeft(id)) + ' left';
  $('#miniElapsed').textContent = '· ' + mmss(tElapsed(id)) + ' hua';
  var mpct = t.total ? Math.min(100, (1 - tLeft(id) / t.total) * 100) : 0;
  $('#miniFill').style.width = mpct + '%';
  var mrem = t.total ? tLeft(id) / t.total : 1;
  var mzone = t.finished || mrem <= 0.2 ? 'hot' : mrem <= 0.5 ? 'warn' : 'ok';
  mini.classList.remove('z-ok', 'z-warn', 'z-hot'); mini.classList.add('z-' + mzone);
  var mr = $('#miniRingFg'); if (mr) mr.style.strokeDashoffset = (RING_C * (1 - mrem)).toFixed(2);
  var mt = $('#miniThumb');
  if (mt) {
    var src = thumbFor(id);
    if (src) { if (mt.getAttribute('src') !== src) mt.setAttribute('src', src); mt.hidden = false; $('#miniArt').hidden = true; }
    else { mt.hidden = true; $('#miniArt').hidden = false; }
  }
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
  var yx = e.target.closest('a[data-ytout]');
  if (yx) { // user gesture: start this video's timer + float PiP, YouTube opens in new tab as usual
    try { var yid = yx.dataset.ytout; var yt = tget(yid); if (!(yt.running && activeId === yid)) tStart(yid); openPip(); } catch (err) {}
    return;
  }
  if ((b = e.target.closest('[data-play]'))) { openPlayer(b.dataset.play); return; }
  if ((b = e.target.closest('[data-tplay]'))) { var id = b.dataset.tplay; if (T[id] && T[id].running) tPause(id); else tStart(id); return; }
  if ((b = e.target.closest('[data-treset]'))) { tReset(b.dataset.treset); return; }
  if ((b = e.target.closest('[data-pip]'))) { var pid = b.dataset.pip; var pt = tget(pid); if (!(pt.running && activeId === pid) && !pt.finished) tStart(pid); else { activeId = activeId || pid; } openPip(); return; }
  if ((b = e.target.closest('[data-tplus]'))) { tPlus(b.dataset.tplus); return; }
  if ((b = e.target.closest('[data-mntoggle]'))) { mnToggle(b.dataset.mntoggle); return; }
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
  updateYtPreview();
}
function updateYtPreview() {
  var pv = $('#ytPreview'); if (!pv) return;
  var f = $('#addForm');
  var v = addTab === 'video' ? ytId(f.vurl.value) : '';
  pv.hidden = !v;
  pv.innerHTML = v ? '<img src="' + thumbUrl(v) + '" alt=""><span>YouTube thumbnail mil gaya ✓</span>' : '';
}
$('#addForm').addEventListener('input', function (e) { if (e.target.name === 'vurl') updateYtPreview(); });
$('#addTabs').addEventListener('click', function () { setTimeout(updateYtPreview, 0); });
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
function donut(pct, label, sub, cls) {
  return '<div class="donut-card ' + cls + '">' + ringSVG('donut', pct, '<b>' + pct + '%</b>') + '<div class="donut-label">' + label + '</div><div class="donut-sub">' + sub + '</div></div>';
}
function renderReport() {
  var all = Object.keys(ITEMS), done = all.filter(isDone).length, pct = all.length ? Math.round(done * 100 / all.length) : 0;
  var blocksTotal = 0, blocksDone = 0;
  DAYS.forEach(function (d) { d.blocks.forEach(function (b) { if (b.items.length) { blocksTotal++; if (b.items.every(function (it) { return isDone(it.id); })) blocksDone++; } }); });
  var stats = {};
  ['NN', 'LLM'].forEach(function (p) {
    var g = videoGroups(p);
    var rev = g.filter(function (v) { return v.kind === 'Revision'; }), nw = g.filter(function (v) { return v.kind === 'New'; });
    var rd = rev.filter(function (v) { return v.parts.every(isDone); }).length, nd = nw.filter(function (v) { return v.parts.every(isDone); }).length;
    stats[p] = { g: g, rev: rev, nw: nw, rd: rd, nd: nd, comp: rd + nd, pc: g.length ? Math.round((rd + nd) * 100 / g.length) : 0 };
  });
  var h = '<div class="donuts">';
  h += donut(pct, '🏁 Overall', done + '/' + all.length + ' items · ' + blocksDone + '/' + blocksTotal + ' blocks', 'd-all');
  h += donut(stats.NN.pc, '🧠 Neural Nets', stats.NN.comp + '/' + stats.NN.g.length + ' videos', 'd-nn');
  h += donut(stats.LLM.pc, '🤖 LLMs', stats.LLM.comp + '/' + stats.LLM.g.length + ' videos', 'd-llm');
  h += '</div>';
  h += '<div class="rep-grid">';
  ['NN', 'LLM'].forEach(function (p) {
    var pl = DATA.playlists[p], st = stats[p];
    h += '<div class="rep-box ' + (p === 'NN' ? 'nn' : 'llm') + '"><h4>' + (p === 'NN' ? '🧠 ' : '🤖 ') + '<a href="' + esc(pl.url) + '" target="_blank" rel="noopener">' + esc(pl.name) + ' ↗</a></h4>';
    h += '<div class="rep-line"><span class="muted">Pehle dekhe</span><b>' + pl.watched + '/' + pl.total + '</b></div>';
    h += '<div class="rep-line"><span class="muted">🔁 Revision (1.5x)</span><b>' + st.rd + '/' + st.rev.length + '</b></div>';
    h += '<div class="mini-bar2"><i style="width:' + (st.rev.length ? st.rd * 100 / st.rev.length : 0) + '%"></i></div>';
    h += '<div class="rep-line"><span class="muted">✨ Naye (1.25x)</span><b>' + st.nd + '/' + st.nw.length + '</b></div>';
    h += '<div class="mini-bar2 new"><i style="width:' + (st.nw.length ? st.nd * 100 / st.nw.length : 0) + '%"></i></div></div>';
  });
  var tot = 0; Object.keys(state.tracked).forEach(function (k) { tot += state.tracked[k] || 0; });
  var notesCount = Object.keys(state.notes).filter(function (k) { return (state.notes[k] || '').trim(); }).length;
  var customCount = 0; Object.keys(state.custom).forEach(function (k) { customCount += (state.custom[k] || []).length; });
  var watchCount = Object.keys(state.watch || {}).length;
  h += '<div class="rep-box"><h4>⏱ Focus time</h4><div class="big-num">' + Math.floor(tot / 3600) + 'h ' + String(Math.round((tot % 3600) / 60)).padStart(2, '0') + 'm</div><div class="rep-line"><span class="muted">timers se tracked</span><b>' + Math.round(tot / 60) + ' min</b></div></div>';
  h += '<div class="rep-box"><h4>📝 Notes & extras</h4><div class="rep-line"><span class="muted">Video notes</span><b>' + notesCount + '</b></div><div class="rep-line"><span class="muted">Apne jode items</span><b>' + customCount + '</b></div><div class="rep-line"><span class="muted">▶ Watch progress</span><b>' + watchCount + ' videos</b></div></div>';
  h += '</div>';
  // milestones
  var reviewIds = [];
  DAYS.forEach(function (d) { d.blocks.forEach(function (b) { b.items.forEach(function (it) { if (it.type === 'review' || it.review) reviewIds.push(it.id); }); }); });
  var ms_ = [
    ['🔁', 'NN Revision Done', stats.NN.rev.length > 0 && stats.NN.rd === stats.NN.rev.length],
    ['🧠', 'NN Complete', stats.NN.comp === stats.NN.g.length],
    ['🔁', 'LLM Revision Done', stats.LLM.rev.length > 0 && stats.LLM.rd === stats.LLM.rev.length],
    ['🤖', 'LLM Complete', stats.LLM.comp === stats.LLM.g.length],
    ['👹', 'Final Boss Done', reviewIds.length > 0 && reviewIds.every(isDone)]
  ];
  h += '<div class="milestones"><h4>🏆 Milestones</h4><div class="ms-row">' + ms_.map(function (m) {
    return '<div class="ms' + (m[2] ? ' got' : '') + '"><div class="ms-ico">' + (m[2] ? m[0] : '🔒') + '</div><div class="ms-name">' + m[1] + '</div></div>';
  }).join('') + '</div></div>';
  // vertical bar chart
  h += '<div class="rep-days"><h4>📅 Din-wise progress</h4><div class="chart">';
  DAYS.forEach(function (d, i) {
    var pr = dayProgress(i);
    h += '<button type="button" class="cbar' + (pr.pct === 100 ? ' complete' : '') + (i === cur ? ' cur' : '') + '" data-goto="' + i + '" title="' + esc(d.short) + '"><span class="cbar-pct">' + (pr.pct === 100 ? '✓' : pr.pct + '%') + '</span><span class="cbar-track"><span class="cbar-fill" style="height:' + Math.max(pr.pct, 3) + '%"></span></span><span class="cbar-day">' + esc(d.short.split(' ')[1]) + '<small>' + esc(d.short.split(' ')[0]) + '</small></span></button>';
  });
  h += '</div></div>';
  h += '<div class="backup"><button class="btn primary" type="button" id="btnExport">⬇️ Backup (Export JSON)</button><label class="btn" for="importFile">⬆️ Restore (Import JSON)</label><input type="file" id="importFile" accept="application/json,.json" hidden><button class="btn danger" type="button" id="btnResetAll">🗑 Sab reset</button><div class="hint">Ticks, notes, watch progress, timer time aur attachments isi browser mein save hote hain. Phone ↔ laptop ke liye backup export/import karo.</div></div>';
  $('#reportBody').innerHTML = h;
}
function openReport() { renderReport(); $('#reportModal').hidden = false; }
function closeModals() { $('#reportModal').hidden = true; $('#addModal').hidden = true; if (typeof closePlayer === 'function' && playerOpen) closePlayer(); }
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


/* ---------------- watch progress + in-app YouTube player ---------------- */
var SRC = {}; // id -> source info
DAYS.forEach(function (d) { d.blocks.forEach(function (b) { b.items.forEach(function (it) {
  if (it.type === 'video') SRC[it.id] = { id: it.id, vid: ytId(it.url), url: it.url, title: it.title, p: it.p, n: it.n, start: it.parts > 1 ? it.frm : 0, end: it.parts > 1 ? it.to : 0, parts: it.parts, part: it.part, speed: parseFloat(it.speed) || 1, kind: it.kind };
}); }); });
function customSrc(id) {
  var found = null;
  DAYS.forEach(function (d) { customOf(d.date).forEach(function (c) { if (c.id === id && c.type === 'video') found = c; }); });
  if (!found) return null;
  var v = ytId(found.url); if (!v) return null;
  return { id: id, vid: v, url: found.url, title: found.title, start: 0, end: 0, parts: 1, part: 1, speed: 1, custom: true };
}
function srcOf(id) { return SRC[id] || customSrc(id); }
function watchOf(id) { return (state.watch && state.watch[id]) || null; }

function refreshWatch() {
  $$('[data-watchfill]').forEach(function (f) {
    var id = f.dataset.watchfill, w = watchOf(id);
    var pct = w ? Math.max(0, Math.min(100, w.watchedPct || 0)) : 0;
    if (isDone(id) && pct < 100 && w) pct = Math.max(pct, 90);
    f.style.width = pct + '%';
    var thumb = f.closest('.thumb');
    var pill = thumb && thumb.querySelector('[data-watchpct]');
    var res = thumb && thumb.querySelector('[data-resume]');
    if (pill) { pill.hidden = !(pct > 0); pill.textContent = Math.round(pct) + '%'; }
    if (res) {
      var partial = w && pct >= 1 && pct < 90 && !isDone(id);
      res.hidden = !partial;
      if (partial) res.textContent = '▶ Resume ' + ms(w.lastSec || 0);
    }
    if (thumb) thumb.classList.toggle('watched-some', pct > 0);
  });
}

var ytReady = false, ytLoading = false, ytQueue = [];
function loadYT(cb) {
  if (window.YT && window.YT.Player) { ytReady = true; cb(); return; }
  ytQueue.push(cb);
  if (ytLoading) return;
  ytLoading = true;
  var prev = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = function () { if (typeof prev === 'function') prev(); ytReady = true; var q = ytQueue; ytQueue = []; q.forEach(function (f) { f(); }); };
  var sc = document.createElement('script'); sc.src = 'https://www.youtube.com/iframe_api'; sc.async = true;
  sc.onerror = function () { toast('YouTube player load nahi hua. Internet check karo.'); };
  document.head.appendChild(sc);
}

var player = null, playerOpen = false, curPlayId = null, curSrc = null, pollT = null, autoTimerFor = null, endedPart = false;
var PSPEEDS = [1, 1.25, 1.5, 1.75, 2];
var curSpeed = 1;

function autoStartTimer(id) {
  var t = tget(id);
  if (t.finished) return;
  if (t.running && activeId === id) return;
  tStart(id);
}
function syncTimerButtons() { /* refreshTimers already updates labels */ }

function openPlayer(id) {
  var src = srcOf(id);
  if (!src) { toast('Is video ka YouTube link nahi mila'); return; }
  curPlayId = id; curSrc = src; endedPart = false;
  curSpeed = src.speed || 1;
  var modal = $('#playerModal');
  modal.hidden = false; playerOpen = true;
  document.body.classList.add('player-open');
  $('#plTitle').textContent = (src.p ? src.p + ' #' + src.n + ' · ' : '') + src.title;
  var meta = [];
  if (src.parts > 1) meta.push('Part ' + src.part + '/' + src.parts + ' · ' + ms(src.start) + '–' + ms(src.end));
  if (src.kind) meta.push(src.kind);
  $('#plMeta').textContent = meta.join(' · ');
  $('#plExt').href = src.url;
  renderSpeedBtn();
  updatePlayerProgress();
  // timer auto-starts as soon as the video is opened
  autoStartTimer(id);
  refreshTimers();
  loadYT(function () { createOrLoad(src); });
  var pm = $('#plMn'); if (pm) { var pv = src.vid || ytId(src.url); pm.innerHTML = (pv && MN[pv]) ? mnBlock(id) : ''; }
}
function createOrLoad(src) {
  if (!playerOpen) return;
  var w = watchOf(src.id);
  var startAt = src.start || 0;
  if (w && w.lastSec > startAt + 3 && (!src.end || w.lastSec < src.end - 5) && (w.watchedPct || 0) < 98) startAt = w.lastSec;
  if (player && player.loadVideoById) {
    try { player.loadVideoById({ videoId: src.vid, startSeconds: startAt }); return; } catch (e) {}
  }
  $('#plFrame').innerHTML = '<div id="ytHost"></div>';
  try {
    player = new YT.Player('ytHost', {
      videoId: src.vid,
      width: '100%', height: '100%',
      playerVars: { autoplay: 1, start: Math.floor(startAt), rel: 0, modestbranding: 1, playsinline: 1, origin: location.origin },
      events: { onReady: onPlReady, onStateChange: onPlState, onError: function () { toast('Ye video embed nahi ho paya. "YouTube ↗" se kholo.'); } }
    });
  } catch (e) { toast('Player start nahi hua'); }
}
function onPlReady(e) {
  try { e.target.playVideo(); } catch (x) {}
  applySpeed();
}
function applySpeed() {
  if (!player || !player.setPlaybackRate) return;
  try {
    var rates = player.getAvailablePlaybackRates ? player.getAvailablePlaybackRates() : PSPEEDS;
    var r = curSpeed;
    if (rates && rates.indexOf(r) === -1) { // nearest available
      r = rates.reduce(function (a, b) { return Math.abs(b - curSpeed) < Math.abs(a - curSpeed) ? b : a; }, rates[0]);
    }
    player.setPlaybackRate(r);
  } catch (e) {}
}
function renderSpeedBtn() { $('#plSpeed').textContent = curSpeed + 'x' + (curSrc && curSpeed === curSrc.speed ? ' ✓' : ''); }
$('#plSpeed').addEventListener('click', function () {
  var i = PSPEEDS.indexOf(curSpeed);
  curSpeed = PSPEEDS[(i + 1) % PSPEEDS.length];
  applySpeed(); renderSpeedBtn();
});

function onPlState(e) {
  var S = YT.PlayerState;
  if (e.data === S.PLAYING) {
    endedPart = false;
    applySpeed();
    if (curPlayId) autoStartTimer(curPlayId);
    startPoll();
    saveWatch();
  } else if (e.data === S.PAUSED) {
    saveWatch();
    stopPoll();
    // sync-pause the study timer
    if (curPlayId && activeId === curPlayId && T[activeId] && T[activeId].running) { pauseActive(); refreshTimers(); }
  } else if (e.data === S.ENDED) {
    saveWatch(true);
    stopPoll();
  } else if (e.data === S.BUFFERING) {
    startPoll();
  }
}
function startPoll() { if (pollT) return; pollT = setInterval(function () { saveWatch(); }, 2000); }
function stopPoll() { clearInterval(pollT); pollT = null; }

function saveWatch(ended) {
  if (!player || !curSrc || !curPlayId || !player.getCurrentTime) return;
  var cur, dur;
  try { cur = player.getCurrentTime() || 0; dur = player.getDuration() || 0; } catch (e) { return; }
  var src = curSrc;
  var start = src.start || 0, end = src.end || dur;
  if (!end) return;
  if (dur && end > dur) end = dur;
  var pct;
  var prevW = (state.watch && state.watch[curPlayId]) || {};
  if (!ended && cur < 1 && (prevW.lastSec || 0) > 1) return; // player abhi resume point pe nahi pahuncha, purana progress mat mitao
  if (ended && (!src.end || src.part === src.parts)) pct = 100;
  else pct = Math.max(0, Math.min(100, (cur - start) / Math.max(1, end - start) * 100));
  state.watch = state.watch || {};
  var prev = state.watch[curPlayId] || {};
  state.watch[curPlayId] = { lastSec: Math.round(cur), watchedPct: Math.round(Math.max(pct, ended ? pct : (prev.watchedPct || 0)) * 10) / 10, duration: Math.round(dur), updated: Date.now() };
  saveSoon();
  // split part: stop at part end
  if (src.parts > 1 && src.part < src.parts && cur >= src.end && !endedPart) {
    endedPart = true;
    try { player.pauseVideo(); } catch (e) {}
    state.watch[curPlayId].watchedPct = 100;
    toast('Part ' + src.part + '/' + src.parts + ' khatam! 🎉');
  }
  if (state.watch[curPlayId].watchedPct >= 90 && !isDone(curPlayId)) {
    state.ticks[curPlayId] = true; save(); refreshChecks(curPlayId); updateAll();
    toast('Auto-ticked! ✅');
  }
  refreshWatch();
  updatePlayerProgress();
}
function updatePlayerProgress() {
  var w = curPlayId ? watchOf(curPlayId) : null;
  var pct = w ? w.watchedPct || 0 : 0;
  $('#plWatchFill').style.width = pct + '%';
  var src = curSrc;
  var txt = Math.round(pct) + '% dekha';
  if (w && src) txt += ' · ' + ms(w.lastSec || 0) + ' / ' + ms(src.end || w.duration || 0);
  $('#plWatchText').textContent = txt;
}
function closePlayer() {
  saveWatch();
  stopPoll();
  try { if (player && player.pauseVideo) player.pauseVideo(); } catch (e) {}
  playerOpen = false;
  $('#playerModal').hidden = true;
  document.body.classList.remove('player-open');
  refreshWatch();
  updateMini();
}
$('#plClose').addEventListener('click', closePlayer);
$('#playerModal').addEventListener('click', function (e) { if (e.target.hasAttribute('data-plclose')) closePlayer(); });
$('#plDone').addEventListener('click', function () {
  if (!curPlayId) return;
  state.ticks[curPlayId] = true; save(); refreshChecks(curPlayId); updateAll();
  toast('Done ✅ Shabash!');
  closePlayer();
});
$('#miniPlus').addEventListener('click', function () { if (activeId) tPlus(activeId); });
$('#miniReset').addEventListener('click', function () { if (activeId) tReset(activeId); });
$('#miniPip').addEventListener('click', function () { openPip(); });
$('#plExt').addEventListener('click', function () { try { if (curPlayId) { var t = tget(curPlayId); if (!(t.running && activeId === curPlayId)) tStart(curPlayId); openPip(); } } catch (e) {} });
$('#miniDone').addEventListener('click', function () { if (playerOpen && activeId === curPlayId) { closePlayer(); } });
window.addEventListener('pagehide', function () { if (playerOpen) saveWatch(); save(); });


/* ---------------- Always-on-top floating PiP timer ---------------- */
var pipWin = null, pipMode = null, pipCanvas = null, pipVideo = null, pipRaf = 0;
function pipState() {
  var id = activeId;
  if (!id || !T[id]) return null;
  var t = T[id], it = ITEMS[id] || {};
  var left = tLeft(id), rem = t.total ? left / t.total : 1;
  return { id: id, title: (it.p ? it.p + ' #' + it.n + ' · ' : '') + (it.title || id), left: left, rem: rem,
    running: !!t.running, finished: !!t.finished, elapsed: tElapsed(id),
    zone: t.finished || rem <= 0.2 ? 'hot' : rem <= 0.5 ? 'warn' : 'ok',
    color: (t.finished || rem <= 0.2) ? '#fb6a5b' : rem <= 0.5 ? '#fbbf24' : '#34d399' };
}
function pipAct(act) {
  if (!activeId) return;
  if (act === 'toggle') { if (T[activeId] && T[activeId].running) tPause(activeId); else tStart(activeId); }
  else if (act === 'reset') tResetKeep(activeId);
  else if (act === 'plus') tPlus(activeId);
  else if (act === 'done') tDone(activeId);
  renderPip();
}
function tResetKeep(id) { tReset(id); activeId = id; refreshTimers(); } // keep sticky/pip showing the reset timer
var PIP_CSS = 'html,body{margin:0;height:100%;background:#0b0b10;color:#fff;font-family:-apple-system,Segoe UI,Roboto,sans-serif;overflow:hidden}' +
 '.w{height:100%;box-sizing:border-box;display:flex;flex-direction:column;padding:10px 12px;gap:8px;background:radial-gradient(300px 160px at 100% 0%,rgba(139,124,255,.25),transparent 70%),#0b0b10}' +
 '.ti{font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#c9cbd8}' +
 '.m{display:flex;align-items:center;gap:12px;flex:1;min-height:0}' +
 '.r{position:relative;width:78px;height:78px;flex:none}.r svg{width:100%;height:100%;transform:rotate(-90deg)}' +
 '.r circle{fill:none;stroke-width:7}.bg{stroke:#262633}.fg{stroke-linecap:round;transition:stroke-dashoffset .9s linear,stroke .4s}' +
 '.rl{position:absolute;inset:0;display:grid;place-content:center;font-size:11px;color:#9a9cb0}' +
 '.big{font-size:40px;font-weight:900;font-variant-numeric:tabular-nums;letter-spacing:-.02em;line-height:1}' +
 '.sub{font-size:11px;color:#9a9cb0;margin-top:3px}' +
 '.bar{height:5px;border-radius:99px;background:#262633;overflow:hidden}.bar i{display:block;height:100%;transition:width .9s linear,background .4s}' +
 '.b{display:flex;gap:6px}.b button{flex:1;border:1px solid #2c2c3a;background:#1b1b26;color:#fff;border-radius:10px;padding:6px 4px;font-weight:800;font-size:12px;cursor:pointer}' +
 '.b button.p{background:linear-gradient(135deg,#8b7cff,#c084fc);border-color:transparent}';
function openDocPip() {
  return window.documentPictureInPicture.requestWindow({ width: 330, height: 190 }).then(function (w) {
    pipWin = w; pipMode = 'doc';
    var d = w.document;
    d.title = 'Study Timer';
    var st = d.createElement('style'); st.textContent = PIP_CSS; d.head.appendChild(st);
    d.body.innerHTML = '<div class="w"><div class="ti" id="pTi"></div><div class="m"><div class="r"><svg viewBox="0 0 64 64"><circle class="bg" cx="32" cy="32" r="26"/><circle class="fg" id="pFg" cx="32" cy="32" r="26" stroke-dasharray="163.36"/></svg><div class="rl" id="pPct"></div></div>' +
      '<div><div class="big" id="pBig">--:--</div><div class="sub" id="pSub"></div></div></div>' +
      '<div class="bar"><i id="pBar"></i></div>' +
      '<div class="b"><button class="p" data-a="toggle" id="pTog">⏸</button><button data-a="reset">↺ Reset</button><button data-a="plus">+5m</button><button data-a="done">✓ Done</button></div></div>';
    d.body.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b) pipAct(b.dataset.a); });
    w.addEventListener('pagehide', function () { pipWin = null; pipMode = null; });
    renderPip();
  });
}
function ensureCanvasPip() {
  if (pipVideo) return;
  pipCanvas = document.createElement('canvas'); pipCanvas.width = 320; pipCanvas.height = 160;
  pipVideo = document.createElement('video'); pipVideo.muted = true; pipVideo.playsInline = true; pipVideo.setAttribute('playsinline', '');
  pipVideo.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-10px;bottom:0';
  document.body.appendChild(pipVideo);
  pipVideo.srcObject = pipCanvas.captureStream(4);
  pipVideo.addEventListener('leavepictureinpicture', function () { pipMode = null; cancelAnimationFrame(pipRaf); });
}
function drawCanvasPip() {
  if (!pipCanvas) return;
  var c = pipCanvas.getContext('2d'), s = pipState();
  c.fillStyle = '#0b0b10'; c.fillRect(0, 0, 320, 160);
  if (!s) { c.fillStyle = '#9a9cb0'; c.font = 'bold 18px sans-serif'; c.fillText('Koi timer active nahi', 70, 86); return; }
  c.fillStyle = '#c9cbd8'; c.font = 'bold 13px sans-serif';
  var ti = s.title.length > 38 ? s.title.slice(0, 37) + '…' : s.title; c.fillText(ti, 14, 24);
  var cx = 62, cy = 92, r = 40;
  c.lineWidth = 9; c.strokeStyle = '#262633'; c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = s.color; c.lineCap = 'round'; c.beginPath(); c.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * s.rem); c.stroke();
  c.fillStyle = '#fff'; c.font = 'bold 22px sans-serif'; c.textAlign = 'center'; c.fillText(Math.round(s.rem * 100) + '%', cx, cy + 8); c.textAlign = 'left';
  c.fillStyle = s.color; c.font = '900 46px sans-serif'; c.fillText(mmss(s.left), 122, 104);
  c.fillStyle = '#9a9cb0'; c.font = '12px sans-serif'; c.fillText((s.finished ? 'Time khatam!' : s.running ? 'chal raha hai' : 'paused') + ' · ' + mmss(s.elapsed) + ' hua', 124, 126);
  c.fillStyle = '#262633'; c.fillRect(14, 146, 292, 6); c.fillStyle = s.color; c.fillRect(14, 146, 292 * (1 - s.rem), 6);
}
function canvasLoop() { if (pipMode !== 'canvas') return; drawCanvasPip(); pipRaf = requestAnimationFrame(canvasLoop); }
function openCanvasPip() {
  if (!document.pictureInPictureEnabled || !HTMLCanvasElement.prototype.captureStream) return Promise.reject(new Error('no pip'));
  ensureCanvasPip();
  drawCanvasPip();
  return pipVideo.play().then(function () { return pipVideo.requestPictureInPicture(); }).then(function () { pipMode = 'canvas'; canvasLoop(); });
}
function openPip() {
  try {
    if (pipMode === 'doc' && pipWin && !pipWin.closed) { renderPip(); return Promise.resolve(); }
    if (pipMode === 'canvas' && document.pictureInPictureElement) { return Promise.resolve(); }
    if ('documentPictureInPicture' in window) {
      return openDocPip().catch(function () { return openCanvasPip().catch(function () {}); });
    }
    return openCanvasPip().catch(function () { toast('Is browser mein floating timer support nahi hai'); });
  } catch (e) { return Promise.resolve(); }
}
function renderPip() {
  if (pipMode === 'canvas') { drawCanvasPip(); return; }
  if (pipMode !== 'doc' || !pipWin || pipWin.closed) return;
  var d = pipWin.document, s = pipState();
  var g = function (i) { return d.getElementById(i); };
  if (!s) { g('pTi').textContent = 'Koi timer active nahi'; g('pBig').textContent = '--:--'; return; }
  g('pTi').textContent = s.title;
  g('pBig').textContent = mmss(s.left); g('pBig').style.color = s.color;
  g('pSub').textContent = (s.finished ? '⏰ Time khatam!' : s.running ? '▶ chal raha hai' : '⏸ paused') + ' · ' + mmss(s.elapsed) + ' hua';
  g('pFg').style.stroke = s.color; g('pFg').style.strokeDashoffset = (RING_C * (1 - s.rem)).toFixed(2);
  g('pPct').textContent = Math.round(s.rem * 100) + '%';
  g('pBar').style.width = ((1 - s.rem) * 100) + '%'; g('pBar').style.background = s.color;
  g('pTog').textContent = s.running ? '⏸ Pause' : '▶ Resume';
}

document.addEventListener('click', function (e) {
  var b = e.target.closest('#playerModal [data-mntoggle]'); if (b) mnToggle(b.dataset.mntoggle);
});

/* ---------------- init ---------------- */
(function init() {
  var m = /#day-(\d)/.exec(location.hash || '');
  var t = todayISO(), idx = -1;
  DAYS.forEach(function (d, i) { if (d.date === t) idx = i; });
  if (m) idx = +m[1] - 1;
  cur = idx >= 0 && idx < 9 ? idx : 0;
  restoreTimers();
  if ($('#sirTop')) $('#sirTop').innerHTML = sirStripHTML(false);
  renderAll();
})();
})();
