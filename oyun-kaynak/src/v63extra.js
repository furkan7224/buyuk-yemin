/* =====================================================================
   v63 · 1.1.12 — yeni ücretli içerik
   12) Komutan Paketi: Premium + Hikâye + Elit Tim + Özel Harekât + 300.000 ₺ (tek ödeme)
   19) Büyük oyun parası paketleri: 400.000 ₺ ve 1.000.000 ₺
   22) Özel Harekât Paketi: elle oynanan 10 yeni 3D görev (ödüllü)
   27) Elit Tim Paketi: 3D savaşta +2 asker, isabetli ve dayanıklı tim, sıhhiyeci
   ===================================================================== */
const B63 = 'com.gulergamestudios.buyukyemin.';
Object.assign(PID33, {elite: B63 + 'elit_tim', ozel: B63 + 'ozel_harekat', komutan: B63 + 'komutan', cashM: B63 + 'para_400', cashX: B63 + 'para_1m'});
Object.assign(PROD33, {
  elite: {ti: 'Elit Tim Paketi', price: '₺59,99', type: 'non'},
  ozel: {ti: 'Özel Harekât Paketi', price: '₺79,99', type: 'non'},
  komutan: {ti: 'Komutan Paketi', price: '₺449,99', type: 'non'},
  cashM: {ti: '400.000 ₺ oyun parası', price: '₺199,99', type: 'con', cash: 400000},
  cashX: {ti: '1.000.000 ₺ oyun parası', price: '₺399,99', type: 'con', cash: 1000000}});
const KOM63 = {cash: 300000};
const hasElite63 = () => !!(ENT32.elite || ENT32.komutan);
const hasOzel63 = () => !!(ENT32.ozel || ENT32.komutan);

/* ---------- satın alma ve geri yükleme ---------- */
function grant63(k, silent) {
  if (k === 'elite') { if (ENT32.elite) return; ENT32.elite = 1; entSave32(); an33('purchase', 'elit_tim'); if (!silent) pushModal({k: 'Elit Tim', ti: 'Elit timin hazır', body: `<p>3D savaşlarda yanında artık 2 asker daha var. Tim daha isabetli ve daha dayanıklı; sıhhiyeci Murat seni çatışma sırasında tedavi eder.</p>`}); return }
  if (k === 'ozel') { if (ENT32.ozel) return; ENT32.ozel = 1; entSave32(); an33('purchase', 'ozel_harekat'); if (!silent) pushModal({k: 'Özel Harekât', ti: '10 yeni görev açıldı', body: `<p>Özel Harekât görevleri karargâhta seni bekliyor. Her görev günde bir kez ödül verir.</p>`, ch: [{t: 'Görevlere git', fn: () => setTimeout(() => A.oz63(), 0)}, {t: 'Sonra'}]}); return }
  if (k === 'komutan') {
    const first = !ENT32.komutan; ENT32.komutan = 1; ENT32.premium = 1; ENT32.story = 1; entSave32(); try { monthly33() } catch (e) {}
    if (first && !ENT32.kmCash) { ENT32.kmCash = 1; entSave32(); cashAdd36(KOM63.cash, '') }
    an33('purchase', 'komutan');
    if (!silent) pushModal({k: 'Komutan Paketi', ti: 'Komutanım, her şey emrinde.', body: `<p>Premium, Hikâye Paketi, Elit Tim ve Özel Harekât açıldı. ${money(KOM63.cash)} oyun parası hesabına yattı.</p>`});
    render(); return }
  if (k === 'cashM' || k === 'cashX') { cashAdd36(PROD33[k].cash, silent ? '' : money(PROD33[k].cash) + ' oyun parası hesabına eklendi.'); try { save33() } catch (e) {} render(); return }
  return false;
}
{ const _g = grant33; grant33 = function (k, silent) { if (['elite', 'ozel', 'komutan', 'cashM', 'cashX'].includes(k)) return grant63(k, silent); return _g.apply(this, arguments) } }
{ const _ig = window.IAPGrant; window.IAPGrant = function (k) {
  if (k === 'elite') { if (!ENT32.elite) grant63('elite', true); return }
  if (k === 'ozel') { if (!ENT32.ozel) grant63('ozel', true); return }
  if (k === 'komutan') { if (!ENT32.komutan) grant63('komutan', true); return }
  return _ig(k) } }
{ const _sb = storeBuy; storeBuy = function (k) {
  if (k === 'elite' && hasElite63() || k === 'ozel' && hasOzel63() || k === 'komutan' && ENT32.komutan) return toast('Bu zaten sende.');
  return _sb.apply(this, arguments) } }

/* ---------- 27) ELİT TİM: 3D savaşa etkisi ---------- */
function eliteN63() { return hasElite63() ? 2 : 0 }
function eliteB63() { return hasElite63() ? {hit: 1.45, hp: 1.7, head: 2} : null }
{ const _u = fpsUpd58; fpsUpd58 = function (dt) { const r = _u.apply(this, arguments);
  try { const g = F58; if (g && g.mode3 && !g.air && hasElite63()) {
    if (!g.el63) { g.el63 = {med: 10}; g.toast = {s: 'Elit tim yanında: keskin nişancı Zeynep, sıhhiyeci Murat', t: 2.6} }
    g.el63.med -= dt;
    if (g.el63.med <= 0 && g.hp > 0 && g.hp < 70) { g.hp = Math.min(100, g.hp + 20); g.el63.med = 14; g.toast = {s: 'Sıhhiyeci Murat seni tedavi etti · +20', t: 2}; try { fpsHud58(1) } catch (e) {} }
  } } catch (e) {} return r } }

/* ---------- 22) ÖZEL HAREKÂT ---------- */
const OZ63 = [
  {id: 'gece', ti: 'Gece Baskını', d: 'Sınır köyüne sızan hücreyi gece görüşüyle temizle.', arena: 'koy', allies: 3, tier: 1, rw: 9000, q: [['rifle', 'kneel', 'rifle'], ['rifle', 'rpg', 'kneel', 'rifle']], sn: ['Köy girişi', 'Meydan']},
  {id: 'rehine', ti: 'Rehine Kurtarma', d: 'Yerleşkede tutulan iki mühendisi kurtar. Rehinelere zarar verme.', arena: 'yerleske', allies: 3, tier: 1, rw: 11000, q: [['rifle', 'kneel', 'rifle', 'rifle'], ['rifle', 'rpg', 'kneel', 'rifle']], sn: ['Dış avlu', 'Bina']},
  {id: 'konvoy', ti: 'Konvoy Pususu', d: 'Mühimmat taşıyan düşman konvoyunu dağ yolunda durdur.', arena: 'konvoy', allies: 4, tier: 2, rw: 13000, q: [['rifle', 'truck', 'kneel'], ['rifle', 'rpg', 'truck', 'truck']], sn: ['Viraj', 'Köprü başı']},
  {id: 'liman', ti: 'Liman Operasyonu', d: 'Kaçak silah yüklü gemiyi limandan çıkmadan ele geçir.', arena: 'liman', allies: 3, tier: 2, rw: 14000, q: [['rifle', 'kneel', 'rifle', 'truck'], ['rifle', 'rpg', 'kneel', 'rifle', 'truck']], sn: ['Konteyner sahası', 'Rıhtım']},
  {id: 'radar', ti: 'Radar İstasyonu', d: 'Hava savunmasını kör etmek için radar istasyonunu sustur.', arena: 'radar', allies: 3, tier: 2, rw: 15000, q: [['rifle', 'kneel', 'truck'], ['rifle', 'rpg', 'kneel', 'truck', 'rifle']], sn: ['Çit hattı', 'Kontrol kulesi']},
  {id: 'tunel', ti: 'Tünel Ağı', d: 'Sınırın altındaki tünel ağına gir, cephaneliği imha et.', arena: 'tunel', allies: 2, tier: 2, rw: 16000, q: [['rifle', 'kneel', 'rifle'], ['rifle', 'rifle', 'kneel', 'rpg', 'rifle']], sn: ['Tünel ağzı', 'Cephanelik']},
  {id: 'kontrol', ti: 'Kontrol Noktası', d: 'Ana yolu kesen düşman kontrol noktasını ele geçir.', arena: 'kontrol', allies: 4, tier: 2, rw: 17000, q: [['rifle', 'kneel', 'truck', 'rifle'], ['rifle', 'rpg', 'kneel', 'truck', 'truck']], sn: ['Bariyerler', 'Nöbet kulübesi']},
  {id: 'sehir', ti: 'Şehir Çatışması', d: 'Sokak sokak ilerle, mahalleyi düşmandan temizle.', arena: 'sehir', allies: 4, tier: 2, rw: 19000, q: [['rifle', 'kneel', 'rifle', 'rpg'], ['rifle', 'rpg', 'kneel', 'truck', 'rifle']], sn: ['Ana cadde', 'Çarşı']},
  {id: 'hvt', ti: 'Yüksek Değerli Hedef', d: 'Dağ köşkündeki komutanı yakala. Korumaları ağır silahlı.', arena: 'hvt', allies: 3, tier: 3, rw: 22000, q: [['rifle', 'kneel', 'rifle', 'rpg'], ['rifle', 'rpg', 'kneel', 'rifle', 'truck']], sn: ['Dış avlu', 'Köşk']},
  {id: 'tank', ti: 'Zırhlı Saldırı', d: 'Tank birliğinin hattı yarmasını engelle. Roketatarını hazır tut.', arena: 'cephe', allies: 4, tier: 3, rw: 25000, q: [['rifle', 'rpg', 'kneel', 'truck'], ['rifle', 'rpg', 'tank', 'kneel', 'tank']], sn: ['Ön hat', 'Zırhlı kol']}];
function ozDone63() { try { return JSON.parse(localStorage.getItem('by_oz63') || '{}') } catch (e) { return {} } }
function ozMark63(id) { const o = ozDone63(); o[id] = dkey47(); try { localStorage.setItem('by_oz63', JSON.stringify(o)) } catch (e) {} }
function ozCanRw63(id) { return ozDone63()[id] !== dkey47() }
function ozPlay63(id) {
  const m = OZ63.find(x => x.id === id); if (!m) return;
  if (!hasOzel63()) return storeBuy('ozel');
  if (!S) return toast('Önce bir kariyere başlamalısın.');
  if (typeof fight61Can === 'function' && !fight61Can()) return toast('3D savaş bu cihazda açılamadı.');
  an33('oz_play', id);
  fpsStart58({kind: 'kara', arena: m.arena, q: m.q, sn: m.sn, allies: m.allies, tier: m.tier, ti: m.ti, cb: r => {
    try {
      if (r && r.win) {
        if (ozCanRw63(id)) { ozMark63(id); S.money += m.rw; S.xp += 20 + m.tier * 10; S.trust = Math.min(100, (S.trust || 0) + 2); try { save() } catch (e) {} toast('Görev başarılı · ' + money(m.rw) + ' ödül, tecrübe ve güven kazandın.') }
        else toast('Görev başarılı. Bugünkü ödülünü bu görevden zaten aldın.');
      } else toast('Görev başarısız. Tim toparlanıyor; tekrar deneyebilirsin.');
    } catch (e) {} UI.scr = 'oz63'; render() }});
}
function vOz63() {
  const own = hasOzel63();
  const top = `<div class="top gut"><button class="mini" data-a="ozback63">‹ Geri</button><div class="who"><b>Özel Harekât</b><span>10 elle oynanan 3D görev</span></div></div>`;
  let b = '';
  if (!own) b += `<div class="card oz63-buy"><div class="tpk-shine"></div><b class="stencil">Özel Harekât Paketi</b><p>Gece baskınından tank savunmasına 10 yeni görev. Her görev günde bir kez oyun parası, tecrübe ve komutan güveni kazandırır.</p>
    <button class="btn block pr33-buy" data-a="buy" data-v="ozel"><span>Paketi aç</span><b>${esc(price33('ozel'))}</b></button><small class="pr33-n">Tek seferlik ödeme. Komutan Paketi'ne dahildir.</small></div>`;
  b += OZ63.map((m, i) => `<button class="card oz63-r${own ? '' : ' lk'}" data-a="oz63p" data-v="${m.id}"><span class="oz63-n">${i + 1}</span><span class="grow"><b>${esc(m.ti)}</b><small>${esc(m.d)}</small>
    <span class="oz63-m"><i>${m.allies ? 'Yanında ' + m.allies + ' asker' : 'Tek başınasın'}</i><i>${'★'.repeat(m.tier)}</i><i class="${ozCanRw63(m.id) ? 'rw' : 'dn'}">${ozCanRw63(m.id) ? '+' + money(m.rw) : 'Bugün tamamlandı'}</i></span></span><em>${own ? 'Oyna ›' : '🔒'}</em></button>`).join('');
  return top + `<div class="wrap gut oz63">${b}</div>`;
}
{ const _r = render; render = function () { if (UI.scr === 'oz63') { const app = $('#app'); try { applyTheme(curNat()) } catch (e) {} app.innerHTML = vOz63(); try { camoBg() } catch (e) {} return } return _r() } }
Object.assign(A33, {
  oz63() { an33('oz_open'); UI.scr = 'oz63'; render(); window.scrollTo(0, 0) },
  oz63p(v) { ozPlay63(v) },
  ozback63() { UI.scr = S ? 'game' : 'title'; render() }});
/* karargâhta Özel Harekât kartı */
function ozCard63() {
  if (!S) return '';
  const own = hasOzel63(), left = OZ63.filter(m => ozCanRw63(m.id)).length;
  return `<button class="card oz63-c" data-a="oz63"><span class="oz63-ci">🎯</span><span class="grow"><b>Özel Harekât</b><small>${own ? `Bugün ödüllü ${left} görev seni bekliyor.` : '10 elle oynanan 3D görev · günlük ödül'}</small></span><em>${own ? 'Görevler ›' : esc(price33('ozel')) + ' ›'}</em></button>`;
}
{ const _hq = vHQ; vHQ = function () { const h = _hq.apply(this, arguments); const c = ozCard63(); if (!c) return h;
  const i = h.indexOf('class="card ptop36'); if (i >= 0) { const e = h.indexOf('</button>', i); if (e > 0) return h.slice(0, e + 9) + c + h.slice(e + 9) }
  const d = h.indexOf('class="card d62'); if (d >= 0) { const s = h.lastIndexOf('<div', d); let dep = 0, re = /<\/?div\b/g; re.lastIndex = s; let m; while ((m = re.exec(h))) { dep += m[0] === '<div' ? 1 : -1; if (dep === 0) { const j = h.indexOf('>', m.index) + 1; return h.slice(0, j) + c + h.slice(j) } } }
  return c + h } }

/* ---------- MAĞAZA ---------- */
function komCard63() {
  if (isPrem33() || ENT32.komutan) return '';
  const items = [["Premium", price33('premium')], ["Hikâye Paketi'nin tamamı", 'dahil'], ['Elit Tim Paketi', price33('elite')], ['Özel Harekât Paketi', price33('ozel')], [money(KOM63.cash) + ' oyun parası', '']];
  return `<div class="card km63"><div class="tpk-shine"></div><span class="km63-b">EN KAPSAMLI</span><span class="pr33-k">${crown33(18)} Komutan Paketi</span><b class="stencil pr33-h">Her şey, tek seferde.</b>
   ${items.map(([a, b]) => `<div class="pr33-li"><i>✓</i><span class="grow">${esc(a)}</span>${b && b !== 'dahil' ? `<small class="km63-p">${esc(b)}</small>` : ''}</div>`).join('')}
   <p class="small muted km63-n">Ayrı ayrı alındığında Premium, Elit Tim ve Özel Harekât toplam ${esc(sumP63())} eder; oyun parası ayrıca hediyedir.</p>
   <button class="btn block pr33-buy" data-a="buy" data-v="komutan"><span>Komutan Paketi'ni al</span><b>${esc(price33('komutan'))}</b></button><small class="pr33-n">Tek seferlik ödeme. Abonelik değildir.</small></div>`;
}
function sumP63() { try { const n = ['premium', 'elite', 'ozel'].map(k => basePrice62 ? basePrice62(k) : PROD33[k].price); const v = n.map(x => parseFloat(String(x).replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.'))); if (v.some(isNaN)) return '₺439,97'; const t = v.reduce((a, b) => a + b, 0); return '₺' + t.toFixed(2).replace('.', ',') } catch (e) { return '₺439,97' } }
function eliteItem63() {
  if (hasElite63()) return '';
  return `<div class="card it33"><span class="it33-i">🪖</span><div class="it33-b"><b>Elit Tim Paketi</b><small>3D savaşta +2 asker, daha isabetli ve dayanıklı tim, seni tedavi eden sıhhiyeci. Tek seferlik.</small></div><button class="btn it33-btn" data-a="buy" data-v="elite">${esc(price33('elite'))}</button></div>`;
}
function ozItem63() {
  if (hasOzel63()) return '';
  return `<div class="card it33"><span class="it33-i">🎯</span><div class="it33-b"><b>Özel Harekât Paketi</b><small>Elle oynanan 10 yeni 3D görev, her biri günde bir kez ödüllü. Tek seferlik.</small></div><button class="btn it33-btn" data-a="buy" data-v="ozel">${esc(price33('ozel'))}</button></div>`;
}
{ const _vs = vStore33; vStore33 = function () { let h = _vs.apply(this, arguments);
  if ((UI.st33 || 'p') !== 'p') return h;
  /* Komutan Paketi: Premium kartının hemen ardına */
  const km = komCard63();
  if (km) { const i = h.indexOf('<div class="card prem33'); if (i >= 0) { let d = 0, j = i; const re = /<\/?div\b/g; re.lastIndex = i; let mm; while ((mm = re.exec(h))) { d += mm[0] === '<div' ? 1 : -1; if (d === 0) { j = h.indexOf('>', mm.index) + 1; break } } h = h.slice(0, j) + km + h.slice(j) } }
  /* Elit Tim ve Özel Harekât: Terfi Emri'nin önüne */
  const ex = eliteItem63() + ozItem63(); if (ex) { const t = h.indexOf('data-v="terfi"'); const s = t > 0 ? h.lastIndexOf('<div class="card it33"', t) : -1; if (s > 0) h = h.slice(0, s) + ex + h.slice(s) }
  /* büyük oyun parası paketleri */
  const big = `<button class="card gpk33" data-a="buy" data-v="cashM"><span class="gp33-t">+%100 daha fazla</span>${cash36(36)}<b class="num">400.000 ₺</b><small>oyun parası</small><span class="btn">${esc(price33('cashM'))}</span></button>
   <button class="card gpk33 big" data-a="buy" data-v="cashX"><span class="gp33-t">+%150 · en çok</span>${cash36(38)}<b class="num">1.000.000 ₺</b><small>oyun parası</small><span class="btn">${esc(price33('cashX'))}</span></button>`;
  const g = h.indexOf('<div class="gp33">'); if (g >= 0) { const e = h.indexOf('</div>', h.lastIndexOf('data-v="goldL"')); if (e > 0) h = h.slice(0, e) + big + h.slice(e) }
  return h } }

/* fırsat penceresine Komutan ve Özel Harekât teklifleri */
if (typeof offerList62 === 'function') { const _ol = offerList62; offerList62 = function (ctx) { const L = _ol.apply(this, arguments);
  try { const o = pget62(), now = Date.now(), seen = o.seen || {}, rest = o.rest || {}; const can = k => (!seen[k] || now - seen[k] > PROMO62.same) && (!rest[k] || now > rest[k]);
    if (!hasOzel63() && ctx === 'op' && can('ozel')) L.unshift('ozel');
    if (!isPrem33() && !ENT32.komutan && can('komutan') && ctx === 'day') L.push('komutan');
  } catch (e) {} return L } }
if (typeof showOffer62 === 'function') { const _so = showOffer62; showOffer62 = function (k, ctx) {
  const no = {t: 'Şimdi değil', fn: () => rest62(k)};
  if (k === 'ozel') return pushModal({k: 'Özel Harekât', ti: 'Daha fazla çatışma ister misin?', art: `<div class="po37-art" style="font-size:42px">🎯</div>`,
    body: `<p>Özel Harekât Paketi ile elle oynanan 10 yeni 3D görev açılır: gece baskını, rehine kurtarma, liman, tünel ağı ve tank savunması. Her görev günde bir kez ödül verir.</p><p class="small muted po37-p"><span>Tek seferlik ödeme</span> · <b>${esc(price33('ozel'))}</b></p>`,
    ch: [{t: `Paketi aç · ${price33('ozel')}`, fn: () => go62(k, 'ozel')}, {t: 'Görevlere göz at', fn: () => { an33('promo_ok', 'oz_look'); A.oz63() }}, no]});
  if (k === 'komutan') return pushModal({k: 'Komutan Paketi', ti: 'Her şey, tek seferde.', art: `<div class="po37-art">${crown33(44)}</div>`,
    body: `<p>Premium, Hikâye Paketi, Elit Tim, Özel Harekât ve ${money(KOM63.cash)} oyun parası tek pakette.</p><p class="small muted po37-p"><span>Tek seferlik ödeme</span> · <b>${esc(price33('komutan'))}</b></p>`,
    ch: [{t: `Komutan Paketi · ${price33('komutan')}`, fn: () => go62(k, 'komutan')}, {t: 'Mağazaya bak', fn: () => go62(k)}, no]});
  return _so.apply(this, arguments) } }

(function () { const st = document.createElement('style'); st.textContent = `
.km63{position:relative;overflow:hidden;margin-bottom:12px;padding:16px;border:1.5px solid #e2bf63;background:linear-gradient(160deg,rgba(60,48,20,.95),rgba(20,18,12,.95))}
.km63-b{position:absolute;top:12px;right:12px;font-size:10px;letter-spacing:.12em;font-weight:700;padding:3px 8px;border-radius:6px;background:#e2bf63;color:#2a1a05}
.km63 .pr33-li{display:flex;align-items:center;gap:8px}.km63-p{opacity:.6;text-decoration:line-through;font-size:12px}.km63-n{margin:8px 0 10px}
.oz63-c{display:flex;align-items:center;gap:12px;width:100%;margin-top:12px;padding:12px 14px;text-align:left;border:1px solid rgba(255,120,90,.5);background:linear-gradient(160deg,rgba(217,87,60,.22),rgba(14,15,11,.9) 60%);color:inherit;font:inherit}
.oz63-ci{font-size:26px}.oz63-c b{display:block;font-size:15px;color:#ffcfbf}.oz63-c small{display:block;font-size:12px;opacity:.85}.oz63-c em{font-style:normal;color:#ffb39e;white-space:nowrap;font-weight:700}
.card.oz63-c,.card.oz63-r{display:flex!important;flex-direction:row!important;align-items:center!important;text-align:left!important;justify-content:flex-start!important}
.card.oz63-c>.grow,.card.oz63-r>.grow{flex:1;min-width:0;display:block}
.oz63{padding-bottom:30px}.oz63-buy{position:relative;overflow:hidden;padding:16px;margin-bottom:12px;border:1.5px solid #e2bf63}.oz63-buy p{margin:6px 0 12px;opacity:.9}
.oz63-r{display:flex;align-items:center;gap:12px;width:100%;margin-bottom:8px;padding:12px;text-align:left;color:inherit;font:inherit}
.oz63-r.lk{opacity:.72}.oz63-n{width:30px;height:30px;flex:none;border-radius:50%;display:grid;place-items:center;background:rgba(226,191,99,.16);border:1px solid rgba(226,191,99,.45);font-weight:700;color:#f3d98a}
.oz63-r b{display:block;font-size:15px}.oz63-r small{display:block;font-size:12px;opacity:.8;margin:2px 0 5px}.oz63-r em{font-style:normal;color:#e2bf63;white-space:nowrap;font-weight:700}
.oz63-m{display:flex;flex-wrap:wrap;gap:5px}.oz63-m i{font-style:normal;font-size:11px;padding:2px 7px;border-radius:7px;background:rgba(243,234,210,.08);border:1px solid rgba(243,234,210,.15)}
.oz63-m i.rw{color:#9fe08a;border-color:rgba(120,200,110,.45)}.oz63-m i.dn{opacity:.6}`;
document.head.appendChild(st) })();
if (typeof i18Add === 'function') i18Add(`Elit Tim Paketi|Elite Squad Pack|精鋭部隊パック|Paquete Escuadrón de Élite|Pack Escouade d'élite|Elite-Trupp-Paket
Özel Harekât Paketi|Special Ops Pack|特殊作戦パック|Paquete de Operaciones Especiales|Pack Opérations spéciales|Spezialeinsatz-Paket
Komutan Paketi|Commander Pack|司令官パック|Paquete Comandante|Pack Commandant|Kommandanten-Paket
Özel Harekât|Special Ops|特殊作戦|Operaciones especiales|Opérations spéciales|Spezialeinsätze
10 elle oynanan 3D görev|10 hands-on 3D missions|自分で戦う3Dミッション10個|10 misiones 3D que juegas tú|10 missions 3D à jouer toi-même|10 3D-Missionen zum Selbstspielen
EN KAPSAMLI|MOST COMPLETE|最も充実|EL MÁS COMPLETO|LE PLUS COMPLET|AM UMFASSENDSTEN
Her şey, tek seferde.|Everything, in one go.|すべてを一度に。|Todo, de una vez.|Tout, en une fois.|Alles auf einmal.
Komutan Paketi'ni al|Get the Commander Pack|司令官パックを購入|Comprar el Paquete Comandante|Acheter le Pack Commandant|Kommandanten-Paket kaufen
Hikâye Paketi'nin tamamı|The whole Story Pack|ストーリーパック全体|Todo el Paquete de Historias|Tout le Pack Histoires|Das ganze Story-Paket
Paketi aç|Unlock the pack|パックを解放|Desbloquear el paquete|Débloquer le pack|Paket freischalten
Oyna ›|Play ›|プレイ ›|Jugar ›|Jouer ›|Spielen ›
Görevler ›|Missions ›|ミッション ›|Misiones ›|Missions ›|Missionen ›
Bugün tamamlandı|Done today|本日完了|Hecho hoy|Fait aujourd'hui|Heute erledigt
Gece Baskını|Night Raid|夜襲|Asalto nocturno|Raid nocturne|Nachtangriff
Rehine Kurtarma|Hostage Rescue|人質救出|Rescate de rehenes|Libération d'otages|Geiselbefreiung
Konvoy Pususu|Convoy Ambush|輸送隊待ち伏せ|Emboscada al convoy|Embuscade de convoi|Konvoi-Hinterhalt
Liman Operasyonu|Harbor Operation|港湾作戦|Operación en el puerto|Opération au port|Hafeneinsatz
Radar İstasyonu|Radar Station|レーダー基地|Estación de radar|Station radar|Radarstation
Tünel Ağı|Tunnel Network|トンネル網|Red de túneles|Réseau de tunnels|Tunnelnetz
Kontrol Noktası|Checkpoint|検問所|Puesto de control|Point de contrôle|Kontrollpunkt
Şehir Çatışması|Urban Firefight|市街戦|Combate urbano|Combat urbain|Häuserkampf
Yüksek Değerli Hedef|High-Value Target|重要目標|Objetivo de alto valor|Cible de grande valeur|Hochwertiges Ziel
Zırhlı Saldırı|Armored Assault|機甲突撃|Asalto blindado|Assaut blindé|Panzerangriff
Elit timin hazır|Your elite squad is ready|精鋭部隊の準備完了|Tu escuadrón de élite está listo|Ton escouade d'élite est prête|Dein Elite-Trupp ist bereit
10 yeni görev açıldı|10 new missions unlocked|新ミッション10個が解放|10 misiones nuevas desbloqueadas|10 nouvelles missions débloquées|10 neue Missionen freigeschaltet
Görevlere git|Go to missions|ミッションへ|Ir a las misiones|Aller aux missions|Zu den Missionen
Sonra|Later|後で|Luego|Plus tard|Später
Komutanım, her şey emrinde.|Commander, everything is at your command.|司令官、すべてはあなたの指揮下に。|Comandante, todo a sus órdenes.|Commandant, tout est à vos ordres.|Kommandant, alles steht zu Ihrer Verfügung.
Daha fazla çatışma ister misin?|Want more combat?|もっと戦いたい？|¿Quieres más combate?|Tu veux plus de combats ?|Mehr Kämpfe gefällig?
Görevlere göz at|Browse the missions|ミッションを見る|Ver las misiones|Voir les missions|Missionen ansehen
Elit tim yanında: keskin nişancı Zeynep, sıhhiyeci Murat|Elite squad with you: sniper Zeynep, medic Murat|精鋭部隊が同行：狙撃手ゼイネプ、衛生兵ムラト|Escuadrón de élite contigo: francotiradora Zeynep, médico Murat|Escouade d'élite avec toi : tireuse Zeynep, infirmier Murat|Elite-Trupp bei dir: Scharfschützin Zeynep, Sanitäter Murat
+%150 · en çok|+150% · most|+150% · 最多|+150% · el que más|+150 % · le plus|+150 % · am meisten
+%100 daha fazla|+100% more|+100%増量|+100% más|+100 % de plus|+100 % mehr`);
