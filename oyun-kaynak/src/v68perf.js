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
      if (android) low = true; /* v70: tüm Android'lerde (8 GB'lık Redmi'ler dahil) GPU donmalarını önlemek için */
    } catch (e) {}
  }
  window.LOWFX = low;
  const css = `.lowfx *,.lowfx *::before,.lowfx *::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
.lowfx .cflag,.lowfx .tpw-bg svg{filter:none!important}
.lowfx .tpw-bg svg{opacity:.45}
@keyframes shine{}@keyframes scan8{}@keyframes trc{}@keyframes evCrit{}@keyframes rkReady{}@keyframes prsh32{}@keyframes pt36g{}@keyframes rg49p{}@keyframes ld58{}@keyframes sh69{}@keyframes pulse69b{}@keyframes snow69{}@keyframes pulse69{}`;
  const apply = () => {
    if (!window.LOWFX) return;
    document.documentElement.classList.add('lowfx');
    if (!document.getElementById('lowfx68')) { const st = document.createElement('style'); st.id = 'lowfx68'; st.textContent = css; (document.head || document.documentElement).appendChild(st); }
  };
  apply();
  /* sonradan eklenen stiller animasyonları yeniden tanımlamasın: hafif mod stili hep en sonda kalsın */
  const last = () => { const st = document.getElementById('lowfx68'); if (st && document.head && st !== document.head.lastElementChild) document.head.appendChild(st); };
  window.addEventListener('load', last); setTimeout(last, 1500); setTimeout(last, 5000);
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
