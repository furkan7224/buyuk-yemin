/* =====================================================================
   v69 · 1.1.18 — kısa süreli kampanyalar
   1) Yılbaşı Harekâtı: 29–31 Aralık (TR), 8 pakette %50.
      - Android: mağazada ayrı kampanya ürünleri (*_ylb). Yalnızca kampanya süresince gösterilir.
      - iOS: normal ürünlerin App Store fiyatı aynı günler için planlı olarak düşürülür;
        oyun yalnızca mağazadan gelen fiyatı gösterir, eski fiyatı üstü çizili ekler.
      - Uzaktan anahtar: furkan7224.github.io/kampanya.json → {"yilbasi":{"on":false}} ile kapanır,
        "start"/"end" (ISO) ile tarihler değiştirilebilir. Dosya yoksa yerleşik tarihler geçerli.
   2) İlk Adım Paketi (₺29,99): 150.000 ₺ oyun parası, oyuncu başına bir kez.
   3) Yeni asker indirimi: ilk 24 saat %50 (v62'deki ayarlar burada güncellenir).
   ===================================================================== */
const B69 = 'com.gulergamestudios.buyukyemin.';
const KMP69 = {
  start: Date.parse('2026-12-29T00:00:00+03:00'), end: Date.parse('2027-01-01T00:00:00+03:00'), on: true, pct: 50,
  keys: ['komutan', 'cashX', 'premium', 'cashM', 'story', 'acemi', 'ozel', 'elite'],
  sku: {komutan: 'komutan_ylb', cashX: 'para_1m_ylb', premium: 'premium_ylb', cashM: 'para_400_ylb', story: 'hikaye_ylb', acemi: 'acemi_ylb', ozel: 'ozel_harekat_ylb', elite: 'elit_tim_ylb'},
  orig: {komutan: '₺449,99', cashX: '₺399,99', premium: '₺299,99', cashM: '₺199,99', story: '₺99,99', acemi: '₺99,99', ozel: '₺79,99', elite: '₺59,99'},
  sale: {komutan: '₺224,99', cashX: '₺199,99', premium: '₺149,99', cashM: '₺99,99', story: '₺49,99', acemi: '₺49,99', ozel: '₺39,99', elite: '₺29,99'},
  name: {komutan: 'Komutan Paketi', cashX: '1.000.000 ₺ oyun parası', premium: 'Premium', cashM: '400.000 ₺ oyun parası', story: 'Hikâye Paketi', acemi: 'Acemi Paketi', ozel: 'Özel Harekât Paketi', elite: 'Elit Tim Paketi'}
};
/* uzaktan ayar (önbellekli) */
(function () {
  const ap = j => { try { const y = j && j.yilbasi; if (!y) return; if (y.on === false) KMP69.on = false; else if (y.on === true) KMP69.on = true;
    const s = Date.parse(y.start || ''), e = Date.parse(y.end || ''); if (s) KMP69.start = s; if (e) KMP69.end = e } catch (e) {} };
  try { ap(JSON.parse(localStorage.getItem('by_kmp') || 'null')) } catch (e) {}
  try { if (typeof fetch === 'function') fetch('https://furkan7224.github.io/kampanya.json?t=' + Math.floor(Date.now() / 6e5), {cache: 'no-store'})
    .then(r => r.ok ? r.json() : null).then(j => { if (!j) return; ap(j); try { localStorage.setItem('by_kmp', JSON.stringify(j)) } catch (e) {} try { render() } catch (e) {} }).catch(() => {}) } catch (e) {}
})();
function plat69() { try { return window.Capacitor && window.Capacitor.getPlatform ? window.Capacitor.getPlatform() : 'web' } catch (e) { return 'web' } }
function kmpOn69() { const n = Date.now(); return KMP69.on && n >= KMP69.start && n < KMP69.end }
function kmpLeft69() { return KMP69.end - Date.now() }
/* Android ve tarayıcı önizlemesinde kampanya ürünleri */
KMP69.keys.forEach(k => { PID33[k + 'Y'] = B69 + KMP69.sku[k]; PROD33[k + 'Y'] = Object.assign({}, PROD33[k] || {}, {price: KMP69.sale[k]}) });
function owned69(k) {
  try {
    if (k === 'premium') return isPrem33();
    if (k === 'story') return hasStory32() || isPrem33();
    if (k === 'acemi') return typeof acemiOwned47 === 'function' && acemiOwned47();
    if (k === 'elite') return hasElite63();
    if (k === 'ozel') return hasOzel63();
    if (k === 'komutan') return !!ENT32.komutan;
  } catch (e) {}
  return false;
}
/* bu paket kampanyada mı? Android: kampanya ürününün mağaza fiyatı gelmiş olmalı */
function sale69(k) {
  if (!kmpOn69() || !KMP69.sku[k] || owned69(k)) return false;
  const pl = plat69();
  if (pl === 'android') { try { return !!(window.IAPBridge && window.IAPBridge.price(PID33[k + 'Y'])) } catch (e) { return false } }
  if (pl === 'ios') { const c = price33(k); return !(/₺|TRY/.test(c) && c === KMP69.orig[k]) } /* fiyatı App Store düşürür; TL'de hâlâ eski fiyatsa gösterme */
  return true; /* tarayıcı önizlemesi */
}
function saleAny69() { return KMP69.keys.some(sale69) }
/* üstü çizili eski fiyat: Android'de normal ürünün mağaza fiyatı, iOS'ta TL ise sabit eski fiyat */
function orig69(k) {
  const pl = plat69();
  if (pl === 'android') { try { const p = window.IAPBridge && window.IAPBridge.price(PID33[k]); if (p) return p } catch (e) {} }
  const cur = price33(k);
  if (pl === 'ios') return /₺|TRY/.test(cur) && cur !== KMP69.orig[k] ? KMP69.orig[k] : '';
  return KMP69.orig[k];
}
{ const _p = price33; price33 = function (k) { if (KMP69.sku[k] && plat69() !== 'ios' && sale69(k)) return _p(k + 'Y'); return _p.apply(this, arguments) } }
{ const _sb = storeBuy; storeBuy = function (k) {
  if (KMP69.sku[k] && plat69() !== 'ios' && sale69(k)) { an33('kmp_buy_click', k); return _sb(k + 'Y') }
  return _sb.apply(this, arguments) } }
{ const _g = grant33; grant33 = function (k, silent) {
  if (typeof k === 'string' && k.length > 1 && k.slice(-1) === 'Y' && KMP69.sku[k.slice(0, -1)]) { an33('purchase', KMP69.sku[k.slice(0, -1)]); return grant33(k.slice(0, -1), silent) }
  return _g.apply(this, arguments) } }

/* ---- kampanya şeridi ---- */
function cdd69(ms) { ms = Math.max(0, ms); const d = Math.floor(ms / 864e5); return (d ? d + ' gün ' : '') + cd62(ms - d * 864e5) }
function kmpBar69(where) {
  if (!saleAny69()) return '';
  const rows = KMP69.keys.filter(sale69).map(k => { const o = orig69(k); return `<button class="d62-r" data-a="buy" data-v="${k}"><span class="d62-n">${esc(KMP69.name[k])}</span>${o ? `<s>${esc(o)}</s>` : ''}<b>${esc(price33(k))}</b><em>›</em></button>` });
  const shown = where === 'hq' ? rows.slice(0, 3) : rows;
  return `<div class="card d62 k69${where === 'store' ? ' d62s' : ''}"><div class="tpk-shine"></div>
   <div class="d62-h"><span class="d62-b">YILBAŞI HAREKÂTI</span><span class="d62-t">⏱ <i class="cd69">${cdd69(kmpLeft69())}</i></span></div>
   <div class="d62-m"><b class="stencil">%${KMP69.pct}</b><span><b>Bütün paketlerde yarı fiyat</b><small>Kampanya bitince fiyatlar normale döner.</small></span></div>
   ${shown.join('')}${where === 'hq' && rows.length > 3 ? `<button class="d62-r" data-a="store33" data-v="p"><span class="d62-n">Bütün kampanyalı paketler</span><em>›</em></button>` : ''}</div>`;
}
{ const _hq = vHQ; vHQ = function () { return kmpBar69('hq') + _hq.apply(this, arguments) } }
{ const _vs = vStore33; vStore33 = function () { const h = _vs.apply(this, arguments); const b = kmpBar69('store') + ilkCard69(); if (!b) return h;
  const i = h.indexOf('<div class="card'); return i > 0 ? h.slice(0, i) + b + h.slice(i) : b + h } }
setInterval(() => { const els = document.getElementsByClassName('cd69'); if (!els.length) return; const t = cdd69(kmpLeft69()); for (const e of els) e.textContent = t; if (kmpLeft69() <= 0) try { render() } catch (e) {} }, 1000);
/* kampanya duyurusu: kampanya süresince bir kez, oyun açıkken sakin bir anda */
setInterval(() => { try {
  if (!saleAny69() || typeof S === 'undefined' || !S || MO || (typeof Q !== 'undefined' && Q && Q.length)) return;
  if (UI.scr !== 'game') return; if (localStorage.getItem('by_kmp_seen') === String(KMP69.start)) return;
  localStorage.setItem('by_kmp_seen', String(KMP69.start)); an33('kmp_popup', 'show');
  pushModal({k: 'Yılbaşı Harekâtı', ti: 'Bütün paketler %50 indirimde!', body: `<p>Yılbaşına özel <b>3 gün</b> boyunca Premium, Komutan, Hikâye, Elit Tim, Özel Harekât, Acemi ve oyun parası paketleri <b>yarı fiyatına</b>.</p><p class="small muted">Bitmesine: ${cdd69(kmpLeft69())}</p>`,
    ch: [{t: 'Kampanyaya git', fn: () => { an33('kmp_popup', 'go'); A.store33('p') }}, {t: 'Daha sonra', fn: () => {}}]});
} catch (e) {} }, 4000);

/* ---------- 2) İLK ADIM PAKETİ ---------- */
PID33.ilk = B69 + 'ilk_adim';
PROD33.ilk = {ti: 'İlk Adım Paketi', price: '₺29,99', type: 'con', cash: 150000};
function ilkOwned69() { try { return localStorage.getItem('by_ilk69') === '1' } catch (e) { return false } }
function ilkOk69() {
  if (ilkOwned69()) return false;
  if (plat69() !== 'web') { try { return !!(window.IAPBridge && window.IAPBridge.price(PID33.ilk)) } catch (e) { return false } }
  return true;
}
function ilkCard69() {
  if (!ilkOk69()) return '';
  return `<div class="card i69"><div class="tpk-shine"></div><div class="d62-h"><span class="d62-b">TEK SEFERLİK</span><span class="d62-t">%70 avantaj</span></div>
   <div class="d62-m"><b class="stencil">${typeof cash36 === 'function' ? cash36(30) : '₺'}</b><span><b>İlk Adım Paketi</b><small>150.000 ₺ oyun parası · yalnızca bir kez alınabilir</small></span></div>
   <button class="btn block" data-a="buy" data-v="ilk"><span>İlk Adım Paketi'ni al</span> <b>${esc(price33('ilk'))}</b></button></div>`;
}
{ const _g = grant33; grant33 = function (k, silent) {
  if (k === 'ilk') { try { localStorage.setItem('by_ilk69', '1') } catch (e) {} an33('purchase', 'ilk_adim');
    cashAdd36(PROD33.ilk.cash, silent ? '' : money(PROD33.ilk.cash) + ' oyun parası hesabına eklendi. İyi başlangıçlar asker!'); try { save33() } catch (e) {} render(); return }
  return _g.apply(this, arguments) } }
{ const _sb = storeBuy; storeBuy = function (k) { if (k === 'ilk' && ilkOwned69()) return toast('İlk Adım Paketi\'ni zaten aldın.'); return _sb.apply(this, arguments) } }
/* fırsat penceresi döngüsüne ekle */
if (typeof offerList62 === 'function') { const _ol = offerList62; offerList62 = function (ctx) { const L = _ol.apply(this, arguments) || []; if (ilkOk69() && !L.includes('ilk')) L.push('ilk'); if (saleAny69() && !L.includes('kmp')) L.unshift('kmp'); return L } }
if (typeof showOffer62 === 'function') { const _so = showOffer62; showOffer62 = function (k, ctx) {
  if (k === 'ilk') return pushModal({k: 'İlk Adım Paketi', ti: '150.000 ₺ oyun parası, tek seferlik fiyatla', body: `<p>Kariyerine hızlı bir başlangıç: <b>150.000 ₺</b> oyun parası.</p><p class="small muted">Bu paket her oyuncuya yalnızca bir kez sunulur.</p>`,
    ch: [{t: 'Al · ' + price33('ilk'), fn: () => go62('ilk', 'ilk')}, {t: 'Şimdi değil', fn: () => rest62('ilk')}]});
  if (k === 'kmp') return pushModal({k: 'Yılbaşı Harekâtı', ti: 'Bütün paketler %50 indirimde', body: kmpBar69('offer'), ch: [{t: 'Kapat', fn: () => rest62('kmp')}]});
  return _so.apply(this, arguments) } }

/* ---------- 3) YENİ ASKER İNDİRİMİ: ilk 24 saat %50 ---------- */
DISC62.h = 24; DISC62.pct = 50;
PROD33.premiumI.price = '₺149,99'; PROD33.storyI.price = '₺49,99';
if (typeof i18Add === 'function') i18Add(`YILBAŞI HAREKÂTI|NEW YEAR OPERATION|新年作戦|OPERACIÓN AÑO NUEVO|OPÉRATION NOUVEL AN|NEUJAHRS-OPERATION
Bütün paketlerde yarı fiyat|Half price on every pack|全パック半額|Mitad de precio en todos los packs|Tous les packs à moitié prix|Alle Pakete zum halben Preis
Kampanya bitince fiyatlar normale döner.|Prices return to normal when the sale ends.|セール終了後は通常価格に戻ります。|Los precios vuelven a la normalidad al terminar.|Les prix reviennent à la normale à la fin.|Nach der Aktion gelten wieder normale Preise.
Bütün kampanyalı paketler|All discounted packs|すべてのセール対象パック|Todos los packs en oferta|Tous les packs en promo|Alle reduzierten Pakete
Bütün paketler %50 indirimde!|Every pack is 50% off!|全パック50%オフ！|¡Todos los packs con 50% de descuento!|Tous les packs à -50 % !|Alle Pakete 50 % günstiger!
Bütün paketler %50 indirimde|Every pack is 50% off|全パック50%オフ|Todos los packs con 50% de descuento|Tous les packs à -50 %|Alle Pakete 50 % günstiger
Kampanyaya git|Go to the sale|セールへ|Ir a la oferta|Voir la promo|Zur Aktion
Daha sonra|Later|あとで|Más tarde|Plus tard|Später
TEK SEFERLİK|ONE-TIME OFFER|一度限り|OFERTA ÚNICA|OFFRE UNIQUE|EINMALIG
%70 avantaj|70% value|70%お得|70% de ventaja|70 % d'avantage|70 % Vorteil
İlk Adım Paketi|First Step Pack|ファーストステップパック|Pack Primer Paso|Pack Premier Pas|Erster-Schritt-Paket
150.000 ₺ oyun parası · yalnızca bir kez alınabilir|₺150,000 game cash · can be bought only once|ゲーム内マネー150,000₺・購入は一度だけ|150.000 ₺ de dinero del juego · solo una vez|150 000 ₺ d'argent du jeu · une seule fois|150.000 ₺ Spielgeld · nur einmal erhältlich
150.000 ₺ oyun parası, tek seferlik fiyatla|₺150,000 game cash at a one-time price|ゲーム内マネー150,000₺を一度限りの価格で|150.000 ₺ a un precio único|150 000 ₺ à prix unique|150.000 ₺ Spielgeld zum Einmalpreis
Şimdi değil|Not now|今はやめる|Ahora no|Pas maintenant|Nicht jetzt
Kapat|Close|閉じる|Cerrar|Fermer|Schließen`);
