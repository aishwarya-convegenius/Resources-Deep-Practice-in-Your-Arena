/* AAI-E-MC2-S02-RES01 · Resources · Deep Practice in Your Arena
   Filter the list, open a resource, pick one for this week. English only.
   The pick lives in this tab only (sessionStorage). Nothing is sent anywhere. */
(function () {
  'use strict';
  var R = window.RES;
  var KEY = 'aai_res02_pick';
  var ARENA = { all: 'All arenas', work: 'Work', study: 'Study', life: 'Life' };
  var list = document.getElementById('list');
  var pills = document.getElementById('pills');
  var showing = document.getElementById('showing');
  var pickbar = document.getElementById('pickbar');
  var pkname = document.getElementById('pkname');
  var cur = 'all';
  var pick = null;
  try { pick = sessionStorage.getItem(KEY) || null; } catch (e) {}

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fnames(it) { return it.focus.map(function (k) { return R.focus.filter(function (f) { return f.k === k; })[0].n; }); }
  function fmtDate(iso) {
    var m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var p = iso.split('-'); return +p[2] + ' ' + m[+p[1] - 1] + ' ' + p[0];
  }
  function byId(id) { return R.items.filter(function (i) { return i.id === id; })[0]; }

  function renderPills() {
    var all = [{ k: 'all', n: 'All' }].concat(R.focus);
    pills.innerHTML = all.map(function (f) {
      var n = f.k === 'all' ? R.items.length : R.items.filter(function (i) { return i.focus.indexOf(f.k) >= 0; }).length;
      return '<button type="button" class="pill" data-f="' + f.k + '" aria-pressed="' + (cur === f.k ? 'true' : 'false') + '">' + esc(f.n) + ' <i>' + n + '</i></button>';
    }).join('');
  }

  function card(it) {
    var picked = pick === it.id;
    var arenaImg = it.arena !== 'all' ? '<img src="assets/icons/arena-' + it.arena + '.svg" alt="">' : '';
    return '<article class="rc' + (picked ? ' is-picked' : '') + '" data-id="' + it.id + '">' +
      '<div class="rc-top">' + fnames(it).map(function (n) { return '<span class="chip">' + esc(n) + '</span>'; }).join('') +
      '<span class="chip arena">' + arenaImg + ARENA[it.arena] + '</span></div>' +
      '<h2><a href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">' + esc(it.title) + '<span class="sr"> (opens in a new tab)</span></a></h2>' +
      '<p class="prov">' + esc(it.provider) + '</p>' +
      '<ul class="meta"><li>' + esc(it.format) + '</li><li>' + esc(it.time) + '</li><li>' + esc(it.level) + '</li><li>' + esc(it.access) + '</li></ul>' +
      '<p class="why">' + esc(it.why) + '</p>' +
      '<details><summary>Why it is on this list</summary><p>' + esc(it.add) + '</p><p><b>How to use it:</b> ' + esc(it.use) + '</p></details>' +
      '<div class="rc-act"><a class="saa-btn-primary" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">Open<span class="sr"> ' + esc(it.title) + ' in a new tab</span></a>' +
      '<button type="button" class="saa-btn-secondary" data-pick="' + it.id + '" aria-pressed="' + (picked ? 'true' : 'false') + '">' + (picked ? 'Picked' : 'Pick for this week') + '</button></div>' +
      '<p class="chk">Link checked ' + fmtDate(R.checked) + ' · Review by ' + fmtDate(R.review) + '</p></article>';
  }

  function render() {
    renderPills();
    var items = R.items.filter(function (i) { return cur === 'all' || i.focus.indexOf(cur) >= 0; });
    list.innerHTML = items.map(card).join('');
    showing.textContent = 'Showing ' + items.length + ' of ' + R.items.length;
    renderPick();
  }
  function renderPick() {
    if (pick && byId(pick)) { pkname.textContent = byId(pick).title; pickbar.hidden = false; document.body.classList.add('has-pick'); }
    else { pickbar.hidden = true; document.body.classList.remove('has-pick'); }
  }
  function setPick(id) {
    pick = (pick === id) ? null : id;
    try { if (pick) sessionStorage.setItem(KEY, pick); else sessionStorage.removeItem(KEY); } catch (e) {}
    render();
  }

  pills.addEventListener('click', function (e) {
    var b = e.target.closest('[data-f]'); if (!b) return;
    cur = b.getAttribute('data-f'); render();
    var again = pills.querySelector('[data-f="' + cur + '"]'); if (again) again.focus();
  });
  list.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pick]'); if (!b) return;
    var id = b.getAttribute('data-pick'); setPick(id);
    var again = list.querySelector('[data-pick="' + id + '"]'); if (again) again.focus();
  });
  document.getElementById('pkclear').addEventListener('click', function () { setPick(pick); });

  document.getElementById('footnote').textContent = 'Links checked on ' + fmtDate(R.checked) + '. If a link no longer works, tell your instructor. These sites are not run by Swift AI Academy.';
  render();
  window.__res = { R: R, setFilter: function (k) { cur = k; render(); }, setPick: setPick };
})();
