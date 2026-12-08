'use strict';
const CATALOG = window.STYLIST_CATALOG, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = x => String(x ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const money = n => 'Rs. ' + new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 }).format(n);
const SIZES = { apparel: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], shoes: ['36', '37', '38', '39', '40', '41', '42', '43', '44'] };
const WINDOW_POLICY_DAYS = 30, WINDOW_FAQ_DAYS = 7, WINDOW_DAMAGED_DAYS = 2;
const REASONS = [
  { id: 'size', label: 'Wrong size', icon: '⇄', desc: 'Pick the size that fits.', size: true },
  { id: 'color', label: 'Wrong color', icon: '◐', desc: 'Swap to another color of this style.' },
  { id: 'damaged', label: 'Damaged / quality', icon: '⚠', desc: 'Declare the issue; photos needed at QC.' },
  { id: 'mind', label: 'Changed my mind', icon: '↩', desc: 'No refund under current policy — continues as an exchange.' }
];
const state = {
  step: 1, orderNo: '', name: '', delivered: '',
  item: null, reason: null, newSize: null, photos: false,
  cond: { unworn: false, tags: false, packaging: false },
  replaceTab: 'same', replacement: null, replaceSize: null,
  dept: 'women', role: 'all',
  ticket: null
};

const roleSizes = role => (role === 'shoes' ? SIZES.shoes : role === 'accessory' ? null : SIZES.apparel);
const articleOf = id => id.split('-').slice(0, -1).join('-');
const siblings = item => CATALOG.filter(x => articleOf(x.id) === articleOf(item.id) && x.id !== item.id);
const daysSince = d => { if (!d) return null; const ms = Date.now() - new Date(d + 'T00:00:00').getTime(); return Math.floor(ms / 86400000); };
const todayInput = () => new Date().toISOString().slice(0, 10);
const sampleDelivered = () => new Date(Date.now() - 12 * 86400000).toISOString().slice(0, 10);

/* ---------- step 1 ---------- */
function renderStep1() {
  const items = CATALOG.filter(x => x.department === state.dept && (state.role === 'all' || x.role === state.role));
  const grid = items.slice(0, 48);
  return `
  <div class="wiz">
    <div class="wiz-head"><h3>Step 1 — Order &amp; item</h3><p>Start with your order, or load the sample to see the full flow.</p></div>
    <button class="sample-btn" id="sampleBtn">✦ LOAD SAMPLE ORDER</button>
    <div class="order-grid">
      <div class="field"><label for="orderNo">ORDER NUMBER</label><input id="orderNo" type="text" value="${esc(state.orderNo)}" placeholder="e.g. LMA-84921" autocomplete="off"><span class="helper">5–12 letters/numbers (hyphens ok). Demo only — not checked against any real order.</span></div>
      <div class="field"><label for="custName">YOUR NAME</label><input id="custName" type="text" value="${esc(state.name)}" placeholder="e.g. Ayesha Khan" autocomplete="off"></div>
      <div class="field"><label for="delivered">DELIVERY DATE</label><input id="delivered" type="date" value="${esc(state.delivered)}" max="${todayInput()}"><span class="helper">Used for the exchange-window checks.</span></div>
    </div>
    <div class="pick-head"><span>SELECT THE ITEM YOU WANT TO EXCHANGE</span><span>${items.length} ITEMS IN SNAPSHOT${items.length > 48 ? ' · showing 48' : ''}</span></div>
    <div class="pick-filters">
      <div class="dept-tabs"><button data-dept="women" class="${state.dept === 'women' ? 'on' : ''}">WOMEN</button><button data-dept="men" class="${state.dept === 'men' ? 'on' : ''}">MEN</button></div>
      <div class="role-chips"><button data-role="all" class="${state.role === 'all' ? 'on' : ''}">ALL</button><button data-role="top" class="${state.role === 'top' ? 'on' : ''}">TOPS</button><button data-role="bottom" class="${state.role === 'bottom' ? 'on' : ''}">BOTTOMS</button><button data-role="shoes" class="${state.role === 'shoes' ? 'on' : ''}">SHOES</button><button data-role="accessory" class="${state.role === 'accessory' ? 'on' : ''}">ACCESSORIES</button></div>
    </div>
    <div class="item-grid">${grid.map(x => `
      <div class="item-card${state.item && state.item.id === x.id ? ' sel' : ''}" data-item="${x.id}">
        <img src="${esc(x.image)}" alt="${esc(x.title)} ${esc(x.color)}" loading="lazy">
        <div class="ic-body"><strong>${esc(x.title)}</strong><small>${esc(x.color)} · ${esc(x.category)}</small><b>${money(x.price)}</b></div>
        <span class="ic-check">✓</span>
      </div>`).join('')}</div>
    <div class="wiz-nav"><span class="wiz-hint" id="stepHint"></span><button class="next" id="nextBtn" ${state.item ? '' : 'disabled'}>CONTINUE →</button></div>
  </div>`;
}
function wireStep1() {
  $('#sampleBtn').onclick = () => {
    state.orderNo = 'LMA-84921'; state.name = 'Ayesha Khan'; state.delivered = sampleDelivered();
    state.item = CATALOG.find(x => x.id === 'cable-crew-pullover-waw26tp226-ivory');
    state.reason = null; state.newSize = null; state.replacement = null; state.replaceSize = null;
    render();
    flash('Sample order loaded: LMA-84921, delivered 12 days ago, CABLE CREW PULLOVER (IVORY). Continue to pick a reason.');
  };
  $('#orderNo').oninput = e => state.orderNo = e.target.value.trim();
  $('#custName').oninput = e => state.name = e.target.value.trim();
  $('#delivered').onchange = e => state.delivered = e.target.value;
  $$('#stepPanel [data-dept]').forEach(b => b.onclick = () => { state.dept = b.dataset.dept; render(); });
  $$('#stepPanel [data-role]').forEach(b => b.onclick = () => { state.role = b.dataset.role; render(); });
  $$('#stepPanel .item-card').forEach(c => c.onclick = () => {
    state.item = CATALOG.find(x => x.id === c.dataset.item);
    state.reason = null; state.newSize = null; state.replacement = null; state.replaceSize = null;
    render();
  });
  $('#nextBtn').onclick = () => {
    if (!validOrderNo(state.orderNo)) return flash('Enter an order number: 5–12 letters/numbers, hyphens ok (e.g. LMA-84921).', true);
    if (!state.delivered) return flash('Pick the delivery date — the window checks need it.', true);
    if (daysSince(state.delivered) < 0) return flash('Delivery date cannot be in the future.', true);
    if (!state.item) return flash('Select the item you want to exchange.', true);
    state.step = 2; render(); scrollPanel();
  };
}
const validOrderNo = v => /^[A-Za-z0-9-]{5,12}$/.test(v);

/* ---------- step 2 ---------- */
function renderStep2() {
  const it = state.item; const sizes = roleSizes(it.role);
  const r = REASONS.find(x => x.id === state.reason);
  return `
  <div class="wiz">
    <div class="wiz-head"><h3>Step 2 — Why are you exchanging?</h3><p>${esc(it.title)} · ${esc(it.color)} · ${money(it.price)}</p></div>
    <div class="reason-grid">${REASONS.map(x => `
      <button class="reason${state.reason === x.id ? ' sel' : ''}" data-reason="${x.id}"><span class="ricon">${x.icon}</span><strong>${x.label}</strong><small>${x.desc}</small></button>`).join('')}</div>
    ${state.reason && r.size && sizes ? `
    <div class="sub-field"><label>NEW SIZE — ${sizes.length === 9 ? 'UK SHOE SIZE' : 'APPAREL SIZE'}</label>
      <div class="size-chips">${sizes.map(s => `<button class="schip${state.newSize === s ? ' on' : ''}" data-size="${s}">${s}</button>`).join('')}</div>
    </div>` : ''}
    ${state.reason === 'damaged' ? `
    <div class="cond-check"><label class="chk"><input type="checkbox" id="photosChk" ${state.photos ? 'checked' : ''}> I have clear photos of the damage ready to share at QC</label>
    <span class="helper">Damaged/missing claims reported online have a 2-day window per the policy page — the check in Step 4 will flag it if your delivery date is older.</span></div>` : ''}
    ${state.reason === 'mind' ? `
    <div class="refund-note"><span>ℹ</span><div><strong>No refunds under the current published policy</strong><p>The official policy page states: “All sales are final. No refunds.” So this request continues as an <b>exchange</b> — pick a replacement in the next step.</p></div></div>` : ''}
    <div class="conds">
      <small>CONFIRM THE ITEM'S CONDITION (POLICY REQUIREMENT)</small>
      ${[
        ['unworn', 'The item is unworn / unused'],
        ['tags', 'All original tags are attached'],
        ['packaging', 'It is in the original packaging']
      ].map(([k, label]) => `<label class="chk"><input type="checkbox" data-cond="${k}" ${state.cond[k] ? 'checked' : ''}> ${label}</label>`).join('')}
    </div>
    <div class="wiz-nav"><button class="back" id="backBtn">← BACK</button><span class="wiz-hint" id="stepHint"></span><button class="next" id="nextBtn">CONTINUE →</button></div>
  </div>`;
}
function wireStep2() {
  $$('#stepPanel [data-reason]').forEach(b => b.onclick = () => { state.reason = b.dataset.reason; state.newSize = null; render(); });
  $$('#stepPanel [data-size]').forEach(b => b.onclick = () => { state.newSize = b.dataset.size; render(); });
  const pc = $('#photosChk'); if (pc) pc.onchange = e => state.photos = e.target.checked;
  $$('#stepPanel [data-cond]').forEach(c => c.onchange = e => state.cond[c.dataset.cond] = e.target.checked);
  $('#backBtn').onclick = () => { state.step = 1; render(); scrollPanel(); };
  $('#nextBtn').onclick = () => {
    if (!state.reason) return flash('Pick a reason to continue.', true);
    const sizes = roleSizes(state.item.role);
    if (state.reason === 'size' && sizes && !state.newSize) return flash('Choose the new size.', true);
    if (state.reason === 'damaged' && !state.photos) return flash('Confirm you have photos ready (required for damaged claims).', true);
    if (!state.cond.unworn || !state.cond.tags || !state.cond.packaging) return flash('Please confirm all three condition checks — the policy requires unworn items with tags and original packaging.', true);
    state.step = 3;
    if (state.reason === 'size') { state.replaceTab = 'same'; state.replacement = state.item; state.replaceSize = state.newSize; }
    render(); scrollPanel();
  };
}

/* ---------- step 3 ---------- */
function renderStep3() {
  const it = state.item;
  const sizes = roleSizes(it.role);
  const sibs = siblings(it);
  const others = CATALOG.filter(x => x.role === it.role && x.department === it.department && x.id !== it.id).slice(0, 24);
  const rep = state.replacement;
  const diff = rep ? rep.price - it.price : 0;
  const needSize = rep && roleSizes(rep.role);
  return `
  <div class="wiz">
    <div class="wiz-head"><h3>Step 3 — What would you like instead?</h3><p>${esc(it.title)} · ${esc(it.color)} · ${money(it.price)} → pick a replacement</p></div>
    <div class="rep-tabs"><button class="${state.replaceTab === 'same' ? 'on' : ''}" data-tab="same">SAME STYLE</button><button class="${state.replaceTab === 'other' ? 'on' : ''}" data-tab="other">DIFFERENT ITEM</button></div>
    ${state.replaceTab === 'same' ? `
      <div class="same-block">
        <div class="item-card${(!sibs.length || (state.replacement && state.replacement.id === it.id)) ? ' sel' : ''}" data-same="self"><img src="${esc(it.image)}" alt="${esc(it.title)}" loading="lazy"><div class="ic-body"><strong>${esc(it.title)}</strong><small>${esc(it.color)}${state.reason === 'size' ? ' · DIFFERENT SIZE' : ''}</small><b>${money(it.price)}</b></div><span class="ic-check">✓</span></div>
        ${sibs.length ? sibs.map(x => `<div class="item-card${state.replacement && state.replacement.id === x.id ? ' sel' : ''}" data-same="${x.id}"><img src="${esc(x.image)}" alt="${esc(x.title)} ${esc(x.color)}" loading="lazy"><div class="ic-body"><strong>${esc(x.title)}</strong><small>${esc(x.color)} · OTHER COLOR</small><b>${money(x.price)}</b></div><span class="ic-check">✓</span></div>`).join('') : '<p class="no-sibs">No other colors of this style are in the snapshot — different sizes are still available, or switch to a different item.</p>'}
      </div>
      ${sizes ? `<div class="sub-field"><label>${state.reason === 'size' ? 'SIZE (NEW)' : 'SIZE'}</label><div class="size-chips">${sizes.map(s => `<button class="schip${state.replaceSize === s ? ' on' : ''}" data-rsize="${s}">${s}</button>`).join('')}</div></div>` : ''}
    ` : `
      <div class="item-grid">${others.map(x => `
        <div class="item-card${rep && rep.id === x.id ? ' sel' : ''}" data-other="${x.id}"><img src="${esc(x.image)}" alt="${esc(x.title)} ${esc(x.color)}" loading="lazy"><div class="ic-body"><strong>${esc(x.title)}</strong><small>${esc(x.color)} · ${esc(x.category)}</small><b>${money(x.price)}</b></div><span class="ic-check">✓</span></div>`).join('')}</div>
      ${needSize ? `<div class="sub-field"><label>SIZE FOR THE REPLACEMENT</label><div class="size-chips">${roleSizes(rep.role).map(s => `<button class="schip${state.replaceSize === s ? ' on' : ''}" data-rsize="${s}">${s}</button>`).join('')}</div></div>` : ''}
    `}
    ${rep ? `<div class="diff-box ${diff > 0 ? 'pay' : diff < 0 ? 'credit' : 'zero'}">
      <div><small>PRICE DIFFERENCE</small><strong>${diff === 0 ? 'No difference' : (diff > 0 ? 'You pay the difference: ' : 'Refund credit: ') + money(Math.abs(diff))}</strong><span>${diff > 0 ? 'Collected at dispatch of the replacement.' : diff < 0 ? 'Returned to the original payment method.' : 'Same price — nothing to settle.'}</span></div>
    </div>` : ''}
    <div class="wiz-nav"><button class="back" id="backBtn">← BACK</button><span class="wiz-hint" id="stepHint"></span><button class="next" id="nextBtn">GENERATE LABEL →</button></div>
  </div>`;
}
function wireStep3() {
  $('#backBtn').onclick = () => { state.step = 2; render(); scrollPanel(); };
  $$('#stepPanel [data-tab]').forEach(b => b.onclick = () => { state.replaceTab = b.dataset.tab; state.replacement = b.dataset.tab === 'same' ? (state.reason === 'size' ? state.item : null) : null; state.replaceSize = state.reason === 'size' ? state.newSize : null; render(); });
  $$('#stepPanel [data-same]').forEach(c => c.onclick = () => {
    state.replaceTab = 'same';
    state.replacement = c.dataset.same === 'self' ? state.item : CATALOG.find(x => x.id === c.dataset.same);
    state.replaceSize = state.reason === 'size' ? state.newSize : null;
    render();
  });
  $$('#stepPanel [data-other]').forEach(c => c.onclick = () => {
    state.replaceTab = 'other';
    state.replacement = CATALOG.find(x => x.id === c.dataset.other);
    state.replaceSize = null;
    render();
  });
  $$('#stepPanel [data-rsize]').forEach(b => b.onclick = () => { state.replaceSize = b.dataset.rsize; render(); });
  $('#nextBtn').onclick = () => {
    if (!state.replacement) return flash('Pick a replacement (or keep the same style in a different size).', true);
    if (roleSizes(state.replacement.role) && !state.replaceSize) return flash('Choose a size for the replacement.', true);
    if (state.reason === 'size' && !state.newSize) return flash('Choose the new size for your item.', true);
    goReview();
  };
}
function goReview() {
  state.step = 4;
  state.ticket = 'EX-DEMO-' + String(Math.floor(100000 + Math.random() * 900000));
  render(); scrollPanel();
}

/* ---------- step 4 ---------- */
function renderStep4() {
  const it = state.item, rep = state.replacement;
  const d = daysSince(state.delivered);
  const okPolicy = d <= WINDOW_POLICY_DAYS;
  const inFaq = d <= WINDOW_FAQ_DAYS;
  const damaged = state.reason === 'damaged';
  const okDamaged = d <= WINDOW_DAMAGED_DAYS;
  const r = REASONS.find(x => x.id === state.reason);
  const reasonText = state.reason === 'size' ? `WRONG SIZE → ${state.newSize}` : state.reason === 'color' ? 'WRONG COLOR' : state.reason === 'damaged' ? 'DAMAGED / QUALITY' : 'NO LONGER NEEDED';
  const repLine = `${rep.title} · ${rep.color}${state.replaceSize ? ' · ' + state.replaceSize : ''}`;
  const diff = rep ? rep.price - it.price : 0;
  return `
  <div class="wiz">
    <div class="wiz-head"><h3>Step 4 — Checks, ticket &amp; label</h3><p>${state.ticket} · ${esc(reasonText)}</p></div>
    <div class="check-panel">
      <small>POLICY VALIDATION (SNAPSHOT RULES — VERIFY ON THE OFFICIAL PAGE)</small>
      <div class="check ${okPolicy ? 'pass' : 'fail'}"><span>${okPolicy ? '✓' : '✗'}</span><div><strong>Exchange window — ${d} day${d === 1 ? '' : 's'} since delivery</strong><p>${okPolicy ? `Within the ${WINDOW_POLICY_DAYS}-day window (policy page).` : `Outside the ${WINDOW_POLICY_DAYS}-day window (policy page). A real system would block here — this demo continues for illustration.`}</p></div></div>
      <div class="check ${inFaq ? 'pass' : 'warn'}"><span>${inFaq ? '✓' : '⚠'}</span><div><strong>FAQ discrepancy check</strong><p>${inFaq ? `Also within the ${WINDOW_FAQ_DAYS}-day window mentioned in the site FAQ.` : `Outside the ${WINDOW_FAQ_DAYS}-day window the site FAQ mentions. The FAQ and the policy page currently disagree (${WINDOW_FAQ_DAYS} vs ${WINDOW_POLICY_DAYS} days) — confirm on the official policy page before relying on either.`}</p></div></div>
      ${damaged ? `<div class="check ${okDamaged ? 'pass' : 'fail'}"><span>${okDamaged ? '✓' : '✗'}</span><div><strong>Damaged-claim window — 2 days online</strong><p>${okDamaged ? 'Within the 2-day online claim window (policy page).' : `Delivered ${d} days ago — outside the 2-day online window for damaged/missing claims. A real system would route this to a human agent.`}</p></div></div>` : ''}
      ${state.reason === 'mind' ? `<div class="check info"><span>ℹ</span><div><strong>Refund check</strong><p>The published policy states “All sales are final. No refunds.” — this request is processed as an exchange, not a cash refund.</p></div></div>` : ''}
      <div class="check pass"><span>✓</span><div><strong>Item condition</strong><p>Unworn, tags attached, original packaging — confirmed by the customer in Step 2.</p></div></div>
      <div class="check info"><span>ℹ</span><div><strong>Sale-item check</strong><p>This item is a regular catalog piece from the snapshot (sale/clearance items are generally excluded from exchange).</p></div></div>
    </div>
    <div class="tracker"><small>REQUEST STATUS — ${state.ticket}</small>
      <div class="track"><i class="on">REQUESTED</i><i>APPROVED</i><i>PICKUP SCHEDULED</i><i>DISPATCHED</i><i>COMPLETED</i></div>
      <p class="helper">In production these stages update from the backend (QC, courier booking, dispatch). Here "Requested" is the real furthest stage of a demo.</p>
    </div>
    <div class="label" id="exchangeLabel">
      <div class="lb-head">
        <div><small>LAMA RETAIL — EXCHANGE LABEL (DEMO)</small><strong>${state.ticket}</strong></div>
        <div class="lb-bars" aria-hidden="true">${Array.from({ length: 34 }, (_, i) => `<i style="width:${1 + (i * 7) % 3}px"></i>`).join('')}</div>
      </div>
      <div class="lb-grid">
        <div><small>ORDER</small><b>${esc(state.orderNo)}</b></div>
        <div><small>CUSTOMER</small><b>${esc(state.name || '—')}</b></div>
        <div><small>DELIVERED</small><b>${esc(state.delivered)}</b></div>
        <div><small>REASON</small><b>${esc(reasonText)}</b></div>
        <div class="lb-item"><img src="${esc(it.image)}" alt="${esc(it.title)}"><div><small>RETURNING ITEM</small><b>${esc(it.title)}</b><span>${esc(it.color)} · ${money(it.price)} · SKU ${esc(it.sku.split('-').slice(0, 2).join('-'))}</span></div></div>
        <div class="lb-item"><img src="${esc(rep.image)}" alt="${esc(rep.title)}"><div><small>REPLACEMENT</small><b>${esc(repLine)}</b><span>${diff === 0 ? 'No price difference' : diff > 0 ? 'Pay difference: ' + money(diff) : 'Refund credit: ' + money(-diff)}</span></div></div>
      </div>
      <ol class="lb-instr">
        <li>Pack the returning item in its original packaging with all tags attached, unworn.</li>
        <li>Attach this label to the outside of the parcel (demo — print it or use it as a reference).</li>
        <li>Drop it at the courier partner point or a LAMA store (pickup would be scheduled in production).</li>
        <li>The replacement is dispatched after QC approval; price differences are settled at that point.</li>
      </ol>
      <p class="lb-note">CONCEPT DEMO — no real exchange was created. Ticket numbers are illustrative. Official policy: pk.lamaretail.com/pages/return-exchange-policy</p>
    </div>
    <div class="wiz-nav actions"><button class="back" id="backBtn">← BACK</button>
      <button class="next" id="printBtn">🖨 PRINT LABEL</button>
      <button class="next ghost" id="copyTicket">COPY TICKET ID</button>
      <button class="next ghost" id="restartBtn">START ANOTHER ↺</button>
    </div>
  </div>`;
}
function wireStep4() {
  $('#backBtn').onclick = () => { state.step = 3; render(); scrollPanel(); };
  $('#printBtn').onclick = () => window.print();
  $('#copyTicket').onclick = e => copyText(state.ticket, e.currentTarget);
  $('#restartBtn').onclick = () => {
    Object.assign(state, { step: 1, orderNo: '', name: '', delivered: '', item: null, reason: null, newSize: null, photos: false, cond: { unworn: false, tags: false, packaging: false }, replaceTab: 'same', replacement: null, replaceSize: null, ticket: null });
    render(); scrollPanel();
  };
}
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

/* ---------- shell ---------- */
function render() {
  const panel = $('#stepPanel');
  panel.innerHTML = [renderStep1, renderStep2, renderStep3, renderStep4][state.step - 1]();
  [wireStep1, wireStep2, wireStep3, wireStep4][state.step - 1]();
  $$('#stepsBar .sbar').forEach(s => s.classList.toggle('on', Number(s.dataset.s) <= state.step));
}
function scrollPanel() { $('#wizard').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
let flashTimer = null;
function flash(msg, err) {
  const h = $('#stepHint');
  h.textContent = msg;
  h.className = 'wiz-hint' + (err ? ' err' : '');
  clearTimeout(flashTimer);
  flashTimer = setTimeout(() => { h.textContent = ''; h.className = 'wiz-hint'; }, 5000);
}
function init() {
  $('#teamOpen').onclick = () => $('#teamDialog').showModal();
  $('#teamClose').onclick = () => $('#teamDialog').close();
  render();
}
document.addEventListener('DOMContentLoaded', init);
