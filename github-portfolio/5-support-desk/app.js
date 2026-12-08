'use strict';
const KB = window.LAMA_KB, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = x => String(x ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const state = { lang: 'auto', transcript: [], busy: false };

/* ---------- text helpers ---------- */
function normalize(s) {
  return String(s).toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
}
function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function kwMatches(norm, kw) {
  const k = normalize(kw);
  if (!k) return false;
  if (/^[\x00-\x7F\s]+$/.test(k)) {
    const re = new RegExp('\\b' + escRe(k) + (k.length >= 4 ? 's?' : '') + '\\b');
    return re.test(norm);
  }
  return norm.includes(k);
}

/* ---------- intent engine ---------- */
function detect(text) {
  const norm = normalize(text);
  let best = null;
  for (const it of KB.intents) {
    let score = 0; const matched = [];
    for (const kw of it.keywords) {
      if (kwMatches(norm, kw)) {
        score += kw.split(' ').length * (normalize(kw).length >= 5 ? 1.5 : 1) + 1;
        matched.push(kw);
      }
    }
    if (score > 0 && (!best || score > best.score)) best = { intent: it, score, matched };
  }
  if (!best) return null;
  const light = ['greeting', 'thanks', 'bye'];
  if (best.score >= 2 || (light.includes(best.intent.id) && best.score >= 1)) return best;
  return null;
}
function inputLang(text) {
  const norm = normalize(text);
  if (/[\u0600-\u06FF]/.test(norm)) return 'ur';
  const markers = ['kahan','kya','kaise','kesy','kese','kisi','kitne','kitna','kitni','aayega','aayegi','aaya','aayi','mujhe','mera','meri','mere','karo','karein','chahiye','pehno','pair','baat','wapis','wapas','shukriya','salam','kab','kaisi','hain','karni','karna','mile','batao','bata','hai','din','mein','kya'];
  return markers.some(m => new RegExp('\\b' + escRe(m) + '\\b').test(norm)) ? 'ur' : 'en';
}
function linksFor(html) {
  return html.replace(/\[\[FAQ\]\]/g, KB.links.faq).replace(/\[\[POLICY\]\]/g, KB.links.policy).replace(/\[\[CLEARANCE\]\]/g, KB.links.clearance).replace(/\[\[HOME\]\]/g, KB.links.home);
}
function replyFor(intent, lang) {
  return linksFor(intent ? intent.reply[lang] : KB.fallback[lang]);
}
function quickIdsFor(intent) {
  return intent ? intent.quick : KB.fallbackQuick;
}

/* ---------- messages ---------- */
function addMsg(role, html) {
  const div = document.createElement('div');
  div.className = 'msg ' + role;
  div.innerHTML = html;
  $('#messages').appendChild(div);
  $('#messages').scrollTop = $('#messages').scrollHeight;
  return div;
}
function addTyping() {
  const div = document.createElement('div');
  div.className = 'msg bot typing';
  div.innerHTML = '<span></span><span></span><span></span>';
  $('#messages').appendChild(div);
  $('#messages').scrollTop = $('#messages').scrollHeight;
  return div;
}
function renderQuick(ids) {
  const lang = state.lang === 'auto' ? 'en' : state.lang;
  $('#quick').innerHTML = ids.map(id => {
    const it = KB.intents.find(x => x.id === id);
    return it ? `<button data-quick="${id}">${esc(it.title[lang])}</button>` : '';
  }).join('');
  $$('#quick button').forEach(b => b.onclick = () => {
    const it = KB.intents.find(x => x.id === b.dataset.quick);
    if (it) sendText(it.sample[state.lang]);
  });
}

/* ---------- send flow ---------- */
function sendText(raw) {
  const text = String(raw || '').trim();
  if (!text || state.busy) return;
  state.busy = true;
  $('#chatText').value = '';
  addMsg('me', esc(text));
  state.transcript.push({ role: 'customer', text });
  const typing = addTyping();
  setTimeout(() => {
    typing.remove();
    const det = detect(text);
    const intent = det ? det.intent : null;
    const replyLang = state.lang === 'auto' ? inputLang(text) : state.lang;
    const reply = replyFor(intent, replyLang);
    addMsg('bot', reply);
    state.transcript.push({ role: 'assistant', text: (intent ? intent.reply[replyLang] : KB.fallback[replyLang]).replace(/<[^>]+>/g, ' ') });
    renderQuick(quickIdsFor(intent));
    updateEngine(text, det);
    if (intent && intent.handoff) showHandoff();
    state.busy = false;
  }, 550 + Math.random() * 500);
}

/* ---------- engine panel ---------- */
function updateEngine(text, det) {
  $('#engineOut').hidden = false;
  $('#engInput').textContent = text.length > 80 ? text.slice(0, 80) + '…' : text;
  $('#engIntent').textContent = det ? det.intent.id + ' — ' + det.intent.title.en : 'fallback (no confident match)';
  $('#engScore').textContent = det ? det.score.toFixed(1) : '0.0';
  $('#engMatched').innerHTML = det && det.matched.length ? det.matched.slice(0, 8).map(k => `<span class="kw">${esc(k)}</span>`).join('') : '<span class="kw dim">—</span>';
}

/* ---------- handoff ---------- */
function handoffBrief() {
  const now = new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
  const lines = [
    'LAMA SUPPORT — HUMAN HANDOFF BRIEF',
    '=================================',
    'Generated: ' + now + ' (customer local time)',
    'Language: ' + (state.lang === 'ur' ? 'Roman Urdu' : 'English'),
    'Mode: concept demo — rule-based, no live order data',
    '',
    'TRANSCRIPT',
    '---------'
  ];
  for (const t of state.transcript) lines.push('[' + (t.role === 'customer' ? 'Customer' : 'Assistant') + '] ' + t.text);
  const last = state.transcript.filter(t => t.role === 'customer').pop();
  lines.push('', 'LAST UNRESOLVED: ' + (last ? last.text : '—'));
  lines.push('SUGGESTED CHANNELS:', '  - Official FAQ: ' + KB.links.faq, '  - Return/exchange policy: ' + KB.links.policy, '  - Instagram: ' + KB.links.instagram, '  - Facebook: ' + KB.links.facebook);
  lines.push('', 'NOTE: in production this brief routes to a support queue or a verified WhatsApp Business line.');
  return lines.join('\n');
}
function showHandoff() {
  $('#handoffCard').hidden = false;
  $('#handoffText').textContent = handoffBrief();
  $('#handoffTime').textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

/* ---------- copy ---------- */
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

/* ---------- knowledge base grid ---------- */
function buildKb() {
  $('#kbGrid').innerHTML = KB.intents.map(it => `
    <div class="kb-card">
      <div class="kb-title"><span>${esc(it.title.en)}</span><em>${esc(it.title.ur)}</em></div>
      <div class="kb-samples">
        <span class="lang-en">EN</span><p class="s-en">“${esc(it.sample.en)}”</p>
        <span class="lang-ur">UR</span><p class="s-ur">“${esc(it.sample.ur)}”</p>
      </div>
      <button class="kb-try" data-try="${it.id}">TRY IT ↗</button>
    </div>`).join('');
  $$('#kbGrid button').forEach(b => b.onclick = () => {
    const it = KB.intents.find(x => x.id === b.dataset.try);
    if (!it) return;
    document.querySelector('#desk').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => sendText(it.sample[state.lang]), 450);
  });
}

/* ---------- init ---------- */
function init() {
  $('#langEn').onclick = () => setLang('en');
  $('#langAuto').onclick = () => setLang('auto');
  $('#langUr').onclick = () => setLang('ur');
  $('#chatForm').onsubmit = e => { e.preventDefault(); sendText($('#chatText').value); };
  $('#copyHandoff').onclick = () => copyText(handoffBrief(), $('#copyHandoff'));
  $('#resetHandoff').onclick = () => { $('#handoffCard').hidden = true; };
  $('#resetBtn').onclick = () => {
    state.transcript = [];
    $('#messages').innerHTML = '';
    $('#handoffCard').hidden = true;
    $('#engineOut').hidden = true;
    greet();
  };
  $('#sampleBtn').onclick = () => {
    const it = KB.intents[Math.floor(Math.random() * KB.intents.length)];
    sendText(it.sample[state.lang]);
  };
  $('#engineToggle').onclick = () => {
    const body = $('#engineBody');
    body.hidden = !body.hidden;
    $('#engineToggle').textContent = body.hidden ? 'SHOW' : 'HIDE';
  };
  $('#teamOpen').onclick = () => $('#teamDialog').showModal();
  $('#teamClose').onclick = () => $('#teamDialog').close();
  buildKb();
  greet();
}
function setLang(lang) {
  state.lang = lang;
  $('#langEn').classList.toggle('active', lang === 'en');
  $('#langAuto').classList.toggle('active', lang === 'auto');
  $('#langUr').classList.toggle('active', lang === 'ur');
  $('#chatText').placeholder = lang === 'ur' ? 'Roman Urdu likhein…' : 'Type in English or Roman Urdu…';
  const lastQuick = $('#quick');
  if (lastQuick.children.length) renderQuick([...lastQuick.children].map(c => c.dataset.quick));
}
function greet() {
  addMsg('bot', replyFor(KB.intents.find(x => x.id === 'greeting'), 'en'));
  renderQuick(KB.intents.find(x => x.id === 'greeting').quick);
}
document.addEventListener('DOMContentLoaded', init);
