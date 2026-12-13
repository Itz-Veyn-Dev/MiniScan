import './style.css';

/* ================= helpers ================= */
const $ = (s, e = document) => e.querySelector(s);
const h = s => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstChild; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cl = (v, a, b) => Math.min(b, Math.max(a, v));
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
const pad = n => String(n).padStart(2, '0');
const stamp = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}.${pad(d.getMinutes())}`; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const app = $('#app');

const I = {
  chev: 'm15 18-6-6 6-6', x: 'M18 6 6 18M6 6l12 12', plus: 'M5 12h14M12 5v14', check: 'M20 6 9 17l-5-5',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  trash: 'M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
  share: 'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13',
  rot: 'M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8M21 3v5h-5',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  file: 'M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2zM14 2v6h6M16 13H8M16 17H8M10 9H8',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  folder: 'M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z',
  crop: 'M6 2v14a2 2 0 0 0 2 2h14M18 22V8a2 2 0 0 0-2-2H2',
  edit: 'M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z',
  zap: 'M13 2 3 14h9l-1 8 10-12h-9l1-8z',
  layers: 'm12 2 10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5',
  more: '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01'
};
const ic = (n, s = 24, c = '') => `<svg class="ic ${c}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[n].startsWith('<') ? I[n] : `<path d="${I[n]}"/>`}</svg>`;

/* ================= i18n + settings ================= */
const L = {
  fa: { app: 'MiniScan', docs: 'اسناد', me: 'من', search: 'جستجو در اسناد', recent: 'اخیر', scan: 'اسکن', import: 'از گالری', batch: 'دسته‌ای', single: 'تکی', empty: 'هنوز سندی ندارید', emptyHint: 'برای شروع، دکمه دوربین را بزنید', pages: 'صفحه', done: 'تأیید', next: 'بعدی', reset: 'کل تصویر', rotate: 'چرخش', original: 'اصلی', magic: 'جادویی', bw: 'سیاه‌وسفید', gray: 'خاکستری', lighten: 'روشن', share: 'PDF', add: 'افزودن', edit: 'ویرایش', delDoc: 'حذف سند', delPage: 'حذف این صفحه', delQ: 'حذف شود؟', rename: 'تغییر نام', cancel: 'انصراف', lang: 'زبان', quality: 'کیفیت اسکن', defFilter: 'فیلتر پیش‌فرض', storage: 'فضای اشغال‌شده', q1: 'کم (کم‌حجم)', q2: 'متوسط', q3: 'بالا', noCam: 'دوربین در دسترس نیست؛ از گالری یا دوربین سیستم استفاده کنید', scanName: 'اسکن', busy: 'در حال پردازش…', note: 'همه‌چیز فقط روی گوشی شما ذخیره می‌شود.' },
  en: { app: 'MiniScan', docs: 'Docs', me: 'Me', search: 'Search documents', recent: 'Recent', scan: 'Scan', import: 'Import', batch: 'Batch', single: 'Single', empty: 'No documents yet', emptyHint: 'Tap the camera button to start', pages: 'pages', done: 'Done', next: 'Next', reset: 'Full image', rotate: 'Rotate', original: 'Original', magic: 'Magic', bw: 'B&W', gray: 'Gray', lighten: 'Lighten', share: 'PDF', add: 'Add', edit: 'Edit', delDoc: 'Delete document', delPage: 'Delete this page', delQ: 'Delete?', rename: 'Rename', cancel: 'Cancel', lang: 'Language', quality: 'Scan quality', defFilter: 'Default filter', storage: 'Storage used', q1: 'Low (smallest)', q2: 'Medium', q3: 'High', noCam: 'Camera unavailable; use the gallery or system camera', scanName: 'Scan', busy: 'Processing…', note: 'Everything is stored only on your device.' }
};
const cfg = JSON.parse(localStorage.ms || '{}');
const save = (k, v) => { cfg[k] = v; localStorage.ms = JSON.stringify(cfg); };
let lang = cfg.lang || 'fa';
const t = k => L[lang][k] ?? k;
const applyLang = () => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr'; };
applyLang();
const fmtDate = ms => new Intl.DateTimeFormat(lang === 'fa' ? 'fa-IR' : 'en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(ms);
const QL = { 1: { j: .6, m: 1400 }, 2: { j: .8, m: 1800 }, 3: { j: .92, m: 2400 } };
const ql = () => QL[cfg.q || 2];
const FILTERS = ['original', 'magic', 'bw', 'gray', 'lighten'];

/* ================= storage (IndexedDB) ================= */
let _db;
const db = () => _db || (_db = new Promise((res, rej) => {
  const r = indexedDB.open('miniscan', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('docs', { keyPath: 'id' });
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
}));
const tx = async (mode, fn) => {
  const d = await db();
  return new Promise((res, rej) => {
    const x = d.transaction('docs', mode); const q = fn(x.objectStore('docs'));
    x.oncomplete = () => res(q && q.result); x.onerror = () => rej(x.error);
  });
};
const getAll = () => tx('readonly', s => s.getAll());
const getDoc = id => tx('readonly', s => s.get(id));
const putDoc = d => tx('readwrite', s => s.put(d));
const delDoc = id => tx('readwrite', s => s.delete(id));

/* ================= image processing ================= */
const mk = (w, hh) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; return c; };
const toBlob = (c, q) => new Promise(r => c.toBlob(r, 'image/jpeg', q));
const loadImg = b => new Promise((res, rej) => { const u = URL.createObjectURL(b); const i = new Image(); i.onload = () => { URL.revokeObjectURL(u); res(i); }; i.onerror = rej; i.src = u; });
const toCanvas = (src, max = ql().m) => {
  const w = src.naturalWidth || src.videoWidth || src.width, hh = src.naturalHeight || src.videoHeight || src.height;
  const s = Math.min(1, max / Math.max(w, hh)); const c = mk(Math.round(w * s), Math.round(hh * s));
  c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); return c;
};
const small = (c, mx) => { const s = Math.min(1, mx / Math.max(c.width, c.height)); const k = mk(Math.max(1, Math.round(c.width * s)), Math.max(1, Math.round(c.height * s))); k.getContext('2d').drawImage(c, 0, 0, k.width, k.height); return k; };
const rotCW = c => { const k = mk(c.height, c.width); const x = k.getContext('2d'); x.translate(k.width, 0); x.rotate(Math.PI / 2); x.drawImage(c, 0, 0); return k; };
const blobToCanvas = async b => toCanvas(await loadImg(b), 4000);

// document filters
function filt(src, type) {
  const w = src.width, hh = src.height, c = mk(w, hh), x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(src, 0, 0);
  if (type === 'original') return c;
  const id = x.getImageData(0, 0, w, hh), d = id.data, n = d.length;
  if (type === 'lighten') {
    for (let i = 0; i < n; i += 4) { d[i] = d[i] * 1.22 + 14; d[i + 1] = d[i + 1] * 1.22 + 14; d[i + 2] = d[i + 2] * 1.22 + 14; }
  } else {
    // estimate paper/background by blurring a tiny copy, then divide (removes shadows)
    const sw = Math.max(8, w >> 4), sh = Math.max(8, hh >> 4);
    const s = mk(sw, sh); s.getContext('2d').drawImage(src, 0, 0, sw, sh);
    const b = mk(w, hh), bx = b.getContext('2d', { willReadFrequently: true });
    bx.imageSmoothingQuality = 'high'; bx.drawImage(s, 0, 0, w, hh);
    const bd = bx.getImageData(0, 0, w, hh).data;
    for (let i = 0; i < n; i += 4) {
      let r = Math.min(255, d[i] * 255 / Math.max(bd[i], 1)), g = Math.min(255, d[i + 1] * 255 / Math.max(bd[i + 1], 1)), bl = Math.min(255, d[i + 2] * 255 / Math.max(bd[i + 2], 1));
      if (type === 'magic') {
        r = cl((r - 40) * 1.3, 0, 255); g = cl((g - 40) * 1.3, 0, 255); bl = cl((bl - 40) * 1.3, 0, 255);
      } else {
        const l = .299 * r + .587 * g + .114 * bl;
        if (type === 'bw') { const v = cl((l - 135) * 255 / 60, 0, 255); r = g = bl = v; }
        else { const v = cl((l - 40) * 1.25, 0, 255); r = g = bl = v; }
      }
      d[i] = r; d[i + 1] = g; d[i + 2] = bl;
    }
  }
  x.putImageData(id, 0, 0); return c;
}

// perspective-ish crop: bilinear map of quad -> rectangle
function warp(src, q) {
  const W0 = src.width, H0 = src.height;
  if (q[0][0] === 0 && q[0][1] === 0 && q[2][0] === W0 && q[2][1] === H0) return src;
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  let W = Math.max(dist(q[0], q[1]), dist(q[3], q[2])), H = Math.max(dist(q[0], q[3]), dist(q[1], q[2]));
  const sc = Math.min(1, ql().m / Math.max(W, H)); W = Math.max(2, Math.round(W * sc)); H = Math.max(2, Math.round(H * sc));
  const sd = src.getContext('2d').getImageData(0, 0, W0, H0).data;
  const out = mk(W, H), ox = out.getContext('2d'), od = ox.createImageData(W, H), o = od.data;
  for (let y = 0; y < H; y++) {
    const v = y / (H - 1), lx = q[0][0] + (q[3][0] - q[0][0]) * v, ly = q[0][1] + (q[3][1] - q[0][1]) * v, rx = q[1][0] + (q[2][0] - q[1][0]) * v, ry = q[1][1] + (q[2][1] - q[1][1]) * v;
    for (let x = 0; x < W; x++) {
      const u = x / (W - 1), sx = cl(lx + (rx - lx) * u, 0, W0 - 1.001), sy = cl(ly + (ry - ly) * u, 0, H0 - 1.001);
      const x0 = sx | 0, y0 = sy | 0, fx = sx - x0, fy = sy - y0, i = (y0 * W0 + x0) * 4, j = i + W0 * 4, k = (y * W + x) * 4;
      for (let c = 0; c < 3; c++) o[k + c] = (sd[i + c] * (1 - fx) + sd[i + 4 + c] * fx) * (1 - fy) + (sd[j + c] * (1 - fx) + sd[j + 4 + c] * fx) * fy;
      o[k + 3] = 255;
    }
  }
  ox.putImageData(od, 0, 0); return out;
}

async function makePage(c, f) {
  const q = ql().j, o = f === 'original' ? c : filt(c, f), img = await toBlob(o, q);
  return { id: uid(), w: o.width, h: o.height, img, orig: f === 'original' ? null : await toBlob(c, q), filter: f };
}
async function thumbOf(blob) { return toBlob(small(await blobToCanvas(blob), 320), .7); }

/* ================= PDF (tiny hand-written writer, no libs) ================= */
async function makePDF(d) {
  const E = new TextEncoder(), P = [], O = []; let n = 0;
  const w = x => { if (typeof x === 'string') x = E.encode(x); P.push(x); n += x.length; };
  const N = d.pages.length;
  w('%PDF-1.4\n');
  O[1] = n; w('1 0 obj\n<</Type/Catalog/Pages 2 0 R>>\nendobj\n');
  O[2] = n; w(`2 0 obj\n<</Type/Pages/Count ${N}/Kids[${d.pages.map((_, i) => `${5 + i * 3} 0 R`).join(' ')}]>>\nendobj\n`);
  for (let i = 0; i < N; i++) {
    const p = d.pages[i], b = new Uint8Array(await p.img.arrayBuffer()), a = 3 + i * 3;
    const s = Math.min(595 / p.w, 842 / p.h), W = (p.w * s).toFixed(2), H = (p.h * s).toFixed(2);
    O[a] = n; w(`${a} 0 obj\n<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${b.length}>>\nstream\n`); w(b); w('\nendstream\nendobj\n');
    const cs = `q ${W} 0 0 ${H} 0 0 cm /I Do Q`;
    O[a + 1] = n; w(`${a + 1} 0 obj\n<</Length ${cs.length}>>\nstream\n${cs}\nendstream\nendobj\n`);
    O[a + 2] = n; w(`${a + 2} 0 obj\n<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Contents ${a + 1} 0 R/Resources<</XObject<</I ${a} 0 R>>>>>>\nendobj\n`);
  }
  const x = n, T = 3 * N + 3; let xr = `xref\n0 ${T}\n0000000000 65535 f \n`;
  for (let k = 1; k < T; k++) xr += String(O[k]).padStart(10, '0') + ' 00000 n \n';
  w(xr + `trailer\n<</Size ${T}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
  return new Blob(P, { type: 'application/pdf' });
}
const b64 = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.readAsDataURL(b); });
async function sharePDF(d) {
  busy(1); await sleep(30);
  try {
    const b = await makePDF(d), name = d.name.replace(/[\\/:*?"<>|]/g, '_') + '.pdf';
    if (window.Capacitor?.isNativePlatform?.()) {
      const { Filesystem, Directory } = await import('@capacitor/filesystem');
      const { Share } = await import('@capacitor/share');
      const r = await Filesystem.writeFile({ path: name, data: await b64(b), directory: Directory.Cache });
      busy(0); await Share.share({ title: d.name, url: r.uri }); return;
    }
    const f = new File([b], name, { type: 'application/pdf' });
    busy(0);
    if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f], title: d.name }); } catch { } }
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); }
  } finally { busy(0); }
}

/* ================= UI utilities ================= */
function busy(on) { $('.busy')?.remove(); if (on) document.body.append(h(`<div class="busy"><i></i><span>${t('busy')}</span></div>`)); }
function toast(m) { const e = h(`<div class="toast">${esc(m)}</div>`); document.body.append(e); setTimeout(() => e.remove(), 2600); }
function sheet(items) {
  const s = h(`<div class="ov"><div class="sh">${items.map((x, i) => `<button class="${x.d ? 'dng' : ''}" data-i="${i}">${x.l}</button>`).join('')}<button class="cn">${t('cancel')}</button></div></div>`);
  s.onclick = e => { const b = e.target.closest('button'); if (e.target === s || b?.classList.contains('cn')) return s.remove(); if (b) { s.remove(); items[b.dataset.i].f(); } };
  document.body.append(s);
}
const navHtml = on => `<nav class="nav"><button data-g="home" class="${on === 'home' ? 'on' : ''}">${ic('folder')}<span>${t('docs')}</span></button><button class="fab" data-g="cam">${ic('camera', 28)}</button><button data-g="me" class="${on === 'me' ? 'on' : ''}">${ic('user')}<span>${t('me')}</span></button></nav>`;
const bindNav = el => el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const g = b.dataset.g; if (g === 'cam') beginScan(); else if (g !== cur) go(g); });

/* ================= router ================= */
const scr = {};
let cur = 'home', cleanup = () => { }, urls = [];
const url = b => { const u = URL.createObjectURL(b); urls.push(u); return u; };
function go(name, p = {}, push = false) {
  cleanup(); cleanup = () => { };
  urls.forEach(u => URL.revokeObjectURL(u)); urls = [];
  document.querySelectorAll('.ov,.busy').forEach(e => e.remove());
  const st = { name, p }; push ? history.pushState(st, '') : history.replaceState(st, '');
  cur = name; app.replaceChildren(); scr[name](p);
}
addEventListener('popstate', e => {
  let s = e.state || { name: 'home', p: {} };
  if ((s.name === 'edit' && !S.edit) || (s.name === 'cam' && !S.active)) s = { name: 'home', p: {} };
  go(s.name, s.p, false);
});

/* ================= scan session ================= */
let S = { docId: null, pages: [], queue: [], active: false, edit: null };
function beginScan(docId = null) { S = { docId, pages: [], queue: [], active: true, edit: null }; go('cam', {}, true); }
async function importFiles(files) {
  if (!files.length) return;
  S.queue = [...S.queue, ...files]; S.from = 'gal'; nextQ();
}
async function nextQ() {
  busy(1);
  try {
    const f = S.queue.shift(), c = toCanvas(await loadImg(f));
    busy(0); openEdit(c, S.from === 'gal' ? () => leave() : () => go('cam'));
  } catch { busy(0); toast('Error'); }
}
function leave() { S.active = false; S.edit = null; S.docId ? go('doc', { id: S.docId }) : go('home'); }
function openEdit(src, onBack) {
  S.edit = {
    src, onBack,
    onDone: async (c, f) => { S.pages.push(await makePage(c, f)); S.queue.length ? nextQ() : finish(); }
  };
  go('edit');
}
async function finish() {
  const { docId, pages } = S; S.active = false; S.edit = null;
  if (!pages.length) return go('home');
  busy(1);
  let d;
  if (docId) { d = await getDoc(docId); d.pages.push(...pages); }
  else d = { id: uid(), name: t('scanName') + ' ' + stamp(), created: Date.now(), pages };
  d.updated = Date.now(); d.thumb = await thumbOf(d.pages[0].img);
  await putDoc(d); busy(0); go('doc', { id: d.id });
}

/* ================= screens ================= */
scr.home = async () => {
  const docs = (await getAll()).sort((a, b) => b.updated - a.updated);
  const el = h(`<div class="screen">
    <header class="hdr"><h1>${t('app')}</h1><button class="ib" id="vw">${ic(cfg.grid ? 'list' : 'grid')}</button></header>
    <div class="srch">${ic('search', 18)}<input id="q" placeholder="${t('search')}"></div>
    <div class="scroll">
      <div class="tools">
        <button class="tile" id="t1"><i style="background:linear-gradient(135deg,#34dcc8,#0e9f90)">${ic('camera')}</i>${t('scan')}</button>
        <button class="tile" id="t2"><i style="background:linear-gradient(135deg,#6aa8ff,#3b6fe0)">${ic('image')}</i>${t('import')}</button>
        <button class="tile" id="t3"><i style="background:linear-gradient(135deg,#ffb36a,#f07a2a)">${ic('layers')}</i>${t('batch')}</button>
      </div>
      <div class="sec">${t('recent')}</div><div id="ls"></div>
    </div>${navHtml('home')}
    <input id="fi" type="file" accept="image/*" multiple hidden></div>`);
  app.append(el); bindNav(el);
  const ls = $('#ls', el), q = $('#q', el);
  const draw = () => {
    const k = q.value.trim().toLowerCase(), r = docs.filter(d => d.name.toLowerCase().includes(k));
    ls.className = cfg.grid ? 'grid' : 'list'; ls.replaceChildren();
    if (!r.length) { ls.className = ''; ls.innerHTML = `<div class="empty">${ic('file', 54)}<b>${t('empty')}</b><span>${t('emptyHint')}</span></div>`; return; }
    r.forEach(d => {
      const it = h(`<div class="doc"><div class="th">${d.thumb ? `<img src="${url(d.thumb)}">` : ''}${cfg.grid ? `<span class="badge">${d.pages.length}</span>` : ''}</div>
        <div class="meta"><b>${esc(d.name)}</b><span>${fmtDate(d.updated)} • ${d.pages.length} ${t('pages')}</span></div>
        <button class="ib more">${ic('more', 20)}</button></div>`);
      it.onclick = () => go('doc', { id: d.id }, true);
      $('.more', it).onclick = e => {
        e.stopPropagation();
        sheet([
          { l: t('share'), f: async () => sharePDF(await getDoc(d.id)) },
          { l: t('rename'), f: () => rename(d) },
          { l: t('delDoc'), d: 1, f: async () => { if (confirm(t('delQ'))) { await delDoc(d.id); go('home'); } } }
        ]);
      };
      ls.append(it);
    });
  };
  const rename = async d => { const n = prompt(t('rename'), d.name); if (n?.trim()) { const x = await getDoc(d.id); x.name = n.trim(); await putDoc(x); go('home'); } };
  q.oninput = draw; draw();
  $('#vw', el).onclick = () => { save('grid', !cfg.grid); go('home'); };
  $('#t1', el).onclick = () => beginScan();
  $('#t3', el).onclick = () => { save('batch', true); beginScan(); };
  $('#t2', el).onclick = () => $('#fi', el).click();
  $('#fi', el).onchange = e => { S = { docId: null, pages: [], queue: [], active: true, edit: null }; importFiles([...e.target.files]); };
};

scr.cam = async () => {
  let stream, batch = !!cfg.batch;
  const el = h(`<div class="screen cam"><video playsinline muted autoplay></video>
    <div class="ctop"><button class="ib" id="x">${ic('x')}</button><button class="ib" id="fl">${ic('zap')}</button></div>
    <div class="cbot">
      <div class="modes"><button data-m="0">${t('single')}</button><button data-m="1">${t('batch')}</button></div>
      <div class="crow"><button class="ib big" id="gl">${ic('image', 26)}</button><button class="shut" id="sh"><i></i></button><button class="ib big" id="dn"><span id="cnt"></span>${ic('check', 26)}</button></div>
    </div><input id="fi" type="file" accept="image/*" hidden></div>`);
  app.append(el);
  const v = $('video', el), fl = $('#fl', el), dn = $('#dn', el), cnt = $('#cnt', el), fi = $('#fi', el);
  cleanup = () => stream?.getTracks().forEach(k => k.stop());
  const mode = () => { el.querySelectorAll('.modes button').forEach(b => b.classList.toggle('on', (b.dataset.m === '1') === batch)); dn.style.visibility = batch ? '' : 'hidden'; cnt.textContent = S.pages.length || ''; };
  el.querySelectorAll('.modes button').forEach(b => b.onclick = () => { batch = b.dataset.m === '1'; save('batch', batch); mode(); });
  mode();
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false });
    v.srcObject = stream;
    const tk = stream.getVideoTracks()[0]; let on = false;
    if (tk.getCapabilities?.().torch) fl.onclick = () => { on = !on; tk.applyConstraints({ advanced: [{ torch: on }] }); fl.style.color = on ? '#ffd24a' : ''; }; else fl.style.visibility = 'hidden';
  } catch { fl.style.visibility = 'hidden'; toast(t('noCam')); }
  $('#x', el).onclick = () => leave();
  $('#gl', el).onclick = () => { fi.removeAttribute('capture'); fi.multiple = true; fi.click(); };
  fi.onchange = e => { S.from = 'gal'; importFiles([...e.target.files]); };
  dn.onclick = () => { if (S.pages.length) finish(); };
  $('#sh', el).onclick = async () => {
    if (!stream) { fi.setAttribute('capture', 'environment'); fi.multiple = false; fi.click(); return; }
    const c = toCanvas(v);
    if (batch) { S.pages.push(await makePage(c, cfg.f || 'magic')); cnt.textContent = S.pages.length; navigator.vibrate?.(20); }
    else { S.from = 'cam'; openEdit(c, () => go('cam')); }
  };
};

function editor(o) {
  let full = o.src, cur = full, quad = dq(full), f = o.filter || cfg.f || 'magic', m = o.mode || 'crop', sc = 1, pv = {}, tp = {};
  function dq(c) { return [[.04, .04], [.96, .04], [.96, .96], [.04, .96]].map(([a, b]) => [a * c.width, b * c.height]); }
  const el = h(`<div class="screen dk"><div class="bar"><button class="ib" id="bk">${ic('chev', 26, 'flip')}</button><span class="ttl">${esc(o.title || '')}</span><button class="pill" id="ok"></button></div>
    <div class="stage"><div class="wrap"><canvas></canvas><svg class="qd"><polygon/></svg></div></div><div class="tb" id="tb"></div></div>`);
  app.append(el);
  const wrap = $('.wrap', el), cv = $('canvas', el), stage = $('.stage', el), poly = $('polygon', el), tb = $('#tb', el), ok = $('#ok', el);
  const hs = [0, 1, 2, 3].map(i => {
    const d = h('<i class="hd"></i>'); wrap.append(d); let on = 0;
    d.onpointerdown = e => { on = 1; d.setPointerCapture(e.pointerId); };
    d.onpointermove = e => { if (!on) return; const r = wrap.getBoundingClientRect(); quad[i] = [cl((e.clientX - r.left) / sc, 0, cur.width), cl((e.clientY - r.top) / sc, 0, cur.height)]; pos(); };
    d.onpointerup = d.onpointercancel = () => on = 0;
    return d;
  });
  const pos = () => { hs.forEach((d, i) => { d.style.left = quad[i][0] * sc + 'px'; d.style.top = quad[i][1] * sc + 'px'; }); poly.setAttribute('points', quad.map(p => `${p[0] * sc},${p[1] * sc}`).join(' ')); };
  const lay = () => { sc = Math.min((stage.clientWidth - 28) / cur.width, (stage.clientHeight - 28) / cur.height); wrap.style.width = cur.width * sc + 'px'; wrap.style.height = cur.height * sc + 'px'; };
  const show = c => { cv.width = c.width; cv.height = c.height; cv.getContext('2d').drawImage(c, 0, 0); };
  const tpl = k => tp[k] || (tp[k] = filt(small(cur, 96), k).toDataURL('image/jpeg', .6));
  const rotBtn = `<button id="rt">${ic('rot')}<span>${t('rotate')}</span></button>`;
  const render = () => {
    lay(); const crop = m === 'crop';
    hs.forEach(d => d.style.display = crop ? '' : 'none'); poly.parentNode.style.display = crop ? '' : 'none';
    if (crop) { show(cur); pos(); } else { const b = pv.b || (pv.b = small(cur, 1000)); show(pv[f] || (pv[f] = filt(b, f))); }
    ok.textContent = crop ? t('next') : t('done');
    tb.innerHTML = crop
      ? `<button id="rs">${ic('crop')}<span>${t('reset')}</span></button>${rotBtn}`
      : `<div class="chips">${FILTERS.map(k => `<button class="chip ${k === f ? 'on' : ''}" data-f="${k}"><img src="${tpl(k)}"><span>${t(k)}</span></button>`).join('')}</div>${rotBtn}`;
    $('#rt', tb).onclick = () => {
      if (crop) { const H0 = cur.height; cur = full = rotCW(cur); const q = quad.map(p => [H0 - p[1], p[0]]); quad = [q[3], q[0], q[1], q[2]]; }
      else { cur = rotCW(cur); }
      pv = {}; tp = {}; render();
    };
    if (crop) $('#rs', tb).onclick = () => { quad = [[0, 0], [cur.width, 0], [cur.width, cur.height], [0, cur.height]]; pos(); };
    else tb.querySelectorAll('.chip').forEach(b => b.onclick = () => { f = b.dataset.f; render(); });
  };
  ok.onclick = async () => {
    if (m === 'crop') { busy(1); await sleep(40); cur = warp(full, quad); m = 'filter'; pv = {}; tp = {}; busy(0); render(); }
    else { busy(1); await sleep(40); try { await o.onDone(cur, f); } finally { busy(0); } }
  };
  $('#bk', el).onclick = () => { if (m === 'filter' && o.mode !== 'filter') { m = 'crop'; cur = full; pv = {}; tp = {}; render(); } else o.onBack(); };
  const rs = () => { lay(); if (m === 'crop') pos(); };
  addEventListener('resize', rs); cleanup = () => removeEventListener('resize', rs);
  requestAnimationFrame(render);
}
scr.edit = () => editor(S.edit);

scr.doc = async ({ id, i: start = 0 }) => {
  const d = await getDoc(id); if (!d) return go('home');
  let i = Math.min(start, d.pages.length - 1);
  const el = h(`<div class="screen dk"><div class="bar"><button class="ib" id="bk">${ic('chev', 26, 'flip')}</button><span class="ttl" id="nm">${esc(d.name)}</span><button class="ib" id="mo">${ic('more')}</button></div>
    <div class="pager">${d.pages.map(p => `<div class="pg"><img src="${url(p.img)}"></div>`).join('')}</div><div class="pgn"></div>
    <div class="tb act"><button id="ad">${ic('plus')}<span>${t('add')}</span></button><button id="ed">${ic('edit')}<span>${t('edit')}</span></button><button id="sr">${ic('share')}<span>${t('share')}</span></button><button id="dl">${ic('trash')}<span>${t('delPage').split(' ')[0]}</span></button></div></div>`);
  app.append(el);
  const pager = $('.pager', el), pgn = $('.pgn', el);
  const upd = () => pgn.textContent = `${i + 1} / ${d.pages.length}`;
  requestAnimationFrame(() => { pager.scrollLeft = i * pager.clientWidth; upd(); });
  pager.onscroll = () => { const n = Math.round(Math.abs(pager.scrollLeft) / pager.clientWidth); if (n !== i && n < d.pages.length) { i = n; upd(); } };
  const rename = async () => { const n = prompt(t('rename'), d.name); if (n?.trim()) { d.name = n.trim(); await putDoc(d); $('#nm', el).textContent = d.name; } };
  const delDocAll = async () => { if (confirm(t('delQ'))) { await delDoc(d.id); go('home'); } };
  $('#bk', el).onclick = () => go('home');
  $('#nm', el).onclick = rename;
  $('#mo', el).onclick = () => sheet([{ l: t('rename'), f: rename }, { l: t('share'), f: () => sharePDF(d) }, { l: t('delDoc'), d: 1, f: delDocAll }]);
  $('#ad', el).onclick = () => beginScan(d.id);
  $('#sr', el).onclick = () => sharePDF(d);
  $('#dl', el).onclick = async () => {
    if (!confirm(t('delQ'))) return;
    d.pages.splice(i, 1);
    if (!d.pages.length) { await delDoc(d.id); return go('home'); }
    d.updated = Date.now(); d.thumb = await thumbOf(d.pages[0].img); await putDoc(d); go('doc', { id, i: Math.min(i, d.pages.length - 1) });
  };
  $('#ed', el).onclick = async () => {
    busy(1); const p = d.pages[i], src = await blobToCanvas(p.orig || p.img); busy(0);
    S = { docId: null, pages: [], queue: [], active: true, edit: null };
    S.edit = {
      src, mode: 'filter', filter: p.filter, title: d.name, onBack: () => go('doc', { id, i }),
      onDone: async (c, f) => { const np = await makePage(c, f); np.id = p.id; d.pages[i] = np; d.updated = Date.now(); d.thumb = await thumbOf(d.pages[0].img); await putDoc(d); S.active = false; S.edit = null; go('doc', { id, i }); }
    };
    go('edit');
  };
};

scr.me = async () => {
  const el = h(`<div class="screen"><div class="mehd"><div class="av">${ic('file', 32)}</div><div><b>MiniScan</b><span>v1.0</span></div></div>
    <div class="scroll"><div class="rows">
      <button class="row" id="rl"><span>${t('lang')}</span><em>${lang === 'fa' ? 'فارسی' : 'English'}</em></button>
      <button class="row" id="rq"><span>${t('quality')}</span><em>${t('q' + (cfg.q || 2))}</em></button>
      <button class="row" id="rf"><span>${t('defFilter')}</span><em>${t(cfg.f || 'magic')}</em></button>
      <div class="row"><span>${t('storage')}</span><em id="su">…</em></div>
    </div><p class="note">${t('note')}</p></div>${navHtml('me')}</div>`);
  app.append(el); bindNav(el);
  navigator.storage?.estimate?.().then(e => $('#su', el).textContent = (e.usage / 1048576).toFixed(1) + ' MB');
  $('#rl', el).onclick = () => sheet([{ l: 'فارسی', f: () => { lang = 'fa'; save('lang', lang); applyLang(); go('me'); } }, { l: 'English', f: () => { lang = 'en'; save('lang', lang); applyLang(); go('me'); } }]);
  $('#rq', el).onclick = () => sheet([1, 2, 3].map(q => ({ l: t('q' + q), f: () => { save('q', q); go('me'); } })));
  $('#rf', el).onclick = () => sheet(FILTERS.map(k => ({ l: t(k), f: () => { save('f', k); go('me'); } })));
};

/* ================= boot ================= */
history.replaceState({ name: 'home', p: {} }, '');
scr.home();
if ('serviceWorker' in navigator && location.protocol.startsWith('http'))
  addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => { }));
