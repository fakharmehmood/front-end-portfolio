'use strict';
const R = window.LAMA_REF, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = x => String(x ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ART = /^([A-Z])([A-Z]{2})(\d{2})([A-Z]{2})(\d{3})$/;
const YEARS = ['24', '25', '26'];
const state = { art: 'paste', colors: [], sizes: [], sizeKind: 'apparel' };
let lastListing = null;

/* ---------- colour codes ---------- */
function codeFromName(name) {
  const n = String(name || '').trim().toLowerCase();
  if (!n) return null;
  if (/^[a-z]{3}$/.test(n)) return n.toUpperCase();
  const hit = R.colors.find(c => c.name.toLowerCase() === n);
  return hit ? hit.code : null;
}
function nameForCode(code) {
  const hit = R.colors.find(c => c.code === code);
  return hit ? hit.name : String(code).toLowerCase();
}
function addColor(nameOrCode) {
  const raw = String(nameOrCode || '').trim();
  if (!raw) return false;
  let code;
  if (/^[a-z]{3}$/i.test(raw)) code = raw.toUpperCase();
  else {
    code = codeFromName(raw);
    if (!code) code = raw.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3);
    if (code.length < 3) return false;
  }
  if (!state.colors.includes(code)) state.colors.push(code);
  return true;
}

/* ---------- article code ---------- */
function currentArticle() {
  if (state.art === 'paste') return $('#article').value.trim().toUpperCase();
  const d = $('#dept').value, s = $('#season').value, y = $('#year').value, c = $('#cat').value, n = $('#style').value.trim();
  if (!/^\d{3}$/.test(n)) return '';
  return d + s + y + c + n;
}
function parseArticle(code) {
  const m = String(code || '').toUpperCase().match(ART);
  if (!m) return null;
  return { dept: m[1], season: m[2], year: m[3], cat: m[4], style: m[5] };
}

/* ---------- size + colour resolution ---------- */
function catIsShoe(cat) {
  const c = R.categories.find(x => x.code === cat);
  return c ? c.sizes === 'shoes' : false;
}
function sizeLabel(code) {
  return R.apparel_size_labels[code] || code;
}

/* ---------- SEO ---------- */
function seoOutput(a, title) {
  const catLabel = (R.categories.find(c => c.code === a.cat) || {}).label || a.cat;
  const deptLabel = (R.depts.find(d => d.code === a.dept) || {}).label || a.dept;
  const seasonLabel = (R.seasons.find(s => s.code === a.season) || {}).label || a.season;
  const t = title.toLowerCase();
  const productType = catLabel === 'Tops' ? 'Top' : catLabel === 'Bottoms' ? 'Bottom' : catLabel;
  const metaTitle = `${title} ${nameForCode(state.colors[0] || '')} | LAMA`.slice(0, 60);
  const metaDesc = `Shop the ${deptLabel.toLowerCase()} ${t} in ${state.colors.map(nameForCode).join(', ')}. ${title} in a ${($('#fabric').value.trim() || 'premium')} fabric. Free returns.`.slice(0, 155);
  const tags = [
    deptLabel.toLowerCase(), productType.toLowerCase(), t, nameForCode(state.colors[0] || ''),
    'lama', `lama ${deptLabel.toLowerCase()}`, `${seasonLabel.toLowerCase()}`
  ];
  const fabric = $('#fabric').value.trim().toLowerCase();
  if (fabric) tags.push(fabric);
  const fit = $('#fit').value.trim().toLowerCase();
  if (fit) tags.push(fit + ' fit');
  return {
    product_type: productType,
    handle: t.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + a.dept.toLowerCase() + a.season + a.year + a.cat + a.style + '-' + (state.colors[0] || 'col').toLowerCase(),
    meta_title: metaTitle,
    meta_description: metaDesc,
    tags: [...new Set(tags)].slice(0, 8).join(', '),
    collections: `${deptLabel} · ${seasonLabel}`
  };
}

/* ---------- copy (template-based, EN + Roman Urdu) ---------- */
function singular(label) {
  const map = { 'Tops': 'top', 'Bottoms': 'bottom', 'Loafers': 'loafer', 'Slides': 'slide', 'Sneakers': 'sneaker', 'Heels': 'heel', 'Pumps': 'pump', 'Shoes': 'shoe', 'Dresses': 'dress', 'Sandal': 'sandal', 'Mules': 'mule', 'Bags': 'bag', 'Winter wear': 'winter piece', 'Footwear': 'footwear', 'Handbag': 'handbag', 'Belt': 'belt', 'Coat': 'coat', 'Eyewear': 'eyewear', 'Wallet': 'wallet', 'Accessory': 'accessory', 'Socks': 'sock', 'Jacket': 'jacket' };
  return map[label] || (label.toLowerCase().endsWith('s') ? label.toLowerCase().slice(0, -1) : label.toLowerCase());
}
function copyOutput(a, title) {
  const deptLabel = (R.depts.find(d => d.code === a.dept) || {}).label || 'LAMA';
  const deptPoss = { W: "women's", M: "men's", U: 'unisex' }[a.dept] || 'unisex';
  const catLabel = (R.categories.find(c => c.code === a.cat) || {}).label || 'piece';
  const catSingular = singular(catLabel);
  const fabric = $('#fabric').value.trim() || 'a premium fabric';
  const fit = $('#fit').value.trim() || 'a considered';
  const occ = $('#occ').value;
  const occText = { everyday: 'everyday', office: 'the office', formal: 'formal occasions', winter: 'cooler days', leisure: 'the weekend' }[occ] || 'everyday';
  const colors = state.colors.map(nameForCode);
  const colorPhrase = colors.length > 1 ? `Available in ${colors.join(', ')}.` : `Available in ${colors[0] || 'a versatile shade'}.`;

  const en = `Meet the ${title} — a ${deptPoss} ${catSingular} made for ${occText}.
Crafted in ${fabric} with ${fit} fit, it moves with the way you actually dress: easy on hard days, polished when it counts.
${colorPhrase} Pair it with your existing pieces and it will earn a permanent spot in the rotation.`;

  const urdu = `Pesh hai ${title} — ${deptLabel} ke liye ek ${catSingular} jo ${occText === 'the office' ? 'office' : occText === 'cooler days' ? 'sardi ke din' : 'rozmarrah'} ke liye banaya gaya hai.
${cap(fabric)} fabric aur ${cap(fit)} fit ke saath, ye aap ke har style ke saath match karta hai — aasan rozana, aur formal jab zaroorat ho.
${colorPhrase.replace('Available in ', 'Available colors: ')} Apni pehle se maujood pieces ke saath combine karein aur isay rotation ki permanent jagah dein.`;

  const ig = `The new ${title} is here. ✳
${title[0] ? firstWord(title) : 'This'} in ${fabric.split(' ')[0] || 'fine'} fabric, ${fit} fit, built for ${occText}.
Available in ${colors.join(' + ')}.
#lama #lamaretail #${(catLabel.replace(/\s/g, '').toLowerCase())} ${colors.map(c => '#' + c.toLowerCase().replace(/\s/g, '')).join(' ')}`;

  const wa = `*${title}* — ${deptLabel}
${cap(fabric)} · ${cap(fit)} fit
Colors: ${colors.join(', ')}
Best for: ${occText}

Order / size guide: pak.lamaretail.com
(Prices & stock may change — please confirm on the site.)`;

  return { en, urdu, ig, wa };
}
function cap(s) { s = String(s).trim(); return s ? s[0].toUpperCase() + s.slice(1) : s; }
function firstWord(s) { return String(s).trim().split(' ')[0] || s; }

/* ---------- SKU table ---------- */
function skuOutput(article) {
  const rows = [];
  const sizes = state.sizes.length ? state.sizes : (state.sizeKind === 'shoes' ? R.shoe_sizes : R.apparel_sizes);
  const colors = state.colors.length ? state.colors : ['BLK'];
  const base = article || 'XXXXXX';
  for (const c of colors) {
    for (const s of sizes) {
      rows.push({ code: `${base}-${s}-${c}`, size: s, sizeLabel: state.sizeKind === 'shoes' ? s : sizeLabel(s), color: c, colorName: nameForCode(c), warn: !/^[A-Z]{3}$/.test(c) || !/^[A-Z0-9]{3}$/.test(s) });
    }
  }
  return rows;
}

/* ---------- size chart HTML ---------- */
function chartOutput(article, title) {
  const sizes = state.sizes.length ? state.sizes : (state.sizeKind === 'shoes' ? R.shoe_sizes : R.apparel_sizes);
  const isShoe = state.sizeKind === 'shoes';
  const head = isShoe
    ? `<tr><th>UK Size</th><th>EU</th><th>US (W)</th><th>Foot Length (cm)</th></tr>`
    : `<tr><th>Size</th><th>Chest (cm)</th><th>Waist (cm)</th><th>Hip (cm)</th></tr>`;
  const eu = { '036':'36','037':'37','038':'38','039':'39','040':'40','041':'41','042':'42','043':'43','044':'44' };
  const us = { '036':'5','037':'6','038':'7','039':'7.5','040':'8','041':'9','042':'9.5','043':'10','044':'11' };
  const foot = { '036':'23.0','037':'23.5','038':'24.0','039':'24.5','040':'25.0','041':'25.5','042':'26.0','043':'26.5','044':'27.5' };
  const chest = { XSM:'82',SML:'86',MED:'92',LRG:'98',XLG:'104',XXL:'110' };
  const waist = { XSM:'64',SML:'68',MED:'74',LRG:'80',XLG:'86',XXL:'92' };
  const hip = { XSM:'88',SML:'92',MED:'98',LRG:'104',XLG:'110',XXL:'116' };
  let rows = '';
  for (const s of sizes) {
    if (isShoe) rows += `<tr><td>${s}</td><td>${eu[s] || '—'}</td><td>${us[s] || '—'}</td><td>${foot[s] || '—'}</td></tr>`;
    else rows += `<tr><td>${sizeLabel(s)}</td><td>${chest[s] || '—'}</td><td>${waist[s] || '—'}</td><td>${hip[s] || '—'}</td></tr>`;
  }
  return `<!-- LAMA size chart — ${esc(title)} (${esc(article)}) -->
<!-- Draft template: verify measurements against the approved chart before publishing. -->
<div class="lama-size-chart" data-article="${esc(article)}">
  <table>
    <thead>${head}</thead>
    <tbody>${rows}</tbody>
  </table>
  <p class="lama-size-chart-note">Measurements are in centimetres. Refer to the product page for fit guidance.</p>
</div>
<style>
  .lama-size-chart table{width:100%;border-collapse:collapse;font-family:inherit;font-size:14px}
  .lama-size-chart th,.lama-size-chart td{text-align:left;padding:12px 14px;border-bottom:1px solid #e2dfd7}
  .lama-size-chart thead th{font-size:12px;letter-spacing:.5px;text-transform:uppercase;color:#6f7268}
  .lama-size-chart-note{font-size:12px;color:#8a8a80;margin-top:10px}
</style>`;
}

/* ---------- Shopify-style CSV ---------- */
function csvOutput(article, title) {
  const seo = seoOutput(parseArticle(article) || {}, title);
  const copy = copyOutput(parseArticle(article) || {}, title);
  const rows = skuOutput(article);
  const fabric = $('#fabric').value.trim();
  const fit = $('#fit').value.trim();
  const head = ['Title','Body (HTML)','Vendor','Type','Tags','Published','Variant SKU','Variant Grams','Variant Inventory Tracker','Option1 Name','Option1 Value','Option2 Name','Option2 Value'];
  const q = v => '"' + String(v).replace(/"/g, '""') + '"';
  const body = q(copy.en.replace(/\n/g, '<br>'));
  const lines = [head.join(',')];
  rows.forEach((r, i) => {
    lines.push([
      i === 0 ? q(title) : '',
      i === 0 ? body : '',
      i === 0 ? q('LAMA') : '',
      i === 0 ? q(seo.product_type) : '',
      i === 0 ? q(seo.tags) : '',
      i === 0 ? 'true' : '',
      r.code,
      '',
      'shopify',
      i === 0 ? q('Colour') : '',
      q(r.colorName),
      i === 0 ? q(state.sizeKind === 'shoes' ? 'Size (UK)' : 'Size') : '',
      q(r.sizeLabel)
    ].join(','));
  });
  return lines.join('\n');
}

/* ---------- rendering ---------- */
function renderPanel(tag, title, count, bodyHtml) {
  return `<section class="panel">
    <div class="panel-head"><div><div class="tag">${tag}</div><h4>${title}</h4></div>${count ? `<span class="count">${count}</span>` : ''}</div>
    <div class="panel-body">${bodyHtml}</div>
  </section>`;
}
function render() {
  const article = currentArticle();
  const p = parseArticle(article);
  const title = $('#title').value.trim() || 'Untitled Piece';
  const boxes = [];
  if (!p) {
    boxes.push(`<div class="empty" style="margin-top:0"><span>⚠</span><h3>Check the article code.</h3><p><strong>${esc(article || '(empty)')}</strong> doesn't match the store's structure: Dept + Season + Year + Category + 3-digit style. Example: <code style="font-family:monospace">WAW26TP205</code>.</p></div>`);
  }
  const skus = skuOutput(article);
  const skuHtml = `<button class="copy-line" data-copy="sku">COPY ALL CODES</button><div class="sku-grid">${skus.map(r => `<div class="sku-cell${r.warn ? ' warn' : ''}"><div class="c">${esc(r.colorName.toUpperCase())}</div><div class="code">${esc(r.code)}</div><div class="s">Size ${esc(r.sizeLabel)}</div></div>`).join('')}</div>`;
  boxes.push(renderPanel('01 — CATALOG', 'SKU codes', skus.length + ' codes', skuHtml));

  if (p) {
    const seo = seoOutput(p, title);
    const seoHtml = `<button class="copy-line" data-copy="seo">COPY ALL</button><ul class="seo-list">
      <li class="seo-row"><div class="k">PRODUCT_TYPE</div><div class="v"><code>${esc(seo.product_type)}</code></div></li>
      <li class="seo-row"><div class="k">HANDLE</div><div class="v"><code>${esc(seo.handle)}</code></div></li>
      <li class="seo-row"><div class="k">META TITLE</div><div class="v">${esc(seo.meta_title)}</div></li>
      <li class="seo-row"><div class="k">META DESC</div><div class="v">${esc(seo.meta_description)}</div></li>
      <li class="seo-row"><div class="k">TAGS</div><div class="v">${esc(seo.tags)}</div></li>
      <li class="seo-row"><div class="k">COLLECTIONS</div><div class="v">${esc(seo.collections)}</div></li>
    </ul>`;
    boxes.push(renderPanel('02 — SEO', 'Standardised tags', '', seoHtml));

    const copy = copyOutput(p, title);
    const copyHtml = `
      <div class="copy-block"><div class="lbl"><span>WEBSITE · ENGLISH</span><button data-copytext="en">COPY</button></div><p class="prose">${esc(copy.en)}</p></div>
      <div class="copy-block"><div class="lbl"><span>WEBSITE · ROMAN URDU</span><button data-copytext="urdu">COPY</button></div><p class="prose urdu">${esc(copy.urdu)}</p></div>
      <div class="copy-block"><div class="lbl"><span>INSTAGRAM CAPTION</span><button data-copytext="ig">COPY</button></div><p class="prose">${esc(copy.ig)}</p></div>
      <div class="copy-block"><div class="lbl"><span>WHATSAPP CAPTION</span><button data-copytext="wa">COPY</button></div><p class="prose">${esc(copy.wa)}</p></div>`;
    boxes.push(renderPanel('03 — COPY', 'Ready to review', 'EN + Urdu', copyHtml));

    const chart = chartOutput(article, title);
    boxes.push(renderPanel('04 — SIZE CHART', 'Clean HTML', '', `<button class="copy-line" data-copy="chart">COPY HTML</button><pre class="chart-pre">${esc(chart)}</pre>`));
  }

  $('#panels').hidden = false;
  $('#panels').innerHTML = boxes.join('');
  $('#empty').hidden = true;
  $('#outActions').hidden = !p;
  $('#outTitle').textContent = p ? title : 'Almost there';
  $('#outSub').textContent = p ? `${skus.length} SKUs · 2 languages · 4 outputs` : 'Fix the article code to unlock SEO, copy and exports.';
  lastListing = p ? { article, title, seo: seoOutput(p, title), copy: copyOutput(p, title), chart: chartOutput(article, title), csv: csvOutput(article, title), skus } : null;
}

/* ---------- copy + download helpers ---------- */
function copyText(text, btn) {
  const done = () => { if (btn) { const o = btn.textContent; btn.textContent = 'COPIED ✓'; setTimeout(() => btn.textContent = o, 1400); } };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  else fallbackCopy(text, done);
}
function fallbackCopy(text, cb) {
  const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta); cb();
}
function download(name, text, type) {
  const blob = new Blob([text], { type: type || 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 800);
}
function allText() {
  if (!lastListing) return '';
  const L = lastListing;
  return `LAMA LISTING DRAFT — ${L.title}\nArticle: ${L.article}\n\n[SKU CODES]\n${L.skus.map(s => s.code).join('\n')}\n\n[SEO]\nproduct_type: ${L.seo.product_type}\nhandle: ${L.seo.handle}\nmeta_title: ${L.seo.meta_title}\nmeta_description: ${L.seo.meta_description}\ntags: ${L.seo.tags}\ncollections: ${L.seo.collections}\n\n[WEBSITE · ENGLISH]\n${L.copy.en}\n\n[WEBSITE · ROMAN URDU]\n${L.copy.urdu}\n\n[INSTAGRAM]\n${L.copy.ig}\n\n[WHATSAPP]\n${L.copy.wa}\n`;
}

/* ---------- chips ---------- */
function renderColorChips() {
  const known = R.colors.slice(0, 24);
  const custom = state.colors.filter(c => !known.some(k => k.code === c));
  const items = [...known, ...custom.map(c => ({ code: c, name: nameForCode(c) }))];
  $('#colorChips').innerHTML = items.map(c => `<button class="chip${state.colors.includes(c.code) ? ' active' : ''}" data-color="${c.code}"><span class="dot"></span>${esc(c.name)} <small>${c.code}</small></button>`).join('');
  $$('#colorChips .chip').forEach(ch => ch.onclick = () => {
    const code = ch.dataset.color;
    state.colors = state.colors.includes(code) ? state.colors.filter(c => c !== code) : [...state.colors, code];
    renderColorChips();
  });
}
function renderSizeChips() {
  const sizes = state.sizeKind === 'shoes' ? R.shoe_sizes : R.apparel_sizes;
  $('#sizeChips').innerHTML = sizes.map(s => `<button class="chip${state.sizes.includes(s) ? ' active' : ''}" data-size="${s}">${state.sizeKind === 'shoes' ? s : sizeLabel(s)}</button>`).join('');
  $$('#sizeChips .chip').forEach(ch => ch.onclick = () => {
    const s = ch.dataset.size;
    state.sizes = state.sizes.includes(s) ? state.sizes.filter(x => x !== s) : [...state.sizes, s];
    renderSizeChips();
  });
}
function syncSizeKind() {
  const cat = state.art === 'build' ? $('#cat').value : ((parseArticle($('#article').value)) || {}).cat;
  const kind = cat && catIsShoe(cat) ? 'shoes' : 'apparel';
  if (kind !== state.sizeKind) { state.sizeKind = kind; state.sizes = []; renderSizeChips(); }
  $('#sizeHelper').textContent = kind === 'shoes' ? 'Shoe category — UK sizes (36–44) shown.' : 'Apparel sizes by default. Shoe categories switch to UK sizes.';
}

/* ---------- wire up ---------- */
function init() {
  $('#dept').innerHTML = R.depts.map(d => `<option value="${d.code}">${d.label}</option>`).join('');
  $('#season').innerHTML = R.seasons.map(s => `<option value="${s.code}">${s.label} (${s.code})</option>`).join('');
  $('#year').innerHTML = YEARS.map(y => `<option value="${y}" ${y === '26' ? 'selected' : ''}>20${y}</option>`).join('');
  $('#cat').innerHTML = R.categories.map(c => `<option value="${c.code}">${c.label} (${c.code})</option>`).join('');
  $('#article').value = 'WAW26TP205';
  $('#title').value = 'Crinkle Knit Button-Down';
  $('#fabric').value = 'crinkle knit';
  $('#fit').value = 'relaxed';
  addColor('Coffee'); addColor('Ivory');
  state.sizes = ['SML', 'MED', 'LRG'];
  renderColorChips(); renderSizeChips(); syncSizeKind();

  $$('.mode').forEach(b => b.onclick = () => {
    state.art = b.dataset.art;
    $$('.mode').forEach(x => x.classList.toggle('active', x === b));
    $('#pasteField').hidden = state.art !== 'paste';
    $('#buildField').hidden = state.art !== 'build';
    syncSizeKind();
  });
  $('#addColor').onclick = () => { if (addColor($('#customColor').value)) { $('#customColor').value = ''; renderColorChips(); } };
  $('#customColor').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#addColor').click(); } });
  $('#generate').onclick = () => { state.sizeKind = state.sizeKind; syncSizeKind(); render(); $('#output').scrollIntoView({ behavior: 'smooth', block: 'start' }); };

  $('#panels').addEventListener('click', e => {
    const btn = e.target.closest('[data-copy],[data-copytext]');
    if (!btn || !lastListing) return;
    const L = lastListing;
    if (btn.dataset.copy === 'sku') copyText(L.skus.map(s => s.code).join('\n'), btn);
    if (btn.dataset.copy === 'seo') copyText(`product_type: ${L.seo.product_type}\nhandle: ${L.seo.handle}\nmeta_title: ${L.seo.meta_title}\nmeta_description: ${L.seo.meta_description}\ntags: ${L.seo.tags}\ncollections: ${L.seo.collections}`, btn);
    if (btn.dataset.copy === 'chart') copyText(L.chart, btn);
    if (btn.dataset.copytext === 'en') copyText(L.copy.en, btn);
    if (btn.dataset.copytext === 'urdu') copyText(L.copy.urdu, btn);
    if (btn.dataset.copytext === 'ig') copyText(L.copy.ig, btn);
    if (btn.dataset.copytext === 'wa') copyText(L.copy.wa, btn);
  });
  $('#copyAll').onclick = () => copyText(allText(), $('#copyAll'));
  $('#downloadCsv').onclick = () => { if (lastListing) download(`lama-${lastListing.article}-listing.csv`, lastListing.csv, 'text/csv'); };
  $('#downloadChart').onclick = () => { if (lastListing) download(`lama-${lastListing.article}-size-chart.html`, lastListing.chart, 'text/html'); };

  $('#teamOpen').onclick = () => $('#teamDialog').showModal();
  $('#teamClose').onclick = () => $('#teamDialog').close();

  // support ?article=CODE&title= for quick testing
  const q = new URLSearchParams(location.search);
  if (q.get('article')) { $('#article').value = q.get('article').toUpperCase(); $('#title').value = q.get('title') || $('#title').value; }
  render();
}
document.addEventListener('DOMContentLoaded', init);
