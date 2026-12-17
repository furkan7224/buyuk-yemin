/* ============ v68: ZAYIF TELEFON MODU ============
   Google Play'de "GPU yanıt vermiyor" kaynaklı donmalar (ANR) zayıf Android telefonlarda
   görülüyor. Bu dosya zayıf cihazı algılar ve ağır grafik yükünü azaltır:
   - Cam bulanıklığı (backdrop-filter) ve blur filtreleri kapanır
   - Canvas'lar daha düşük piksel yoğunluğunda çizilir
   - 3D çatışma: kenar yumuşatma ve gölgeler kapanır, çözünürlük düşer, 30 FPS sınırı
   Güçlü telefonlarda hiçbir şey değişmez. */
(function () {
  let low = false, forced = null;
  try { forced = localStorage.getItem('by_lowfx') } catch (e) {}
  if (forced === '1') low = true;
  else if (forced !== '0') {
    try {
      const ua = navigator.userAgent || '';
      const android = /Android/i.test(ua);
      const mem = navigator.deviceMemory || 0, cores = navigator.hardwareConcurrency || 0;
      if (android && ((mem && mem <= 4) || (cores && cores <= 4))) low = true;
    } catch (e) {}
  }
  window.LOWFX = low;
  const css = `.lowfx *,.lowfx *::before,.lowfx *::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
.lowfx .cflag,.lowfx .tpw-bg svg{filter:none!important}
.lowfx .tpw-bg svg{opacity:.45}`;
  const apply = () => {
    if (!window.LOWFX) return;
    document.documentElement.classList.add('lowfx');
    if (!document.getElementById('lowfx68')) { const st = document.createElement('style'); st.id = 'lowfx68'; st.textContent = css; (document.head || document.documentElement).appendChild(st); }
  };
  apply();
  window.lowfx68 = function (on) { window.LOWFX = !!on; try { localStorage.setItem('by_lowfx', on ? '1' : '0') } catch (e) {} if (on) apply(); else { document.documentElement.classList.remove('lowfx'); const st = document.getElementById('lowfx68'); if (st) st.remove(); } };
  /* Otomatik algılama yetmezse: açılıştan sonra kare hızını ölç; Android'de sürekli
     yavaşsa zayıf moda geç (bir kez karar verilir, cihazda saklanır). */
  if (!low && forced == null && /Android/i.test(navigator.userAgent || '')) {
    let n = 0, t0 = 0, slow = 0, runs = 0;
    const tick = (t) => {
      if (document.hidden) { t0 = 0; n = 0; return requestAnimationFrame(tick); }
      if (!t0) { t0 = t; n = 0; return requestAnimationFrame(tick); }
      n++;
      if (t - t0 >= 3000) {
        const fps = n * 1000 / (t - t0); runs++;
        if (fps < 30) slow++;
        if (slow >= 2) { window.lowfx68(true); return; }
        if (runs >= 4) return;
        t0 = 0;
      }
      requestAnimationFrame(tick);
    };
    setTimeout(() => requestAnimationFrame(tick), 4000);
  }
})();
