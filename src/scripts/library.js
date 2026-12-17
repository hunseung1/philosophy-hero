// SEP 도서관: 서가 고르기, 읽음 표시(브라우저에 저장), 독서율, 검색
const KEY = 'sep-read-v1';
const q = document.getElementById('q'), out = document.getElementById('results');
let read;
try { read = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) { read = new Set(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...read])); } catch (e) {} };
const rows = [...document.querySelectorAll('li[data-e]')];

function tally() {
  const n = {};
  const add = (k, v) => { n[k] = (n[k] || 0) + v; };
  rows.forEach((li) => {
    const id = li.dataset.e, land = id.split(':')[0], town = li.closest('[data-town]').dataset.town, on = read.has(id);
    li.querySelector('input').checked = on;
    li.classList.toggle('done', on);
    add(land, on); add(town, on); add('all', on);
  });
  document.querySelectorAll('[data-read]').forEach((el) => { el.textContent = (n[el.dataset.read] || 0).toLocaleString(); });
  document.querySelectorAll('[data-prog]').forEach((el) => {
    const t = +el.dataset.total, v = n[el.dataset.prog] || 0;
    el.textContent = `${t ? Math.round((v / t) * 1000) / 10 : 0}%`;
  });
  const totals = {};
  rows.forEach((li) => { const land = li.dataset.e.split(':')[0]; totals[land] = (totals[land] || 0) + 1; totals.all = (totals.all || 0) + 1; });
  document.querySelectorAll('[data-bar]').forEach((el) => {
    const k = el.dataset.bar, t = totals[k] || 1;
    el.style.width = `${Math.max((n[k] || 0) / t * 100, n[k] ? 1 : 0)}%`;
  });
  // 다 읽은 분류의 책은 금색 띠, 읽는 중이면 은색 띠
  document.querySelectorAll('[data-spine]').forEach((el) => {
    const v = n[el.dataset.spine] || 0;
    el.classList.toggle('full', v > 0 && v === +el.dataset.size);
    el.classList.toggle('some', v > 0 && v < +el.dataset.size);
  });
}

/* 서가 고르기 */
const msg = document.getElementById('msg');
const IDS = [...document.querySelectorAll('.menu button[data-r]')].map((b) => b.dataset.r);
let current = 'home';
function show(id) {
  document.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== id; });
}
function go(id, fromHash) {
  if (!IDS.includes(id)) id = 'home';
  current = id;
  if (q) { q.value = ''; out.replaceChildren(); }
  show(id);
  document.querySelectorAll('button[data-r]').forEach((b) => b.setAttribute('aria-current', b.dataset.r === id));
  const b = document.querySelector(`.menu button[data-r="${id}"]`);
  msg.textContent = b ? b.dataset.arrive : msg.dataset.intro;
  if (!fromHash) history.replaceState(null, '', id === 'home' ? location.pathname : '#' + id);
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-r]');
  if (b) { go(b.dataset.r); if (b.classList.contains('case')) document.getElementById('shelf').scrollIntoView({ behavior: 'smooth' }); return; }
  const a = e.target.closest('a[data-go]');
  if (a) { e.preventDefault(); go(a.dataset.go); }
});
addEventListener('hashchange', () => go(decodeURIComponent(location.hash.slice(1)), true));
document.addEventListener('change', (e) => {
  const li = e.target.closest('li[data-e]');
  if (!li || e.target.type !== 'checkbox') return;
  const id = li.dataset.e;
  e.target.checked ? read.add(id) : read.delete(id);
  save(); tally();
go(decodeURIComponent(location.hash.slice(1)), true);
});

/* search */
const NAMES = Object.fromEntries([...document.querySelectorAll('.menu button[data-r]')].map((b) => [b.dataset.r, b.querySelector('span').textContent.trim()]));
const index = rows.map((li) => ({
  li, id: li.dataset.e,
  ko: li.querySelector('label').textContent.replace(/^\d+/, ''),
  en: li.querySelector('a').textContent, url: li.querySelector('a').href,
  q: li.querySelector('p')?.textContent || '',
  town: li.closest('details').querySelector('summary strong').textContent,
}));
let timer;
q?.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(search, 120); });
function search() {
  const s = q.value.trim().toLowerCase();
  out.replaceChildren();
  if (!s) { show(current); return; }
  show('search');
  const hits = index.filter((x) => (x.ko + ' ' + x.en + ' ' + x.q).toLowerCase().includes(s)).slice(0, 60);
  if (!hits.length) { const li = document.createElement('li'); li.className = 'empty'; li.textContent = '찾는 문서가 없다…'; out.append(li); return; }
  hits.forEach((x) => {
    const li = document.createElement('li'), d = document.createElement('div');
    const top = document.createElement('a'); top.href = '#' + x.id.split(':')[0]; top.dataset.go = x.id.split(':')[0]; top.className = 'where';
    top.textContent = `${NAMES[x.id.split(':')[0]]} · ${x.town}`;
    const t = document.createElement('label'); t.textContent = x.ko;
    const a = document.createElement('a'); a.href = x.url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = x.en;
    d.append(top, t, a);
    if (x.q) { const p = document.createElement('p'); p.textContent = x.q; d.append(p); }
    if (read.has(x.id)) li.className = 'done';
    li.append(d); out.append(li);
  });
}
tally();
go(decodeURIComponent(location.hash.slice(1)), true);
