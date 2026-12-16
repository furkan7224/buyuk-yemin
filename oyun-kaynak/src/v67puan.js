/* ============ v67: MAĞAZA PUANI İSTEĞİ (Apple ve Google kurallarına uygun) ============
   - Yalnızca sistemin kendi puan penceresi kullanılır (iOS: SKStoreReviewController,
     Android: Google Play In-App Review). Kendi "bizi puanla" penceremiz YOK.
   - Öncesinde "oyunu sevdin mi?" gibi bir eleme sorusu YOK, ödül/teşvik YOK.
   - Sadece olumlu, doğal bir anın SONUNDA istenir: başarılı harekât raporu kapandıktan
     sonra, terfi töreni bittikten sonra ya da bir hikâye sonu görüldükten sonra.
   - Asla savaş, satın alma, teklif penceresi ya da ilk oturum sırasında istenmez.
   - Sıklık: en az 20 dakika oynanmış olmalı, en az 3 başarılı harekât, iki istek arası en az
     45 gün, 365 günde en fazla 3 kez (Apple da yılda 3 ile sınırlar).
   - Pencere çıkıp çıkmayacağına sistem karar verir; çıkmasa da oyun hiçbir şey göstermez. */
const RV67 = { minPlay: 20 * 60e3, minWins: 3, gap: 45 * 864e5, perYear: 3 };
function rget67() { try { return JSON.parse(localStorage.getItem('by_rv') || '{}') } catch (e) { return {} } }
function rset67(o) { try { localStorage.setItem('by_rv', JSON.stringify(o)) } catch (e) {} }
function rvPlugin67() { try { const C = window.Capacitor; if (!C || !C.isNativePlatform || !C.isNativePlatform()) return null; return (C.Plugins && C.Plugins.InAppReview) || null } catch (e) { return null } }
/* oturum sayacı */
(function () { const o = rget67(); o.ses = (o.ses || 0) + 1; rset67(o) })();
/* oynama süresi: ekran açıkken her 30 sn eklenir */
setInterval(function () { try { if (document.hidden) return; const o = rget67(); o.pt = (o.pt || 0) + 30e3; rset67(o) } catch (e) {} }, 30e3);
function rvOk67() {
  const o = rget67(), now = Date.now();
  if (!rvPlugin67()) return false;
  if ((o.pt || 0) < RV67.minPlay || (o.wins || 0) < RV67.minWins) return false;
  const asks = (o.asks || []).filter(t => now - t < 365 * 864e5);
  if (asks.length >= RV67.perYear) return false;
  if (asks.length && now - asks[asks.length - 1] < RV67.gap) return false;
  /* az önce bir teklif ya da satın alma olduysa bekle */
  try { const p = pget62(); if (p.last && now - p.last < 5 * 60e3) return false } catch (e) {}
  if (o.buy && now - o.buy < 10 * 60e3) return false;
  return true;
}
let rvPend67 = 0;
function rvAsk67(ctx) {
  if (!rvOk67()) return false;
  const o = rget67(); o.asks = (o.asks || []).filter(t => Date.now() - t < 365 * 864e5); o.asks.push(Date.now()); rset67(o);
  try { an33 && an33('review_ask', ctx) } catch (e) {}
  try { rvPlugin67().requestReview().catch(() => {}) } catch (e) {}
  return true;
}
/* sakin an bekçisi: pencere, tören, savaş ya da teklif açıkken asla */
function rvCalm67() {
  if (typeof MO !== 'undefined' && MO) return false;
  if (typeof Q !== 'undefined' && Q && Q.length) return false;
  if (document.querySelector('.cer,#fx:not(:empty),.fps58,#fpsr58')) return false;
  if (typeof UI !== 'undefined' && UI.scr !== 'game' && UI.scr !== 'tales') return false;
  return true;
}
setInterval(() => { try { if (rvPend67 && Date.now() - rvPend67.t < 120e3 && rvCalm67()) { const c = rvPend67.c; rvPend67 = 0; setTimeout(() => { if (rvCalm67()) rvAsk67(c) }, 900) } else if (rvPend67 && Date.now() - rvPend67.t >= 120e3) rvPend67 = 0 } catch (e) {} }, 1500);
/* başarılı harekât: rapor gelince işaretle, rapor kapanınca iste */
{ const _pm = pushModal; pushModal = function (m) { const r = _pm.apply(this, arguments);
  try { if (S && S.mRes && !S.mRes._rv67 && !(typeof opFailed37 === 'function' && opFailed37(S.mRes)) && (S.mRes.res > 0 || S.mRes.ok === true)) {
    S.mRes._rv67 = 1; const o = rget67(); o.wins = (o.wins || 0) + 1; rset67(o); if (rvOk67()) rvPend67 = { t: Date.now(), c: 'op' } } } catch (e) {}
  return r } }
/* puan isteği sırasında aynı harekâtta teklif penceresi çıkmasın */
{ const _p = promo62; promo62 = function (ctx) { if (rvPend67 && (ctx === 'op' || ctx === 'day')) return false; return _p.apply(this, arguments) } }
/* terfi töreni bittikten sonra */
{ const _c = ceremony; ceremony = function () { const r = _c.apply(this, arguments); try { if (rvOk67()) rvPend67 = { t: Date.now(), c: 'rank' } } catch (e) {} return r } }
/* satın alma anını kaydet (satın almadan hemen sonra istemeyelim) */
{ const _g = grant33; grant33 = function () { try { const o = rget67(); o.buy = Date.now(); rset67(o) } catch (e) {} return _g.apply(this, arguments) } }
