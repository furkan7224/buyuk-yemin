/* =====================================================================
   v62 · 1.1.12 — satış
   1) Yeni asker indirimi: ilk 48 saat Premium ve Hikâye Paketi %20 indirimli
      (mağazada ayrı ürünler: premium_ind, hikaye_ind; fiyatları gerçekten düşük).
      Uygulamada mağaza fiyatı gelmezse indirim hiç gösterilmez, normal ürün satılır.
   2) Fırsat penceresi: doğal anlarda (gün sonu, başarılı harekât, eylem hakkı
      bitince, açılışta) dönüşümlü teklif. Bunaltmamak için sıkı sınırlar:
      ilk 4 dakika hiç yok, iki pencere arası en az 8 dakika, günde en fazla 4,
      aynı teklif en az 40 dakika arayla, "Şimdi değil" denen teklif 3 saat dinlenir.
   ===================================================================== */

/* ---------- 1) YENİ ASKER İNDİRİMİ ---------- */
PID33.premiumI = 'com.gulergamestudios.buyukyemin.premium_ind';
PID33.storyI = 'com.gulergamestudios.buyukyemin.hikaye_ind';
PROD33.premiumI = {ti: 'Premium', price: '₺239,99', type: 'non'};
PROD33.storyI = {ti: 'Hikâye Paketi', price: '₺159,99', type: 'non'};
const DISC62 = {h: 48, pct: 20, map: {premium: 'premiumI', story: 'storyI'}};
function native62() { try { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) } catch (e) { return false } }
function discLeft62() { return first47() + DISC62.h * 36e5 - Date.now() }
/* indirim yalnızca: ilk 48 saat + ürün henüz alınmamış + (uygulamada) mağaza indirimli ürünün fiyatını vermiş */
function disc62(k) {
  if (discLeft62() <= 0) return false;
  if (k === 'premium' && isPrem33()) return false;
  if (k === 'story' && (hasStory32() || isPrem33())) return false;
  const dk = DISC62.map[k]; if (!dk) return false;
  if (native62()) { try { return !!(window.IAPBridge && window.IAPBridge.price(PID33[dk])) } catch (e) { return false } }
  return true;
}
function discAny62() { return disc62('premium') || disc62('story') }
function basePrice62(k) { try { const p = window.IAPBridge && window.IAPBridge.price(PID33[k]); if (p) return p } catch (e) {} return PROD33[k].price }
/* görünen fiyat: indirim varsa indirimli ürünün fiyatı */
{ const _p = price33; price33 = function (k) { if (DISC62.map[k] && disc62(k)) return _p(DISC62.map[k]); return _p(k) } }
/* satın alma: indirim varsa indirimli ürünü al */
{ const _sb = storeBuy; storeBuy = function (k) {
  if (DISC62.map[k] && disc62(k)) { if ((k === 'premium' && isPrem33()) || (k === 'story' && hasStory32())) return toast('Bu zaten sende.'); an33('disc_buy_click', k); return _sb(DISC62.map[k]) }
  if (k === 'premiumI' && isPrem33() || k === 'storyI' && hasStory32()) return toast('Bu zaten sende.');
  return _sb.apply(this, arguments) } }
{ const _g = grant33; grant33 = function (k, silent) { if (k === 'premiumI') { an33('purchase', 'premium_ind'); return _g('premium', silent) } if (k === 'storyI') { an33('purchase', 'hikaye_ind'); return _g('story', silent) } return _g.apply(this, arguments) } }

function cd62(ms) { ms = Math.max(0, ms); const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0') }
/* indirim şeridi (karargâh, mağaza, teklif pencereleri) */
function discBar62(where) {
  if (!discAny62()) return '';
  const rows = [];
  if (disc62('premium')) rows.push(`<button class="d62-r" data-a="buy" data-v="premium"><span class="d62-n">Premium</span><s>${esc(basePrice62('premium'))}</s><b>${esc(price33('premium'))}</b><em>›</em></button>`);
  if (disc62('story')) rows.push(`<button class="d62-r" data-a="buy" data-v="story"><span class="d62-n">Hikâye Paketi</span><s>${esc(basePrice62('story'))}</s><b>${esc(price33('story'))}</b><em>›</em></button>`);
  return `<div class="card d62${where === 'store' ? ' d62s' : ''}"><div class="tpk-shine"></div>
   <div class="d62-h"><span class="d62-b">YENİ ASKER İNDİRİMİ</span><span class="d62-t">⏱ <i class="cd62">${cd62(discLeft62())}</i></span></div>
   <div class="d62-m"><b class="stencil">%20</b><span><b>İlk 48 saate özel</b><small>Süre bitince fiyatlar normale döner.</small></span></div>
   ${rows.join('')}</div>`;
}
{ const _hq = vHQ; vHQ = function () { return discBar62('hq') + _hq.apply(this, arguments) } }
{ const _vs = vStore33; vStore33 = function () { const h = _vs.apply(this, arguments); const b = discBar62('store'); if (!b) return h;
  const i = h.indexOf('<div class="card prem33'); return i > 0 ? h.slice(0, i) + b + h.slice(i) : b + h } }
/* geri sayımı her saniye güncelle (yalnızca görünen sayaçlar) */
setInterval(() => { const els = document.getElementsByClassName('cd62'); if (!els.length) return; const t = cd62(discLeft62()); for (const e of els) e.textContent = t; if (discLeft62() <= 0) try { render() } catch (e) {} }, 1000);

/* ---------- 2) FIRSAT PENCERESİ ---------- */
const PROMO62 = {first: 4 * 6e4, gap: 8 * 6e4, day: 4, same: 40 * 6e4, rest: 3 * 36e5};
function pget62() { try { return JSON.parse(localStorage.getItem('by_promo') || '{}') } catch (e) { return {} } }
function pset62(o) { try { localStorage.setItem('by_promo', JSON.stringify(o)) } catch (e) {} }
function promoOk62() {
  if (!S || isPrem33() && hasStory32()) return false;
  if (Date.now() - first47() < PROMO62.first) return false;
  if (typeof F58 !== 'undefined' && F58) return false;
  if (UI.scr !== 'game') return false;
  if (Q.length > 1) return false;
  const o = pget62(), d = dkey47();
  if (o.d === d && (o.n || 0) >= PROMO62.day) return false;
  if (o.last && Date.now() - o.last < PROMO62.gap) return false;
  return true;
}
function offerList62(ctx) {
  const L = [], o = pget62(), now = Date.now(), seen = o.seen || {}, rest = o.rest || {};
  const can = k => (!seen[k] || now - seen[k] > PROMO62.same) && (!rest[k] || now > rest[k]);
  if (discAny62() && can('disc')) L.push('disc');
  if (!isPrem33() && typeof acemiShow47 === 'function' && acemiShow47() && can('acemi')) L.push('acemi');
  if (!isPrem33() && ctx === 'ap' && can('prem_ap')) L.push('prem_ap');
  if (!isPrem33() && !terfiWhy33() && S.rank >= 2 && can('terfi') && ctx === 'day') L.push('terfi');
  if (!hasStory32() && !isPrem33() && can('story')) L.push('story');
  if (!isPrem33() && can('prem')) L.push('prem');
  return L;
}
function promo62(ctx) {
  try {
    if (!promoOk62()) return false;
    const L = offerList62(ctx); if (!L.length) return false;
    /* öncelik: indirim > acemi > bağlama özel; geri kalanlar dönüşümlü */
    const pri = L.filter(k => k === 'disc' || k === 'acemi' || k === 'prem_ap');
    const o = pget62(); const k = pri[0] || L[(o.rot || 0) % L.length];
    const d = dkey47(); o.n = o.d === d ? (o.n || 0) + 1 : 1; o.d = d; o.last = Date.now(); o.rot = (o.rot || 0) + 1;
    o.seen = o.seen || {}; o.seen[k] = Date.now(); pset62(o);
    an33('promo_show', k + ':' + ctx); showOffer62(k, ctx); return true;
  } catch (e) { return false }
}
function rest62(k) { const o = pget62(); o.rest = o.rest || {}; o.rest[k] = Date.now() + PROMO62.rest; pset62(o); an33('promo_no', k) }
function go62(k, buy) { an33('promo_ok', k); setTimeout(() => { buy ? storeBuy(buy) : A.store33('p') }, 0) }
function showOffer62(k, ctx) {
  const cr = `<div class="po37-art">${crown33(44)}</div>`;
  const pr = x => esc(price33(x));
  const no = {t: 'Şimdi değil', fn: () => rest62(k)};
  if (k === 'disc') {
    const ch = [];
    if (disc62('premium')) ch.push({t: `Premium · ${price33('premium')}`, fn: () => go62(k, 'premium')});
    if (disc62('story')) ch.push({t: `Hikâye Paketi · ${price33('story')}`, fn: () => go62(k, 'story')});
    ch.push(no);
    return pushModal({k: 'Yeni asker indirimi', ti: 'İlk 48 saate özel %20 indirim', art: `<div class="d62-art"><b class="stencil">%20</b><span>⏱ <i class="cd62">${cd62(discLeft62())}</i></span></div>`,
      body: `<p>Kariyerinin başındasın. Premium ve Hikâye Paketi bu süre boyunca %20 indirimli; süre bitince fiyatlar normale döner.</p>
      ${disc62('premium') ? `<div class="d62-li"><span>Premium</span><s>${esc(basePrice62('premium'))}</s><b>${pr('premium')}</b></div>` : ''}
      ${disc62('story') ? `<div class="d62-li"><span>Hikâye Paketi</span><s>${esc(basePrice62('story'))}</s><b>${pr('story')}</b></div>` : ''}
      <p class="small muted">Tek seferlik ödeme. Abonelik değildir.</p>`, ch});
  }
  if (k === 'acemi') return pushModal({k: 'Yeni askerlere özel', ti: 'Acemi Paketi', art: cr,
    body: `<p>Kariyerine güçlü başla.</p><div class="pr33-li"><i>✓</i>${money(ACEMI47.cash)} oyun parası</div><div class="pr33-li"><i>✓</i>3 gün reklamsız oyun</div><div class="pr33-li"><i>✓</i>3 gün 2 kat tecrübe</div>
    <p class="small muted">Tek seferlik · ${pr('acemi')} · ${left47(acemiLeft47())} kaldı</p>`,
    ch: [{t: `Paketi al · ${price33('acemi')}`, fn: () => go62(k, 'acemi')}, no]});
  if (k === 'prem_ap') return pushModal({k: 'Premium', ti: 'Eylem hakkın bitti.', art: cr,
    body: `<p>Premium ile her gün 2 eylem hakkın daha olur; tecrüben 2 katına çıkar, terfin hızlanır.</p>${premList33().slice(1, 5).map(x => `<div class="pr33-li"><i>✓</i>${x}</div>`).join('')}
    <p class="small muted po37-p"><span>Tek seferlik ödeme</span> · <b>${pr('premium')}</b></p>`,
    ch: [{t: "Premium'a geç", fn: () => go62(k, 'premium')}, no]});
  if (k === 'terfi') return pushModal({k: 'Terfi Emri', ti: 'Terfini beklemek zorunda değilsin.', art: cr,
    body: `<p>Terfi Emri ile hemen bir üst rütbeye geçersin ve kalıcı olarak her gün +1 eylem hakkı kazanırsın. Her rütbede bir kez kullanılır.</p>
    <p class="small muted po37-p"><b>${pr('terfi')}</b></p>`,
    ch: [{t: `Terfi al · ${price33('terfi')}`, fn: () => go62(k, 'terfi')}, no]});
  if (k === 'story') return pushModal({k: 'Hikâye Paketi', ti: '6 hikâye, 23 elle oynanan çatışma', art: cr,
    body: `<p>Köstebek, Kriz Masası, Esir ve Efsane Birlik: her kararın bambaşka bir sona götürdüğü sinematik hikâyeler. Çatışmalara 3D savaşla kendin giriyorsun.</p>
    <p class="small muted po37-p"><span>Tek seferlik ödeme</span> · <b>${pr('story')}</b></p>`,
    ch: [{t: `Paketi aç · ${price33('story')}`, fn: () => go62(k, 'story')}, {t: 'Hikâyelere göz at', fn: () => { an33('promo_ok', 'story_look'); UI.scr = 'tales'; render() }}, no]});
  /* genel Premium: üç farklı başlık dönüşümlü */
  const H = [['Rütbeleri bekleme.', 'İstediğin rütbeden başla, terfine 2 kat hızlı ulaş.'], ['Reklamsız oyna.', 'Ödülleri reklam izlemeden al, oyun hiç bölünmesin.'], ['Devletin başına geç.', 'Premium ile devlet kademesinden bile başlayabilirsin.']];
  const h = H[(pget62().rot || 0) % H.length];
  return pushModal({k: 'Premium', ti: h[0], art: cr,
    body: `<p>${h[1]}</p>${premList33().slice(0, 5).map(x => `<div class="pr33-li"><i>✓</i>${x}</div>`).join('')}
    <p class="small muted po37-p"><span>Tek seferlik ödeme</span> · <b>${pr('premium')}</b></p>`,
    ch: [{t: "Premium'a geç", fn: () => go62(k, 'premium')}, {t: 'Mağazaya bak', fn: () => go62(k)}, no]});
}
/* tetikleyiciler */
/* gün sonu: rapor pencerelerinin ardına */
{ const _ed = endDay; endDay = function () { const d0 = S && S.day; const r = _ed.apply(this, arguments); try { if (S && S.day !== d0) setTimeout(() => promo62('day'), 400) } catch (e) {} return r } }
/* başarılı harekât raporu: yarı yarıya */
{ const _pm = pushModal; pushModal = function (m) { _pm.apply(this, arguments);
  try { if (S && S.mRes && !S.mRes._p62 && !opFailed37(S.mRes) && (S.mRes.res > 0 || S.mRes.ok === true)) { S.mRes._p62 = 1; if (Math.random() < .5) setTimeout(() => promo62('op'), 300) } } catch (e) {} } }
/* eylem hakkı bitince */
{ const _ua = useAP; useAP = function () { const r = _ua.apply(this, arguments); try { if (S && S.ap <= 0) setTimeout(() => promo62('ap'), 600) } catch (e) {} return r } }
/* açılış: oyuna girdikten 25 sn sonra */
setTimeout(() => { try { if (S && UI.scr === 'game' && !MO) promo62('open') } catch (e) {} }, 25000);

(function () { const st = document.createElement('style'); st.textContent = `
.d62{position:relative;overflow:hidden;margin-bottom:12px;padding:14px;border:1.5px solid #e2bf63;background:linear-gradient(160deg,rgba(120,32,22,.55),rgba(30,24,14,.92) 55%)}
.d62-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.d62-b{font-size:11px;letter-spacing:.12em;font-weight:700;padding:3px 8px;border-radius:6px;background:#c8392b;color:#fff}
.d62-t{font-size:13px;color:#f3d98a;font-variant-numeric:tabular-nums}.d62-t i{font-style:normal;font-weight:700}
.d62-m{display:flex;align-items:center;gap:12px;margin-bottom:8px}.d62-m>b{font-size:42px;line-height:1;color:#ffd86b}
.d62-m span{display:flex;flex-direction:column}.d62-m span b{font-size:15px;color:#f3ead2}.d62-m small{font-size:12px;opacity:.75}
.d62-r{display:flex;align-items:center;gap:8px;width:100%;margin-top:6px;padding:10px 12px;border-radius:12px;border:1px solid rgba(226,191,99,.45);background:rgba(0,0,0,.28);color:#f3ead2;font:inherit;text-align:left;cursor:pointer}
.d62-n{flex:1;min-width:0;font-weight:700}.d62-r s,.d62-li s{opacity:.55;font-size:13px}.d62-r b,.d62-li b{color:#ffd86b;font-size:16px;white-space:nowrap}.d62-r em{font-style:normal;color:#e2bf63}
.d62-art{display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 0}.d62-art b{font-size:56px;line-height:1;color:#ffd86b}.d62-art span{font-size:15px;color:#f3d98a;font-variant-numeric:tabular-nums}.d62-art i{font-style:normal;font-weight:700}
.d62-li{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid rgba(226,191,99,.18)}.d62-li span{flex:1}`;
document.head.appendChild(st) })();
if (typeof i18Add === 'function') i18Add(`YENİ ASKER İNDİRİMİ|NEW RECRUIT DISCOUNT|新兵割引|DESCUENTO DE RECLUTA|RÉDUCTION NOUVELLE RECRUE|REKRUTEN-RABATT
İlk 48 saate özel|Only for your first 48 hours|最初の48時間限定|Solo tus primeras 48 horas|Seulement tes 48 premières heures|Nur in deinen ersten 48 Stunden
Süre bitince fiyatlar normale döner.|Prices return to normal when time runs out.|時間切れで通常価格に戻ります。|Al acabar el tiempo, los precios vuelven a la normalidad.|À la fin du délai, les prix redeviennent normaux.|Danach gelten wieder die normalen Preise.
Yeni asker indirimi|New recruit discount|新兵割引|Descuento de recluta|Réduction nouvelle recrue|Rekruten-Rabatt
İlk 48 saate özel %20 indirim|20% off for your first 48 hours|最初の48時間 20%オフ|20% de descuento tus primeras 48 horas|-20 % pendant tes 48 premières heures|20 % Rabatt in deinen ersten 48 Stunden
Kariyerinin başındasın. Premium ve Hikâye Paketi bu süre boyunca %20 indirimli; süre bitince fiyatlar normale döner.|You're just starting your career. Premium and the Story Pack are 20% off during this time; prices return to normal afterwards.|キャリアは始まったばかり。この期間はプレミアムとストーリーパックが20%オフ。終了後は通常価格に戻ります。|Acabas de empezar tu carrera. Premium y el Paquete de Historias tienen un 20% de descuento durante este tiempo; después los precios vuelven a la normalidad.|Ta carrière commence. Premium et le Pack Histoires sont à -20 % pendant cette période ; ensuite les prix redeviennent normaux.|Deine Karriere beginnt gerade. Premium und das Story-Paket sind in dieser Zeit 20 % günstiger; danach gelten wieder die normalen Preise.
Tek seferlik ödeme. Abonelik değildir.|One-time payment. Not a subscription.|買い切り。サブスクではありません。|Pago único. No es una suscripción.|Paiement unique. Pas d'abonnement.|Einmalzahlung. Kein Abo.
Yeni askerlere özel|For new recruits|新兵限定|Para nuevos reclutas|Pour les nouvelles recrues|Für neue Rekruten
Kariyerine güçlü başla.|Start your career strong.|キャリアを力強くスタート。|Empieza tu carrera con fuerza.|Commence ta carrière en force.|Starte stark in deine Karriere.
Eylem hakkın bitti.|You're out of actions.|行動回数がなくなった。|Te quedaste sin acciones.|Tu n'as plus d'actions.|Keine Aktionen mehr.
Premium ile her gün 2 eylem hakkın daha olur; tecrüben 2 katına çıkar, terfin hızlanır.|With Premium you get 2 more actions every day; your experience doubles and promotions come faster.|プレミアムなら毎日行動回数+2、経験値2倍で昇進が早まる。|Con Premium tienes 2 acciones más cada día; tu experiencia se duplica y asciendes más rápido.|Avec Premium tu as 2 actions de plus chaque jour ; ton expérience double et tes promotions arrivent plus vite.|Mit Premium hast du täglich 2 Aktionen mehr; deine Erfahrung verdoppelt sich und Beförderungen kommen schneller.
Terfini beklemek zorunda değilsin.|You don't have to wait for your promotion.|昇進を待つ必要はない。|No tienes que esperar tu ascenso.|Tu n'as pas à attendre ta promotion.|Du musst nicht auf deine Beförderung warten.
Terfi Emri ile hemen bir üst rütbeye geçersin ve kalıcı olarak her gün +1 eylem hakkı kazanırsın. Her rütbede bir kez kullanılır.|With a Promotion Order you move up a rank right away and permanently gain +1 action per day. Usable once per rank.|昇進命令ですぐに1階級上がり、毎日の行動回数が永続的に+1。各階級で1回使用可能。|Con una Orden de Ascenso subes un rango al instante y ganas +1 acción diaria para siempre. Se usa una vez por rango.|Avec un Ordre de promotion tu montes d'un grade tout de suite et gagnes +1 action par jour pour toujours. Une fois par grade.|Mit einem Beförderungsbefehl steigst du sofort einen Rang auf und erhältst dauerhaft +1 Aktion pro Tag. Einmal pro Rang.
4 hikâye, 18 elle oynanan çatışma|4 stories, 18 battles you play yourself|4つの物語、自分で戦う18の戦闘|4 historias, 18 combates que juegas tú|4 histoires, 18 combats à jouer toi-même|4 Geschichten, 18 Kämpfe zum Selbstspielen
Köstebek, Kriz Masası, Esir ve Efsane Birlik: her kararın bambaşka bir sona götürdüğü sinematik hikâyeler. Çatışmalara 3D savaşla kendin giriyorsun.|The Mole, Crisis Room, Captive and Legendary Company: cinematic stories where every choice leads to a different ending. You enter the battles yourself in 3D.|モール、危機管理室、捕虜、伝説の中隊：選択ごとに結末が変わるシネマティックストーリー。戦闘には3Dで自ら参加する。|El Topo, Sala de Crisis, Cautivo y Compañía Legendaria: historias cinematográficas donde cada decisión lleva a otro final. Entras tú mismo en los combates en 3D.|La Taupe, Salle de crise, Captif et Compagnie légendaire : des histoires cinématiques où chaque choix mène à une autre fin. Tu entres toi-même dans les combats en 3D.|Der Maulwurf, Krisenraum, Gefangen und Legendäre Kompanie: filmische Geschichten, in denen jede Entscheidung zu einem anderen Ende führt. Die Kämpfe spielst du selbst in 3D.
Hikâyelere göz at|Browse the stories|物語を見る|Ver las historias|Voir les histoires|Geschichten ansehen
Rütbeleri bekleme.|Don't wait for ranks.|階級を待つな。|No esperes a los rangos.|N'attends pas les grades.|Warte nicht auf Ränge.
İstediğin rütbeden başla, terfine 2 kat hızlı ulaş.|Start from any rank and reach your next promotion twice as fast.|好きな階級から始め、2倍の速さで昇進。|Empieza en el rango que quieras y asciende el doble de rápido.|Commence au grade de ton choix et monte deux fois plus vite.|Starte in jedem Rang und werde doppelt so schnell befördert.
Reklamsız oyna.|Play without ads.|広告なしでプレイ。|Juega sin anuncios.|Joue sans publicité.|Spiele ohne Werbung.
Ödülleri reklam izlemeden al, oyun hiç bölünmesin.|Get rewards without watching ads; no interruptions.|広告なしで報酬を受け取り、中断なし。|Recibe recompensas sin ver anuncios, sin interrupciones.|Reçois les récompenses sans pub, sans interruption.|Belohnungen ohne Werbung, ohne Unterbrechung.
Devletin başına geç.|Lead the state.|国家の頂点へ。|Ponte al frente del Estado.|Prends la tête de l'État.|Übernimm die Führung des Staates.
Premium ile devlet kademesinden bile başlayabilirsin.|With Premium you can even start at the state level.|プレミアムなら国家の要職から始めることもできる。|Con Premium puedes empezar incluso en el nivel de Estado.|Avec Premium tu peux même commencer au niveau de l'État.|Mit Premium kannst du sogar auf Staatsebene starten.
Mağazaya bak|See the shop|ショップを見る|Ver la tienda|Voir la boutique|Zum Shop
Şimdi değil|Not now|今はやめる|Ahora no|Pas maintenant|Nicht jetzt`);
