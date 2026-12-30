/* =====================================================================
   v69 · 1.1.18 — yılbaşı kampanyası
   1) Yılbaşı indirimi: Premium ve Hikâye Paketi %20 indirim, HERKESE, 1 Ocak'a kadar (sayaçlı).
      Mevcut indirimli ürünler kullanılır (premium_ind, hikaye_ind); mağaza fiyatı değişmez.
      Kampanya bitince eski kural sürer: yeni oyunculara ilk 48 saat %20.
   2) Kış Harekâtı Paketi (₺99,99): yalnızca kampanya süresince (aşağıda).
   Uzaktan anahtar: furkan7224.github.io/kampanya.json → {"yilbasi":{"on":false}} ile kapanır,
   "start"/"end" (ISO) ile tarihler değiştirilebilir. Dosya yoksa yerleşik tarihler geçerli.
   ===================================================================== */
const B69 = 'com.gulergamestudios.buyukyemin.';
const KMP69 = {start: Date.parse('2026-12-18T00:00:00+03:00'), end: Date.parse('2027-01-07T00:00:00+03:00'), on: true, pct: 20};
/* 1.1.28: Kış Harekâtı Paketi indirimden ayrı, kış boyunca satışta (uzaktan: {"kis":{"end":ISO}}) */
const KIS69 = {end: Date.parse('2027-03-01T00:00:00+03:00')};
/* uzaktan ayar (önbellekli) */
(function () {
  const ap = j => { try { const k = j && j.kis; if (k) { const ke = Date.parse(k.end || ''); if (ke) KIS69.end = ke } const y = j && j.yilbasi; if (!y) return; if (y.on === false) KMP69.on = false; else if (y.on === true) KMP69.on = true;
    const s = Date.parse(y.start || ''), e = Date.parse(y.end || ''); if (s) KMP69.start = s; if (e) KMP69.end = e } catch (e) {} };
  try { ap(JSON.parse(localStorage.getItem('by_kmp') || 'null')) } catch (e) {}
  try { if (typeof fetch === 'function') fetch('https://furkan7224.github.io/kampanya.json?t=' + Math.floor(Date.now() / 6e5), {cache: 'no-store'})
    .then(r => r.ok ? r.json() : null).then(j => { if (!j) return; ap(j); try { localStorage.setItem('by_kmp', JSON.stringify(j)) } catch (e) {} try { render() } catch (e) {} }).catch(() => {}) } catch (e) {}
})();
function plat69() { try { return window.Capacitor && window.Capacitor.getPlatform ? window.Capacitor.getPlatform() : 'web' } catch (e) { return 'web' } }
function kmpOn69() { const n = Date.now(); return KMP69.on && n >= KMP69.start && n < KMP69.end }
function kmpLeft69() { return KMP69.end - Date.now() }
function kisSaleOn69() { const n = Date.now(); return KMP69.on && n >= KMP69.start && n < Math.max(KIS69.end, KMP69.end) }
function kisLeft69() { return Math.max(KIS69.end, KMP69.end) - Date.now() }
setInterval(() => { const els = document.getElementsByClassName('cdk69'); if (!els.length) return; const t = cdd69(kisLeft69()); for (const e of els) e.textContent = t }, 1000);
function cdd69(ms) { ms = Math.max(0, ms); const d = Math.floor(ms / 864e5); return (d ? d + ' gün ' : '') + cd62(ms - d * 864e5) }

/* ---------- 0) YENİ ASKER İNDİRİMİ: ilk 48 saat %30 (premium_yeni, hikaye_yeni) ---------- */
PID33.premiumN = B69 + 'premium_yeni';
PID33.storyN = B69 + 'hikaye_yeni';
PROD33.premiumN = {ti: 'Premium', price: '₺209,99', type: 'non'};
PROD33.storyN = {ti: 'Hikâye Paketi', price: '₺139,99', type: 'non'};
function newLeft69() { return first47() + 48 * 36e5 - Date.now() }
/* %30 ürünleri: ilk 48 saat + (uygulamada) mağaza fiyatı gelmiş olmalı; yoksa eski %20 ürünleri kullanılır */
function new30_69() {
  if (newLeft69() <= 0) return false;
  if (native62()) { try { return !!(window.IAPBridge && window.IAPBridge.price(PID33.premiumN) && window.IAPBridge.price(PID33.storyN)) } catch (e) { return false } }
  return true;
}
const MAP20_69 = {premium: 'premiumI', story: 'storyI'}, MAP30_69 = {premium: 'premiumN', story: 'storyN'};
try { Object.defineProperty(DISC62, 'map', {get: () => new30_69() ? MAP30_69 : MAP20_69, configurable: true}) } catch (e) {}
try { Object.defineProperty(DISC62, 'pct', {get: () => new30_69() ? 30 : 20, configurable: true}) } catch (e) {}
{ const _sb = storeBuy; storeBuy = function (k) {
  if (k === 'premiumN' && isPrem33() || k === 'storyN' && (hasStory32() || isPrem33())) return toast('Bu zaten sende.');
  return _sb.apply(this, arguments) } }
{ const _g = grant33; grant33 = function (k, silent) {
  if (k === 'premiumN') { an33('purchase', 'premium_yeni'); return _g('premium', silent) }
  if (k === 'storyN') { an33('purchase', 'hikaye_yeni'); return _g('story', silent) }
  return _g.apply(this, arguments) } }
function rows69() {
  const r = [];
  if (disc62('premium')) r.push(`<button class="d62-r" data-a="buy" data-v="premium"><span class="d62-n">Premium</span><s>${esc(basePrice62('premium'))}</s><b>${esc(price33('premium'))}</b><em>›</em></button>`);
  if (disc62('story')) r.push(`<button class="d62-r" data-a="buy" data-v="story"><span class="d62-n">Hikâye Paketi</span><s>${esc(basePrice62('story'))}</s><b>${esc(price33('story'))}</b><em>›</em></button>`);
  return r.join('');
}
function bar30_69(where) {
  return `<div class="card d62${where === 'store' ? ' d62s' : ''}"><div class="tpk-shine"></div>
   <div class="d62-h"><span class="d62-b">YENİ ASKER İNDİRİMİ</span><span class="d62-t">⏱ <i class="cd30">${cd62(newLeft69())}</i></span></div>
   <div class="d62-m"><b class="stencil">%30</b><span><b>İlk 48 saate özel</b><small>Süre bitince fiyatlar normale döner.</small></span></div>
   ${rows69()}</div>`;
}
setInterval(() => { const els = document.getElementsByClassName('cd30'); if (!els.length) return; const t = cd62(newLeft69()); for (const e of els) e.textContent = t; if (newLeft69() <= 0) try { render() } catch (e) {} }, 1000);

/* ---------- 1) YILBAŞI İNDİRİMİ: %20 herkese ---------- */
/* indirim süresi: kampanyada 1 Ocak'a kadar, sonra yeni asker kuralı (ilk 48 saat) */
{ const _dl = discLeft62; discLeft62 = function () { const d = _dl(); return kmpOn69() ? Math.max(kmpLeft69(), d) : d } }
/* kampanya şeridi (karargâh ve mağaza): yeni asker şeridinin yerine */
{ const _db = discBar62; discBar62 = function (where) {
  if (!discAny62()) return '';
  if (new30_69()) return bar30_69(where);
  if (!kmpOn69()) return _db.apply(this, arguments);
  const rows = [];
  if (disc62('premium')) rows.push(`<button class="d62-r" data-a="buy" data-v="premium"><span class="d62-n">Premium</span><s>${esc(basePrice62('premium'))}</s><b>${esc(price33('premium'))}</b><em>›</em></button>`);
  if (disc62('story')) rows.push(`<button class="d62-r" data-a="buy" data-v="story"><span class="d62-n">Hikâye Paketi</span><s>${esc(basePrice62('story'))}</s><b>${esc(price33('story'))}</b><em>›</em></button>`);
  return `<div class="card d62 k69${where === 'store' ? ' d62s' : ''}"><div class="tpk-shine"></div>
   <div class="d62-h"><span class="d62-b">YILBAŞI İNDİRİMİ</span><span class="d62-t">⏱ <i class="cd69">${cdd69(kmpLeft69())}</i></span></div>
   <div class="d62-m"><b class="stencil">%20</b><span><b>Sınırlı süre herkese</b><small>Premium ve Hikâye Paketi'nde. Süre bitince fiyatlar normale döner.</small></span></div>
   ${rows.join('')}</div>`;
} }
setInterval(() => { const els = document.getElementsByClassName('cd69'); if (!els.length) return; const t = cdd69(kmpLeft69()); for (const e of els) e.textContent = t; if (kmpLeft69() <= 0) try { render() } catch (e) {} }, 1000);
/* fırsat penceresindeki indirim teklifi: kampanya metni */
if (typeof showOffer62 === 'function') { const _so = showOffer62; showOffer62 = function (k, ctx) {
  if (k === 'disc' && new30_69()) {
    const ch = [];
    if (disc62('premium')) ch.push({t: `Premium · ${price33('premium')}`, fn: () => go62(k, 'premium')});
    if (disc62('story')) ch.push({t: `Hikâye Paketi · ${price33('story')}`, fn: () => go62(k, 'story')});
    ch.push({t: 'Şimdi değil', fn: () => rest62(k)});
    return pushModal({k: 'Yeni asker indirimi', ti: 'İlk 48 saate özel %30 indirim', art: `<div class="d62-art"><b class="stencil">%30</b><span>⏱ <i class="cd30">${cd62(newLeft69())}</i></span></div>`,
      body: `<p>Kariyerinin başındasın. Premium ve Hikâye Paketi bu süre boyunca %30 indirimli; süre bitince fiyatlar normale döner.</p>
      ${disc62('premium') ? `<div class="d62-li"><span>Premium</span><s>${esc(basePrice62('premium'))}</s><b>${esc(price33('premium'))}</b></div>` : ''}
      ${disc62('story') ? `<div class="d62-li"><span>Hikâye Paketi</span><s>${esc(basePrice62('story'))}</s><b>${esc(price33('story'))}</b></div>` : ''}`, ch});
  }
  if (k === 'disc' && kmpOn69()) {
    const ch = [];
    if (disc62('premium')) ch.push({t: `Premium · ${price33('premium')}`, fn: () => go62(k, 'premium')});
    if (disc62('story')) ch.push({t: `Hikâye Paketi · ${price33('story')}`, fn: () => go62(k, 'story')});
    ch.push({t: 'Şimdi değil', fn: () => rest62(k)});
    return pushModal({k: 'Yılbaşı indirimi', ti: 'Sınırlı süre %20 indirim', art: `<div class="d62-art"><b class="stencil">%20</b><span>⏱ <i class="cd69">${cdd69(kmpLeft69())}</i></span></div>`,
      body: `<p>Yılbaşına özel: Premium ve Hikâye Paketi kampanya süresince herkese %20 indirimli. Süre bitince fiyatlar normale döner.</p>
      ${disc62('premium') ? `<div class="d62-li"><span>Premium</span><s>${esc(basePrice62('premium'))}</s><b>${esc(price33('premium'))}</b></div>` : ''}
      ${disc62('story') ? `<div class="d62-li"><span>Hikâye Paketi</span><s>${esc(basePrice62('story'))}</s><b>${esc(price33('story'))}</b></div>` : ''}`, ch});
  }
  return _so.apply(this, arguments) } }
/* kampanya duyurusu: kampanya süresince bir kez, oyun açıkken sakin bir anda */
setInterval(() => { try {
  if (!kmpOn69() || typeof S === 'undefined' || !S || MO || (typeof Q !== 'undefined' && Q && Q.length)) return;
  if (UI.scr !== 'game') return; if (localStorage.getItem('by_kmp_seen') === String(KMP69.start)) return;
  const d = discAny62(), p = typeof pakOk69 === 'function' && pakOk69(); if (!d && !p) return;
  localStorage.setItem('by_kmp_seen', String(KMP69.start)); an33('kmp_popup', 'show');
  pushModal({k: 'Yılbaşı kampanyası', ti: 'Yılbaşı kampanyası başladı!', art: p && typeof kisHero69 === 'function' ? `<div class="ylb69-art">${kisHero69()}</div>` : '', body: `${d ? (new30_69() ? `<p>Yeni askere özel: Premium ve Hikâye Paketi <b>ilk 48 saat %30 indirimli</b>.</p>` : `<p>Premium ve Hikâye Paketi <b>1 Ocak'a kadar %20 indirimli</b>.</p>`) : ''}${p ? `<p>Ayrıca yalnızca kampanya süresince satılan <b>Kış Harekâtı Paketi</b>: özel zırh seti, Kış Kurdu tüfeği, 200.000 ₺ ve Terfi Emri.</p>` : ''}<p class="small muted">Bitmesine: ${cdd69(kmpLeft69())}</p>`,
    ch: [{t: 'Mağazaya git', fn: () => { an33('kmp_popup', 'go'); A.store33('p') }}, {t: 'Daha sonra', fn: () => {}}]});
} catch (e) {} }, 4000);
if (typeof i18Add === 'function') i18Add(`YILBAŞI İNDİRİMİ|NEW YEAR SALE|新年セール|REBAJAS DE AÑO NUEVO|SOLDES DU NOUVEL AN|NEUJAHRS-RABATT
1 Ocak'a kadar herkese|For everyone until January 1|1月1日まで全員に|Para todos hasta el 1 de enero|Pour tous jusqu'au 1er janvier|Für alle bis 1. Januar
Premium ve Hikâye Paketi'nde. 1 Ocak'ta fiyatlar normale döner.|On Premium and the Story Pack. Prices return to normal on January 1.|プレミアムとストーリーパックが対象。1月1日に通常価格に戻ります。|En Premium y el Paquete de Historias. Los precios vuelven a la normalidad el 1 de enero.|Sur Premium et le Pack Histoires. Les prix reviennent à la normale le 1er janvier.|Für Premium und das Story-Paket. Am 1. Januar gelten wieder normale Preise.
Yılbaşı indirimi|New Year sale|新年セール|Rebajas de Año Nuevo|Soldes du Nouvel An|Neujahrs-Rabatt
1 Ocak'a kadar %20 indirim|20% off until January 1|1月1日まで20%オフ|20% de descuento hasta el 1 de enero|-20 % jusqu'au 1er janvier|20 % Rabatt bis 1. Januar
Yılbaşına özel: Premium ve Hikâye Paketi 1 Ocak'a kadar herkese %20 indirimli. Süre bitince fiyatlar normale döner.|New Year special: Premium and the Story Pack are 20% off for everyone until January 1. Prices return to normal afterwards.|新年特別：プレミアムとストーリーパックが1月1日まで全員20%オフ。終了後は通常価格に戻ります。|Especial de Año Nuevo: Premium y el Paquete de Historias con 20% de descuento para todos hasta el 1 de enero. Después los precios vuelven a la normalidad.|Spécial Nouvel An : Premium et le Pack Histoires à -20 % pour tous jusqu'au 1er janvier. Ensuite les prix redeviennent normaux.|Neujahrs-Special: Premium und das Story-Paket sind bis 1. Januar für alle 20 % günstiger. Danach gelten wieder normale Preise.
Yılbaşı kampanyası|New Year campaign|新年キャンペーン|Campaña de Año Nuevo|Campagne du Nouvel An|Neujahrsaktion
Yılbaşı kampanyası başladı!|The New Year campaign has started!|新年キャンペーン開始！|¡Empezó la campaña de Año Nuevo!|La campagne du Nouvel An a commencé !|Die Neujahrsaktion hat begonnen!
Mağazaya git|Go to the store|ストアへ|Ir a la tienda|Aller à la boutique|Zum Shop
Daha sonra|Later|あとで|Más tarde|Plus tard|Später
Şimdi değil|Not now|今はやめる|Ahora no|Pas maintenant|Nicht jetzt
İlk 48 saate özel %30 indirim|30% off for your first 48 hours|最初の48時間 30%オフ|30% de descuento tus primeras 48 horas|-30 % pendant tes 48 premières heures|30 % Rabatt in deinen ersten 48 Stunden
Kariyerinin başındasın. Premium ve Hikâye Paketi bu süre boyunca %30 indirimli; süre bitince fiyatlar normale döner.|You're just starting your career. Premium and the Story Pack are 30% off during this time; prices return to normal afterwards.|キャリアは始まったばかり。この期間はプレミアムとストーリーパックが30%オフ。終了後は通常価格に戻ります。|Acabas de empezar tu carrera. Premium y el Paquete de Historias tienen un 30% de descuento durante este tiempo; después los precios vuelven a la normalidad.|Ta carrière commence. Premium et le Pack Histoires sont à -30 % pendant cette période ; ensuite les prix redeviennent normaux.|Deine Karriere beginnt gerade. Premium und das Story-Paket sind in dieser Zeit 30 % günstiger; danach gelten wieder die normalen Preise.`);

/* ---------- 4) YILBAŞI ÖZEL PAKETİ (₺99,99, kampanya süresince) ----------
   200.000 ₺ oyun parası + 1 Terfi Emri hakkı + Kış Harekâtı kamuflajı (kalıcı):
   3D çatışmada kar kamuflajlı silah ve eldiven, portrede kış üniforması ve karlı altın çerçeve. */
PID33.ylbPak = B69 + 'yilbasi_paketi';
PROD33.ylbPak = {ti: 'Yılbaşı Özel Paketi', price: '₺99,99', type: 'non', cash: 200000};
function kisOwn69() { try { return !!ENT32.kis } catch (e) { return false } }
function kisOn69() { return kisOwn69() && !ENT32.kisOff }
window.kisOn69 = kisOn69;
function pakOk69() {
  if (kisOwn69() || !kisSaleOn69()) return false;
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
  if (!silent) pushModal({k: 'Kış Özel Paketi', ti: 'Kış Harekâtı teçhizatın hazır!', art: `<div class="ylb69-art">${kisHero69()}</div>`,
    body: `<p>${money(PROD33.ylbPak.cash)} oyun parası hesabına yattı. ${msg}</p><p>Kış Harekâtı zırh setin profilinde, Kış Kurdu tüfeğin 3D çatışmalarda elinde. Mağaza'dan açıp kapatabilirsin.</p>`});
  try { save33() } catch (e) {} render();
}
{ const _g = grant33; grant33 = function (k, silent) { if (k === 'ylbPak') return pakGrant69(silent); return _g.apply(this, arguments) } }
{ const _ig = window.IAPGrant; window.IAPGrant = function (k) { if (k === 'ylbPak') { if (!kisOwn69()) pakGrant69(true); return } return _ig(k) } }
{ const _sb = storeBuy; storeBuy = function (k) { if (k === 'ylbPak' && kisOwn69()) return toast('Kış Harekâtı Paketi zaten sende.'); return _sb.apply(this, arguments) } }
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
/* sayaç kutuları: GÜN SAAT DK SN */
function segs69(ms) {
  ms = Math.max(0, ms); const t = Math.floor(ms / 1000), d = Math.floor(t / 86400), h = Math.floor(t % 86400 / 3600), m = Math.floor(t % 3600 / 60), x = t % 60;
  const c = (v, l) => `<span class="sg69"><b>${String(v).padStart(2, '0')}</b><small>${l}</small></span>`;
  return c(d, 'GÜN') + c(h, 'SAAT') + c(m, 'DK') + c(x, 'SN');
}
setInterval(() => { const els = document.getElementsByClassName('cdx69'); if (!els.length) return; const t = segs69(kisLeft69()); for (const e of els) e.innerHTML = t }, 1000);
/* ayrı alım değeri (yalnızca TL fiyatlarda, mağaza fiyatlarından hesaplanır) */
function tl69(s) { const m = /₺\s*([\d.]+,\d{2})/.exec(s || '') || /([\d.]+,\d{2})\s*(?:TL|TRY|₺)/.exec(s || ''); return m ? parseFloat(m[1].replace(/\./g, '').replace(',', '.')) : 0 }
function val69() {
  try {
    const pk = tl69(price33('ylbPak')), tf = tl69(price33('terfi')), cm = tl69(price33('cashM'));
    if (!pk || !tf || !cm) return '';
    const v = Math.round((tf + cm / 2) * 100) / 100; if (v <= pk) return '';
    return '₺' + v.toFixed(2).replace('.', ',');
  } catch (e) { return '' }
}
const RANK69 = `<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><defs><linearGradient id="rk69" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".5" stop-color="#e2bf63"/><stop offset="1" stop-color="#a77a1e"/></linearGradient></defs><path d="M24 4l4.6 9.3 10.3 1.5-7.4 7.3 1.7 10.2L24 27.5l-9.2 4.8 1.7-10.2-7.4-7.3 10.3-1.5z" fill="url(#rk69)" stroke="#5a3f0a" stroke-width="1"/><path d="M8 36l16 6 16-6M8 42l16 6 16-6" fill="none" stroke="url(#rk69)" stroke-width="3.2" stroke-linejoin="round"/></svg>`;
function pakCard69() {
  if (!pakOk69()) return '';
  const v = val69(), pr = esc(price33('ylbPak'));
  return `<div class="ylbx69"><div class="card ylb69">
   <div class="ylb69-rib">KIŞA ÖZEL</div>
   <div class="kh69 kh69x"><img class="kh69-art" src="${kisArt69(kisNat69())}" alt="" decoding="async"><div class="kh69-snow"></div><div class="kh69-shine"></div><div class="kh69-fade"></div>
    <div class="kh69-tt"><span class="kh69-k">KIŞ DÖNEMİNE ÖZEL · SINIRLI SÜRE</span><b class="stencil">KIŞ HAREKÂTI</b><span class="kh69-s">Kış Özel Paketi</span></div></div>
   <div class="ylb69-cdb"><span class="ylb69-lb">KAMPANYA BİTİMİNE</span><div class="cdx69">${segs69(kisLeft69())}</div></div>
   <div class="ylb69-grid">
    <div class="yt69"><img src="img/k/${kisPor69()}.webp" alt="" decoding="async"><b>Kış zırh seti</b><small>Kamuflaj, altın işlemeli yelek, gece görüşlü kask</small></div>
    <div class="yt69 gun"><img src="img/g/kis_silah.webp" alt="" decoding="async"><b>Kış Kurdu tüfeği</b><small>3D çatışmalarda elinde</small></div>
    <div class="yt69 ic"><i>${typeof cash36 === 'function' ? cash36(40) : '₺'}</i><b>200.000 ₺</b><small>Oyun parası</small></div>
    <div class="yt69 ic"><i>${RANK69}</i><b>1 Terfi Emri</b><small>Bir üst rütbeye</small></div>
   </div>
   ${v ? `<div class="ylb69-val"><span>Oyun parası ve Terfi Emri'ni ayrı alsan</span><s>${v}</s><span class="ylb69-plus">Zırh seti ve tüfek pakette <b>bedava</b> gibi</span></div>` : ''}
   <p class="ylb69-warn">Bu fırsat yalnızca <b>kış dönemi boyunca</b> geçerli. Kış Harekâtı teçhizatı ve Kış Kurdu tüfeğini kaçırma!</p>
   <button class="btn block ylb69-buy" data-a="buy" data-v="ylbPak"><span>HEMEN AL</span><b>${pr}</b></button>
   <small class="pr33-n">Satın aldığında zırh seti ve tüfek kalıcı olarak senin olur.</small></div></div>`;
}
/* karargâhta tanıtım şeridi */
function kisTeaser69() {
  if (!pakOk69()) return '';
  return `<button class="ylbt69" data-a="store33" data-v="p"><span class="ylbt69-img"><img src="${kisArt69(kisNat69())}" alt="" decoding="async"></span>
   <span class="ylbt69-tx"><span class="ylbt69-k">KIŞ DÖNEMİNE ÖZEL · SINIRLI SÜRE</span><b>Kış Harekâtı Paketi</b><small>Zırh seti, Kış Kurdu tüfeği, 200.000 ₺, Terfi Emri</small><span class="ylbt69-cd">⏱ <i class="cdk69">${cdd69(kisLeft69())}</i></span></span>
   <span class="ylbt69-p">${esc(price33('ylbPak'))}<em>İncele ›</em></span></button>`;
}
{ const _hq = vHQ; vHQ = function () { return kisTeaser69() + _hq.apply(this, arguments) } }
if (typeof i18Add === 'function') i18Add(`YILBAŞINA ÖZEL · SINIRLI SÜRE|NEW YEAR SPECIAL · LIMITED TIME|新年限定・期間限定|ESPECIAL AÑO NUEVO · TIEMPO LIMITADO|SPÉCIAL NOUVEL AN · DURÉE LIMITÉE|NEUJAHRS-SPEZIAL · BEGRENZTE ZEIT
KIŞ HAREKÂTI|WINTER OPS|冬季作戦|OPERACIÓN INVIERNO|OPÉRATION HIVER|WINTER-EINSATZ
Yılbaşı Özel Paketi|New Year Special Pack|新年限定パック|Pack especial de Año Nuevo|Pack spécial Nouvel An|Neujahrs-Spezialpaket
KAMPANYA BİTİMİNE|CAMPAIGN ENDS IN|キャンペーン終了まで|LA CAMPAÑA TERMINA EN|FIN DE LA CAMPAGNE DANS|AKTION ENDET IN
GÜN|DAYS|日|DÍAS|JOURS|TAGE
SAAT|HRS|時間|HRS|H|STD
DK|MIN|分|MIN|MIN|MIN
SN|SEC|秒|SEG|S|SEK
Kış zırh seti|Winter armor set|冬季アーマー|Armadura de invierno|Armure d'hiver|Winterrüstung
Kamuflaj, altın işlemeli yelek, gece görüşlü kask|Camo, gold-trimmed vest, night-vision helmet|迷彩、金装飾ベスト、暗視ヘルメット|Camuflaje, chaleco dorado, casco de visión nocturna|Camouflage, gilet doré, casque vision nocturne|Tarnung, goldverzierte Weste, Nachtsichthelm
Kış Kurdu tüfeği|Winter Wolf rifle|ウィンターウルフ銃|Rifle Lobo de Invierno|Fusil Loup d'Hiver|Winterwolf-Gewehr
3D çatışmalarda elinde|In your hands in 3D battles|3D戦闘で使用|En tus manos en combates 3D|En main dans les combats 3D|In deiner Hand in 3D-Gefechten
Oyun parası|Game cash|ゲーム内マネー|Dinero del juego|Argent du jeu|Spielgeld
1 Terfi Emri|1 Promotion Order|昇進命令1つ|1 Orden de ascenso|1 Ordre de promotion|1 Beförderungsbefehl
Bir üst rütbeye|To the next rank|次の階級へ|Al siguiente rango|Au grade suivant|Zum nächsten Rang
Oyun parası ve Terfi Emri'ni ayrı alsan|Bought separately, cash and Promotion Order cost|マネーと昇進命令を別々に買うと|Por separado, dinero y ascenso cuestan|Achetés séparément, argent et promotion coûtent|Einzeln kosten Geld und Beförderung
HEMEN AL|BUY NOW|今すぐ購入|COMPRAR YA|ACHETER|JETZT KAUFEN
YILBAŞI ÖZEL · SINIRLI SÜRE|NEW YEAR SPECIAL · LIMITED TIME|新年限定・期間限定|ESPECIAL AÑO NUEVO · TIEMPO LIMITADO|SPÉCIAL NOUVEL AN · DURÉE LIMITÉE|NEUJAHRS-SPEZIAL · BEGRENZTE ZEIT
Zırh seti, Kış Kurdu tüfeği, 200.000 ₺, Terfi Emri|Armor set, Winter Wolf rifle, ₺200,000, Promotion Order|アーマー、ウィンターウルフ銃、200,000₺、昇進命令|Armadura, rifle Lobo, 200.000 ₺, ascenso|Armure, fusil Loup d'Hiver, 200 000 ₺, promotion|Rüstung, Winterwolf-Gewehr, 200.000 ₺, Beförderung
İncele ›|View ›|見る ›|Ver ›|Voir ›|Ansehen ›`);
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
  const j = h.indexOf('<div class="card'); return j > 0 ? h.slice(0, j) + b + h.slice(j) : h + b } }
/* fırsat döngüsü: kampanyada paket önce */
if (typeof offerList62 === 'function') { const _ol = offerList62; offerList62 = function (ctx) { const L = _ol.apply(this, arguments) || []; if (pakOk69() && !L.includes('ylbPak')) L.unshift('ylbPak'); return L } }
if (typeof showOffer62 === 'function') { const _so = showOffer62; showOffer62 = function (k, ctx) {
  if (k === 'ylbPak') return pushModal({k: 'Kışa Özel', ti: 'Kış Harekâtı Paketi', art: `<div class="ylb69-art">${kisHero69()}</div>`,
    body: `<p>Kış Harekâtı zırh seti, altın işlemeli <b>Kış Kurdu</b> özel tüfeği, <b>200.000 ₺</b> oyun parası ve <b>1 Terfi Emri</b>.</p><p><b>Sınırlı süre:</b> Bu paket yalnızca kış dönemi boyunca satışta. Bitmesine <b>${cdd69(kisLeft69())}</b> kaldı.</p>`,
    ch: [{t: 'Al · ' + price33('ylbPak'), fn: () => go62('ylbPak', 'ylbPak')}, {t: 'Şimdi değil', fn: () => rest62('ylbPak')}]});
  return _so.apply(this, arguments) } }
/* portre: kış üniforması ve karlı altın çerçeve */
if (typeof portrait65 === 'function') { const _pt = portrait65; portrait65 = function (sz, lk, nat, big) { const h = _pt.apply(this, arguments); if (!kisOn69()) return h; return h.replace('<span class="pt65', '<span class="pt65 kis69').replace(/img\/k\/[a-z0-9_]+\.webp/, 'img/k/' + kisPor69(lk) + '.webp') } }

/* ---- görünüm ---- */
(function () {
  const st = document.createElement('style');
  st.textContent = `
/* ---- Kış Harekâtı Paketi: gösterişli kart ---- */
.ylbx69{position:relative;border-radius:20px;padding:2px;margin:0 0 14px;background:conic-gradient(from var(--a69,0deg),#e2bf63,#fff6d0,#c8102e,#e2bf63,#9fd3ff,#fff6d0,#e2bf63);animation:spin69 6s linear infinite;box-shadow:0 0 28px rgba(226,191,99,.35),0 10px 30px rgba(0,0,0,.5)}
@property --a69{syntax:'<angle>';inherits:false;initial-value:0deg}
@keyframes spin69{to{--a69:360deg}}
.ylbx69>.ylb69{margin:0!important;border:0!important;border-radius:18px!important;padding:0 14px 14px!important}
.kh69x{position:relative;height:330px;margin:0 -14px 10px;border-radius:18px 18px 0 0;overflow:hidden}
.kh69x .kh69-art{width:100%;height:100%;object-fit:cover;object-position:50% 22%;animation:kb69 18s ease-in-out infinite alternate;transform-origin:50% 30%}
@keyframes kb69{from{transform:scale(1)}to{transform:scale(1.09) translateY(-6px)}}
.kh69-shine{position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.28) 48%,transparent 60%);background-size:250% 100%;animation:sh69 4.5s ease-in-out infinite}
@keyframes sh69{0%{background-position:130% 0}60%,100%{background-position:-60% 0}}
.kh69x .kh69-fade{position:absolute;inset:auto 0 0 0;height:60%;background:linear-gradient(transparent,rgba(12,18,26,.85) 60%,#101820)}
.kh69-tt{position:absolute;left:14px;right:14px;bottom:10px;display:flex;flex-direction:column;gap:2px;z-index:1}
.kh69-k{font-size:10px;font-weight:800;letter-spacing:.16em;color:#9fd3ff;text-shadow:0 1px 4px #000}
.kh69-tt b{font-size:40px;line-height:1;letter-spacing:.02em;background:linear-gradient(180deg,#fffbe6,#ffe08a 45%,#c9962e);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 0 rgba(0,0,0,.6)) drop-shadow(0 0 14px rgba(255,214,107,.45))}
.kh69-s{font-size:14px;font-weight:700;color:#eef5ff;letter-spacing:.06em;text-shadow:0 1px 4px #000}
.ylb69-cdb{display:flex;flex-direction:column;align-items:center;gap:6px;margin:2px 0 12px}
.cdx69{display:flex;gap:8px}
.sg69{display:flex;flex-direction:column;align-items:center;min-width:56px;padding:7px 4px 5px;border-radius:10px;background:linear-gradient(180deg,#1f2c3c,#0c121a);border:1px solid rgba(226,191,99,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 4px 10px rgba(0,0,0,.4)}
.sg69 b{font-size:24px;line-height:1;color:#ffe08a;font-variant-numeric:tabular-nums;text-shadow:0 0 10px rgba(255,214,107,.45)}
.sg69 small{font-size:9px;letter-spacing:.14em;opacity:.75;margin-top:3px}
.ylb69-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 10px}
.yt69{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px;padding:8px 6px 9px;border-radius:12px;background:linear-gradient(170deg,rgba(159,211,255,.10),rgba(0,0,0,.30));border:1px solid rgba(226,191,99,.35);overflow:hidden}
.yt69 img{width:100%;height:92px;object-fit:cover;object-position:50% 18%;border-radius:8px;margin-bottom:4px}
.yt69.gun img{object-fit:contain;background:radial-gradient(circle at 50% 50%,rgba(226,191,99,.22),transparent 70%);filter:drop-shadow(0 4px 8px rgba(0,0,0,.6))}
.yt69.ic i{display:flex;align-items:center;justify-content:center;height:92px;width:100%;border-radius:8px;margin-bottom:4px;background:radial-gradient(circle at 50% 45%,rgba(226,191,99,.28),transparent 70%)}
.yt69.ic i svg{width:58px;height:58px;filter:drop-shadow(0 3px 6px rgba(0,0,0,.6))}
.yt69 b{font-size:14px;color:#ffe08a}.yt69 small{font-size:11px;line-height:1.3;opacity:.8}
.ylb69-val{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 8px;margin:0 0 10px;padding:8px 10px;border-radius:10px;background:rgba(226,191,99,.10);border:1px dashed rgba(226,191,99,.5);font-size:12.5px;text-align:center}
.ylb69-val s{color:#ff9a9a;font-weight:700}.ylb69-plus{flex-basis:100%;color:#cfe3b8}.ylb69-plus b{color:#9cf08a}
.ylb69-buy{position:relative;overflow:hidden;display:flex!important;align-items:center;justify-content:space-between;padding:15px 18px!important;font-size:17px!important;font-weight:900!important;letter-spacing:.06em;color:#2a1a02!important;border:0!important;background:linear-gradient(180deg,#fff3c4,#ffd860 40%,#e0a92c)!important;box-shadow:0 0 0 1px #8a5d12 inset,0 6px 0 #8a5d12,0 0 26px rgba(255,214,107,.55)!important;animation:pulse69b 2s ease-in-out infinite;margin-bottom:6px}
.ylb69-buy b{font-size:21px}
.ylb69-buy::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 30%,rgba(255,255,255,.75) 48%,transparent 62%);background-size:260% 100%;animation:sh69 3s ease-in-out infinite;pointer-events:none}
@keyframes pulse69b{50%{box-shadow:0 0 0 1px #8a5d12 inset,0 6px 0 #8a5d12,0 0 40px rgba(255,214,107,.85)}}
.ylb69-buy:active{transform:translateY(3px);box-shadow:0 0 0 1px #8a5d12 inset,0 3px 0 #8a5d12!important}
.ylbt69{position:relative;display:flex;align-items:stretch;gap:10px;width:100%;margin:0 0 12px;padding:0;border-radius:16px;overflow:hidden;text-align:left;color:#eef5ff;border:1px solid rgba(226,191,99,.75);background:linear-gradient(100deg,#1d2a3a,#101820 60%,#2a0d10);box-shadow:0 0 20px rgba(226,191,99,.3)}
.ylbt69::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.18) 48%,transparent 60%);background-size:250% 100%;animation:sh69 4.5s ease-in-out infinite;pointer-events:none}
.ylbt69-img{flex:0 0 92px;overflow:hidden}.ylbt69-img img{width:100%;height:100%;object-fit:cover;object-position:50% 20%}
.ylbt69-tx{flex:1;display:flex;flex-direction:column;gap:2px;padding:9px 0;min-width:0}
.ylbt69-k{font-size:9.5px;font-weight:800;letter-spacing:.14em;color:#ff8f9b}
.ylbt69-tx b{font-size:17px;color:#ffe08a}.ylbt69-tx small{font-size:11px;opacity:.8;line-height:1.3}
.ylbt69-cd{font-size:12px;color:#9fd3ff;font-variant-numeric:tabular-nums}.ylbt69-cd i{font-style:normal}
.ylbt69-p{display:flex;flex-direction:column;justify-content:center;align-items:flex-end;gap:4px;padding:0 12px;font-weight:900;font-size:17px;color:#ffe08a}
.ylbt69-p em{font-style:normal;font-size:11px;font-weight:700;color:#2a1a02;background:linear-gradient(180deg,#fff3c4,#e0a92c);padding:4px 8px;border-radius:999px}
.lowfx .ylbx69,.lowfx .kh69x .kh69-art,.lowfx .kh69-shine,.lowfx .ylb69-buy,.lowfx .ylb69-buy::after,.lowfx .ylbt69::after{animation:none}
@media (prefers-reduced-motion:reduce){.ylbx69,.kh69x .kh69-art,.kh69-shine,.ylb69-buy,.ylb69-buy::after,.ylbt69::after{animation:none}}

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
.ylb69-art{width:100%;flex:1 1 100%;align-self:stretch}.ylb69-art .kh69{width:100%;height:260px;margin:0 0 6px;border-radius:14px;overflow:hidden}.ylb69-art .kh69-art{width:100%;height:100%;object-fit:cover;object-position:50% 22%}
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
