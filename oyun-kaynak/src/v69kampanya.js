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
  pushModal({k: 'Yılbaşı Harekâtı', ti: 'Bütün paketler %50 indirimde!', body: `<p>Yılbaşına özel Premium, Komutan, Hikâye, Elit Tim, Özel Harekât, Acemi ve oyun parası paketleri <b>yarı fiyatına</b>.</p><p>Ayrıca yalnızca bu kampanyaya özel <b>Kış Harekâtı Paketi</b>: kampanya bitince bir daha satılmayacak.</p><p class="small muted">Bitmesine: ${cdd69(kmpLeft69())}</p>`,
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

/* ---------- 4) YILBAŞI ÖZEL PAKETİ (₺99,99, kampanya süresince) ----------
   200.000 ₺ oyun parası + 1 Terfi Emri hakkı + Kış Harekâtı kamuflajı (kalıcı):
   3D çatışmada kar kamuflajlı silah ve eldiven, portrede kış üniforması ve karlı altın çerçeve. */
PID33.ylbPak = B69 + 'yilbasi_paketi';
PROD33.ylbPak = {ti: 'Yılbaşı Özel Paketi', price: '₺99,99', type: 'non', cash: 200000};
function kisOwn69() { try { return !!ENT32.kis } catch (e) { return false } }
function kisOn69() { return kisOwn69() && !ENT32.kisOff }
window.kisOn69 = kisOn69;
function pakOk69() {
  if (kisOwn69() || !kmpOn69()) return false;
  if (plat69() !== 'web') { try { return !!(window.IAPBridge && window.IAPBridge.price(PID33.ylbPak)) } catch (e) { return false } }
  return true;
}
function terfiTok69() { try { return ENT32.terfiTok || 0 } catch (e) { return 0 } }
function pakGrant69(silent) {
  ENT32.kis = 1; ENT32.kisOff = 0;
  let msg = '';
  try {
    if (S && !terfiWhy33()) { terfiNow33(); msg = 'Terfi Emri kullanıldı, rütben yükseldi.' }
    else { ENT32.terfiTok = terfiTok69() + 1; msg = 'Terfi Emri hakkın saklandı; şartları sağlayınca Mağaza\'dan kullanabilirsin.' }
  } catch (e) { ENT32.terfiTok = terfiTok69() + 1 }
  entSave32();
  cashAdd36(PROD33.ylbPak.cash, '');
  an33('purchase', 'yilbasi_paketi');
  if (!silent) pushModal({k: 'Yılbaşı Özel Paketi', ti: 'Kış Harekâtı teçhizatın hazır!', art: `<div class="ylb69-art">${kisHero69()}</div>`,
    body: `<p>${money(PROD33.ylbPak.cash)} oyun parası hesabına yattı. ${msg}</p><p>Kış Harekâtı zırh setin profilinde, Kış Kurdu tüfeğin 3D çatışmalarda elinde. Mağaza'dan açıp kapatabilirsin.</p>`});
  try { save33() } catch (e) {} render();
}
{ const _g = grant33; grant33 = function (k, silent) { if (k === 'ylbPak') return pakGrant69(silent); return _g.apply(this, arguments) } }
{ const _ig = window.IAPGrant; window.IAPGrant = function (k) { if (k === 'ylbPak') { if (!kisOwn69()) pakGrant69(true); return } return _ig(k) } }
{ const _sb = storeBuy; storeBuy = function (k) { if (k === 'ylbPak' && kisOwn69()) return toast('Yılbaşı Özel Paketi zaten sende.'); return _sb.apply(this, arguments) } }
/* afişteki omuz yamasına oyuncunun ülke bayrağı işlenir (gerçek bayrak çizimi; ülke başına bir kez) */
const KISART69 = {}, KISBUSY69 = {};
function kisNat69() { try { return (typeof S !== 'undefined' && S && S.nation) || (UI.d && UI.d.nation) || 'TR' } catch (e) { return 'TR' } }
function kisArt69(nat) {
  if (KISART69[nat]) return KISART69[nat];
  if (KISBUSY69[nat]) return 'img/g/kis_afis.webp';
  KISBUSY69[nat] = 1;
  try {
    const base = new Image(), fl = new Image();
    let n = 0; const go = () => { if (++n < 2) return; try {
      const c = document.createElement('canvas'); c.width = base.naturalWidth; c.height = base.naturalHeight; const x = c.getContext('2d');
      x.drawImage(base, 0, 0);
      const k = c.width / 900;
      /* yama köşeleri (900x1200 afiş ölçeğinde): sol üst, sağ üst, sol alt */
      const P0 = [571 * k, 356 * k], P1 = [606 * k, 338 * k], P2 = [580 * k, 379 * k];
      const W = 60, H = 40;
      x.save(); x.setTransform((P1[0] - P0[0]) / W, (P1[1] - P0[1]) / W, (P2[0] - P0[0]) / H, (P2[1] - P0[1]) / H, P0[0], P0[1]);
      x.beginPath(); if (x.roundRect) x.roundRect(0, 0, W, H, 3); else x.rect(0, 0, W, H); x.clip();
      x.globalAlpha = .92; x.drawImage(fl, 0, 0, W, H);
      /* kumaş dokusu ve gölge */
      x.globalAlpha = 1; const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(255,255,255,.18)'); g.addColorStop(.5, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.restore(); x.save(); x.setTransform((P1[0] - P0[0]) / W, (P1[1] - P0[1]) / W, (P2[0] - P0[0]) / H, (P2[1] - P0[1]) / H, P0[0], P0[1]);
      x.lineWidth = 2.2; x.strokeStyle = 'rgba(40,44,50,.85)'; x.setLineDash([3, 2]); if (x.roundRect) { x.beginPath(); x.roundRect(1, 1, W - 2, H - 2, 3); x.stroke() } else x.strokeRect(1, 1, W - 2, H - 2);
      x.restore();
      KISART69[nat] = c.toDataURL('image/jpeg', .9);
      try { document.querySelectorAll('img.kh69-art').forEach(im => { im.src = KISART69[nat] }) } catch (e) {}
    } catch (e) {} };
    base.onload = go; fl.onload = go; base.onerror = fl.onerror = () => {};
    base.src = 'img/g/kis_afis.webp';
    fl.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="300" height="200" preserveAspectRatio="none">${flagInner(nat)}</svg>`);
  } catch (e) {}
  return 'img/g/kis_afis.webp';
}
function kisHero69() {
  return `<div class="kh69"><img class="kh69-art" src="${kisArt69(kisNat69())}" alt="" decoding="async"><div class="kh69-snow"></div><div class="kh69-fade"></div></div>`;
}
function kisPor69(lk) {
  lk = lk || (typeof S !== 'undefined' && S && S.look) || (typeof DEFLOOK !== 'undefined' ? DEFLOOK : {});
  const sk = Math.max(0, Math.min(4, +lk.skin || 0));
  return 'kis_' + (lk.g === 'k' ? 'f' : 'm') + (sk >= 3 ? 2 : 1);
}
function pakCard69() {
  if (!pakOk69()) return '';
  return `<div class="card ylb69"><div class="ylb69-rib">YILBAŞI ÖZEL</div>
   ${kisHero69()}
   <b class="stencil ylb69-h">Kış Harekâtı Paketi</b>
   <div class="ylb69-lim"><span class="ylb69-lb">SINIRLI SÜRE</span><span class="ylb69-cd">⏱ <i class="cd69">${cdd69(kmpLeft69())}</i></span></div>
   <p class="ylb69-warn">Bu paket yalnızca yılbaşı kampanyası boyunca satılıyor. Süre dolunca <b>bir daha satışa çıkmayacak</b>; Kış Harekâtı teçhizatı ve Kış Kurdu tüfeği bir daha elde edilemeyecek.</p>
   <div class="ylb69-gun"><img src="img/g/kis_silah.webp" alt="" decoding="async"><span><b>Kış Kurdu</b><small>Altın işlemeli özel tüfek</small></span></div>
   <div class="pr33-li"><i>✓</i>Kış Harekâtı zırh seti: kar kamuflajlı üniforma, altın işlemeli zırh yeleği, gece görüşlü kask, kış botları</div>
   <div class="pr33-li"><i>✓</i>Kış Kurdu özel tüfeği: 3D çatışmalarda elinde</div>
   <div class="pr33-li"><i>✓</i>Profil portren kış harekâtı teçhizatıyla</div>
   <div class="pr33-li"><i>✓</i>200.000 ₺ oyun parası</div>
   <div class="pr33-li"><i>✓</i>1 Terfi Emri</div>
   <button class="btn block pr33-buy" data-a="buy" data-v="ylbPak"><span>Paketi al</span><b>${esc(price33('ylbPak'))}</b></button>
   <small class="pr33-n">Satın aldığında zırh seti ve tüfek kalıcı olarak senin olur.</small></div>`;
}
function ownCards69() {
  let h = '';
  if (kisOwn69()) h += `<div class="card ylb69 own"><div class="d62-h"><span class="d62-b">KIŞ HAREKÂTI TEÇHİZATI</span><span class="d62-t">${kisOn69() ? 'Açık' : 'Kapalı'}</span></div><button class="btn block ghost" data-a="kis69tog">${kisOn69() ? 'Teçhizatı çıkar' : 'Teçhizatı kuşan'}</button></div>`;
  if (terfiTok69() > 0) h += `<div class="card ylb69 own"><div class="d62-h"><span class="d62-b">TERFİ EMRİ HAKKI</span><span class="d62-t">${terfiTok69()} adet</span></div><button class="btn block" data-a="terfi69">Terfi Emrini kullan</button></div>`;
  return h;
}
Object.assign(A33, {
  kis69tog() { ENT32.kisOff = kisOn69() ? 1 : 0; entSave32(); render() },
  terfi69() { if (terfiTok69() <= 0) return; const w = terfiWhy33(); if (w) return toast(w); ENT32.terfiTok = terfiTok69() - 1; entSave32(); terfiNow33(); try { save33() } catch (e) {} render() }
});
/* mağazada: kampanya şeridinin altına paket, sahip olunanlar en üste */
{ const _vs = vStore33; vStore33 = function () { const h = _vs.apply(this, arguments); const b = ownCards69() + pakCard69(); if (!b) return h;
  const i = h.indexOf('<div class="card i69'); const j = i > 0 ? i : h.indexOf('<div class="card prem33'); return j > 0 ? h.slice(0, j) + b + h.slice(j) : h + b } }
/* fırsat döngüsü: kampanyada paket önce */
if (typeof offerList62 === 'function') { const _ol = offerList62; offerList62 = function (ctx) { const L = _ol.apply(this, arguments) || []; if (pakOk69() && !L.includes('ylbPak')) L.unshift('ylbPak'); return L } }
if (typeof showOffer62 === 'function') { const _so = showOffer62; showOffer62 = function (k, ctx) {
  if (k === 'ylbPak') return pushModal({k: 'Yılbaşı Özel', ti: 'Kış Harekâtı Paketi', art: `<div class="ylb69-art">${kisHero69()}</div>`,
    body: `<p>Kış Harekâtı zırh seti, altın işlemeli <b>Kış Kurdu</b> özel tüfeği, <b>200.000 ₺</b> oyun parası ve <b>1 Terfi Emri</b>.</p><p><b>Sınırlı süre:</b> Kampanya bitince bu paket bir daha satılmayacak. Bitmesine <b>${cdd69(kmpLeft69())}</b> kaldı.</p>`,
    ch: [{t: 'Al · ' + price33('ylbPak'), fn: () => go62('ylbPak', 'ylbPak')}, {t: 'Şimdi değil', fn: () => rest62('ylbPak')}]});
  return _so.apply(this, arguments) } }
/* portre: kış üniforması ve karlı altın çerçeve */
if (typeof portrait65 === 'function') { const _pt = portrait65; portrait65 = function (sz, lk, nat, big) { const h = _pt.apply(this, arguments); if (!kisOn69()) return h; return h.replace('<span class="pt65', '<span class="pt65 kis69').replace(/img\/k\/[a-z0-9_]+\.webp/, 'img/k/' + kisPor69(lk) + '.webp') } }

/* ---- görünüm ---- */
(function () {
  const st = document.createElement('style');
  st.textContent = `
.k69{position:relative;overflow:hidden;border:1px solid rgba(255,216,107,.65)!important;background:radial-gradient(120% 90% at 15% 0%,rgba(190,30,45,.55),transparent 60%),radial-gradient(90% 70% at 100% 100%,rgba(20,60,110,.55),transparent 65%),linear-gradient(160deg,#2a0d10,#120c08 60%,#0b1420)!important;box-shadow:0 0 0 1px rgba(0,0,0,.4),0 10px 30px rgba(190,30,45,.25)}
.k69 .d62-b{background:linear-gradient(90deg,#c8102e,#e0303f);box-shadow:0 0 12px rgba(224,48,63,.6)}
.k69::before,.ylb69:not(.own)::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.55;background-image:radial-gradient(2px 2px at 20px 30px,#fff,transparent),radial-gradient(1.5px 1.5px at 80px 120px,#fff,transparent),radial-gradient(2px 2px at 160px 60px,#fff,transparent),radial-gradient(1px 1px at 230px 150px,#fff,transparent),radial-gradient(1.5px 1.5px at 300px 40px,#fff,transparent);background-size:340px 200px;animation:snow69 14s linear infinite}
@keyframes snow69{from{background-position:0 -200px}to{background-position:40px 200px}}
.lowfx .k69::before,.lowfx .ylb69::before{animation:none}
.ylb69{position:relative;overflow:hidden;border:1px solid rgba(255,216,107,.7)!important;background:linear-gradient(165deg,#1d2a3a,#101820 55%,#2a0d10)!important;padding-top:14px}
.ylb69.own{background:linear-gradient(165deg,#18222e,#0f141a)!important;border-color:rgba(190,215,240,.35)!important}
.ylb69-rib{position:absolute;top:14px;right:-36px;transform:rotate(35deg);background:linear-gradient(90deg,#c8102e,#e0303f);color:#fff;font-size:11px;font-weight:800;letter-spacing:.12em;padding:5px 40px;box-shadow:0 2px 10px rgba(0,0,0,.4);z-index:2}
.ylb69-h{display:block;font-size:26px;color:#eef5ff;margin:10px 0 6px;text-shadow:0 2px 0 rgba(0,0,0,.4)}
.kh69{position:relative;height:300px;border-radius:14px;overflow:hidden;background:#0d1520;margin:-2px -2px 0}
.kh69-art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 28%}
.kh69-fade{position:absolute;inset:auto 0 0 0;height:40%;background:linear-gradient(transparent,rgba(16,24,32,.95))}
.kh69-snow{position:absolute;inset:0;opacity:.7;background-image:radial-gradient(2px 2px at 15px 20px,#fff,transparent),radial-gradient(1.5px 1.5px at 70px 90px,#fff,transparent),radial-gradient(2px 2px at 140px 40px,#fff,transparent),radial-gradient(1px 1px at 210px 120px,#fff,transparent);background-size:260px 150px;animation:snow69 10s linear infinite}
.lowfx .kh69-snow{animation:none}
.ylb69-art .kh69{height:260px;margin:0 0 6px}
.ylb69-gun{display:flex;align-items:center;gap:12px;margin:2px 0 10px;padding:8px 10px;border-radius:12px;background:linear-gradient(90deg,rgba(226,191,99,.16),rgba(0,0,0,.25));border:1px solid rgba(226,191,99,.35)}
.ylb69-gun img{width:52%;height:auto;filter:drop-shadow(0 4px 8px rgba(0,0,0,.6))}
.ylb69-gun span{display:flex;flex-direction:column}.ylb69-gun b{color:#ffd86b;font-size:17px;letter-spacing:.04em}.ylb69-gun small{font-size:12px;opacity:.8}
.ylb69-lim{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 6px}
.ylb69-lb{font-size:11px;font-weight:800;letter-spacing:.14em;padding:4px 9px;border-radius:6px;background:linear-gradient(90deg,#c8102e,#e0303f);color:#fff;box-shadow:0 0 12px rgba(224,48,63,.55);animation:pulse69 1.6s ease-in-out infinite}
@keyframes pulse69{50%{box-shadow:0 0 22px rgba(224,48,63,.9)}}.lowfx .ylb69-lb{animation:none}
.ylb69-cd{font-size:15px;color:#ffd86b;font-weight:700;font-variant-numeric:tabular-nums}.ylb69-cd i{font-style:normal}
.ylb69-warn{margin:0 0 10px;font-size:13px;line-height:1.45;color:#f3e3c3;padding:8px 10px;border-radius:10px;background:rgba(200,16,46,.14);border:1px solid rgba(224,48,63,.4)}
.pt65.kis69{box-shadow:0 0 0 2px #eaf3ff,0 0 0 4px #e2bf63,0 0 18px rgba(226,191,99,.55)!important}
.pt65{position:relative}`;
  document.head.appendChild(st);
})();
if (typeof i18Add === 'function') i18Add(`YILBAŞI ÖZEL|NEW YEAR SPECIAL|新年限定|ESPECIAL AÑO NUEVO|SPÉCIAL NOUVEL AN|NEUJAHRS-SPEZIAL
Kış Harekâtı Paketi|Winter Ops Pack|冬季作戦パック|Pack Operación Invierno|Pack Opération Hiver|Winter-Einsatz-Paket
200.000 ₺ oyun parası|₺200,000 game cash|ゲーム内マネー200,000₺|200.000 ₺ de dinero del juego|200 000 ₺ d'argent du jeu|200.000 ₺ Spielgeld
1 Terfi Emri|1 Promotion Order|昇進命令1枚|1 Orden de Ascenso|1 Ordre de promotion|1 Beförderungsbefehl
Paketi al|Get the pack|パックを購入|Comprar el pack|Acheter le pack|Paket holen
Kamuflaj kalıcıdır. Yalnızca yılbaşı kampanyası süresince satılır.|The camo is permanent. Sold only during the New Year sale.|迷彩は永久。新年セール期間のみ販売。|El camuflaje es permanente. Solo durante la oferta de Año Nuevo.|Le camouflage est permanent. Vendu uniquement pendant la promo du Nouvel An.|Die Tarnung ist dauerhaft. Nur während der Neujahrsaktion erhältlich.
KIŞ HAREKÂTI KAMUFLAJI|WINTER OPS CAMO|冬季作戦迷彩|CAMUFLAJE DE INVIERNO|CAMOUFLAGE HIVER|WINTER-TARNUNG
Kamuflajı kapat|Turn camo off|迷彩をオフ|Desactivar camuflaje|Désactiver le camouflage|Tarnung aus
Kamuflajı aç|Turn camo on|迷彩をオン|Activar camuflaje|Activer le camouflage|Tarnung an
TERFİ EMRİ HAKKI|PROMOTION ORDER|昇進命令|ORDEN DE ASCENSO|ORDRE DE PROMOTION|BEFÖRDERUNGSBEFEHL
Terfi Emrini kullan|Use Promotion Order|昇進命令を使う|Usar Orden de Ascenso|Utiliser l'ordre de promotion|Beförderungsbefehl einsetzen
Kış Harekâtı kamuflajın hazır!|Your Winter Ops camo is ready!|冬季作戦迷彩の準備完了！|¡Tu camuflaje de invierno está listo!|Ton camouflage hiver est prêt !|Deine Winter-Tarnung ist bereit!`);
if (typeof i18Add === 'function') i18Add(`Kış Kurdu|Winter Wolf|ウィンターウルフ|Lobo de Invierno|Loup d'Hiver|Winterwolf
Altın işlemeli özel tüfek|Gold-engraved special rifle|金彫刻の特別ライフル|Rifle especial con grabado dorado|Fusil spécial gravé d'or|Goldgravur-Spezialgewehr
Kış Harekâtı zırh seti: kar kamuflajlı üniforma, altın işlemeli zırh yeleği, gece görüşlü kask, kış botları|Winter Ops armor set: snow camo uniform, gold-trimmed plate carrier, night-vision helmet, winter boots|冬季作戦アーマー：雪迷彩服、金縁プレートキャリア、暗視ヘルメット、冬用ブーツ|Set de armadura de invierno: uniforme de camuflaje nival, chaleco con detalles dorados, casco con visión nocturna, botas de invierno|Armure Opération Hiver : uniforme camo neige, gilet pare-balles doré, casque vision nocturne, bottes d'hiver|Winter-Rüstungsset: Schneetarn-Uniform, goldverzierte Plattenweste, Nachtsichthelm, Winterstiefel
Kış Kurdu özel tüfeği: 3D çatışmalarda elinde|Winter Wolf rifle: in your hands in 3D battles|ウィンターウルフ：3D戦闘で使用|Rifle Lobo de Invierno: en tus manos en combates 3D|Fusil Loup d'Hiver : en main dans les combats 3D|Winterwolf-Gewehr: in deinen Händen in 3D-Gefechten
Profil portren kış harekâtı teçhizatıyla|Your profile portrait in Winter Ops gear|プロフィール写真が冬季作戦装備に|Tu retrato con el equipo de invierno|Ton portrait en tenue Opération Hiver|Dein Profilbild in Winter-Ausrüstung
Zırh seti ve tüfek kalıcıdır. Yalnızca yılbaşı kampanyası süresince satılır.|Armor set and rifle are permanent. Sold only during the New Year sale.|アーマーとライフルは永久。新年セール期間のみ販売。|La armadura y el rifle son permanentes. Solo durante la oferta de Año Nuevo.|Armure et fusil permanents. Vendus uniquement pendant la promo du Nouvel An.|Rüstung und Gewehr sind dauerhaft. Nur während der Neujahrsaktion erhältlich.
KIŞ HAREKÂTI TEÇHİZATI|WINTER OPS GEAR|冬季作戦装備|EQUIPO DE INVIERNO|ÉQUIPEMENT HIVER|WINTER-AUSRÜSTUNG
Teçhizatı çıkar|Take off gear|装備を外す|Quitar equipo|Retirer l'équipement|Ausrüstung ablegen
Teçhizatı kuşan|Put on gear|装備する|Equipar|Équiper|Ausrüstung anlegen
Kış Harekâtı teçhizatın hazır!|Your Winter Ops gear is ready!|冬季作戦装備の準備完了！|¡Tu equipo de invierno está listo!|Ton équipement hiver est prêt !|Deine Winter-Ausrüstung ist bereit!`);
if (typeof i18Add === 'function') i18Add(`SINIRLI SÜRE|LIMITED TIME|期間限定|TIEMPO LIMITADO|DURÉE LIMITÉE|BEGRENZTE ZEIT
Satın aldığında zırh seti ve tüfek kalıcı olarak senin olur.|Once purchased, the armor set and rifle are yours forever.|購入するとアーマーとライフルは永久にあなたのもの。|Al comprarlo, la armadura y el rifle son tuyos para siempre.|Une fois acheté, l'armure et le fusil sont à toi pour toujours.|Nach dem Kauf gehören Rüstung und Gewehr dauerhaft dir.`);
