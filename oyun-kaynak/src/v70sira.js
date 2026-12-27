/* ============ v70: ÇEVRİMİÇİ SIRALAMA (liderlik tablosu) ============
   Sunucu: gulerstudio.dev/api/sira (sira.js). Kişisel bilgi yok: rastgele cihaz kimliği,
   oyuncunun seçtiği görünen ad, ülke, kazanılmış rütbe, puan ve gün sayısı.
   - Puan = kazanılmış rütbe × 1000 + o rütbedeki tecrübe ilerlemesi (0–999).
     Mareşalde: zaferler ve devlet kademesi.
   - Yalnızca oynayarak kazanılan rütbeler sayılır: doğal terfi ve Terfi Emri (+1).
     Premium "istediğin rütbeden başla / rütbeye geç" sıralamada puan getirmez.
   - Oyuncu katılmadan hiçbir şey gönderilmez. İstediği an adını değiştirir ya da çıkar.
   - Uygunsuz adlar sunucuda süzülür; 3 farklı oyuncu bildirirse ad gizlenir. */
const SR70 = { api: 'https://gulerstudio.dev/api/sira', key: 'by_sira', minGap: 120e3 };
const SRG70 = [6, 6, 6, 7, 7, 7, 7, 7, 8, 8, 8, 9, 9, 9, 10, 10, 10, 10, 0];
const SRDATA70 = { w: null, n: null, at: { w: 0, n: 0 }, load: false, err: false };

/* ---- dil ---- */
const SRT70 = {
  title: ['Sıralama', 'Leaderboard', 'ランキング', 'Clasificación', 'Classement', 'Rangliste'],
  online: ['Çevrimiçi sıralama', 'Online leaderboard', 'オンラインランキング', 'Clasificación en línea', 'Classement en ligne', 'Online-Rangliste'],
  sub: ['Askerî liyakat', 'Military merit', '軍功', 'Mérito militar', 'Mérite militaire', 'Militärische Verdienste'],
  menuSub: ['Dünyanın en iyi askerleri arasında yerini gör', 'See where you stand among the best soldiers', '世界のトップ兵士の中での順位を見る', 'Mira tu puesto entre los mejores soldados', 'Vois ta place parmi les meilleurs soldats', 'Sieh, wo du unter den besten Soldaten stehst'],
  world: ['Dünya', 'World', '世界', 'Mundo', 'Monde', 'Welt'],
  you: ['Sen', 'You', 'あなた', 'Tú', 'Toi', 'Du'],
  soldiers: ['asker', 'soldiers', '人', 'soldados', 'soldats', 'Soldaten'],
  pts: ['puan', 'pts', 'pt', 'pts', 'pts', 'Pkt.'],
  day: ['Gün', 'Day', '日目', 'Día', 'Jour', 'Tag'],
  join: ['Sıralamaya katıl', 'Join the leaderboard', 'ランキングに参加', 'Únete a la clasificación', 'Rejoins le classement', 'Der Rangliste beitreten'],
  joinSub: ['Yerini gör, en iyilerle yarış', 'See your rank, compete with the best', '順位を確認して頂点を目指そう', 'Mira tu puesto y compite con los mejores', 'Vois ton rang et affronte les meilleurs', 'Sieh deinen Rang und miss dich mit den Besten'],
  nameLbl: ['Sıralamada görünecek adın', 'Name shown on the leaderboard', 'ランキングに表示される名前', 'Nombre visible en la clasificación', 'Nom affiché dans le classement', 'Name in der Rangliste'],
  joinBtn: ['Katıl', 'Join', '参加する', 'Unirme', 'Rejoindre', 'Beitreten'],
  save: ['Kaydet', 'Save', '保存', 'Guardar', 'Enregistrer', 'Speichern'],
  cancel: ['Vazgeç', 'Cancel', 'キャンセル', 'Cancelar', 'Annuler', 'Abbrechen'],
  privacy: ['Adın, ülken, rütben ve puanın herkese görünür. İstediğin zaman adını değiştirebilir ya da sıralamadan çıkabilirsin.', 'Your name, country, rank and score are visible to everyone. You can change your name or leave the leaderboard at any time.', '名前・国・階級・スコアは全員に表示されます。名前の変更やランキングからの退出はいつでもできます。', 'Tu nombre, país, rango y puntuación son visibles para todos. Puedes cambiar tu nombre o salir de la clasificación cuando quieras.', 'Ton nom, ton pays, ton grade et ton score sont visibles par tous. Tu peux changer de nom ou quitter le classement à tout moment.', 'Dein Name, Land, Rang und Punktestand sind für alle sichtbar. Du kannst deinen Namen jederzeit ändern oder die Rangliste verlassen.'],
  loading: ['Yükleniyor…', 'Loading…', '読み込み中…', 'Cargando…', 'Chargement…', 'Wird geladen…'],
  err: ['Sıralamaya bağlanılamadı. İnternet bağlantını kontrol et.', 'Couldn’t reach the leaderboard. Check your internet connection.', 'ランキングに接続できません。インターネット接続を確認してください。', 'No se pudo conectar con la clasificación. Revisa tu conexión a internet.', 'Impossible de joindre le classement. Vérifie ta connexion Internet.', 'Rangliste nicht erreichbar. Prüfe deine Internetverbindung.'],
  retry: ['Tekrar dene', 'Try again', '再試行', 'Reintentar', 'Réessayer', 'Erneut versuchen'],
  empty: ['Henüz kimse yok. İlk sen ol!', 'No one here yet. Be the first!', 'まだ誰もいません。一番乗りしよう！', 'Aún no hay nadie. ¡Sé el primero!', 'Personne pour l’instant. Sois le premier !', 'Noch niemand hier. Sei der Erste!'],
  rename: ['Adını değiştir', 'Change name', '名前を変更', 'Cambiar nombre', 'Changer de nom', 'Namen ändern'],
  leave: ['Sıralamadan çık', 'Leave leaderboard', 'ランキングから退出', 'Salir de la clasificación', 'Quitter le classement', 'Rangliste verlassen'],
  leaveQ: ['Sıralamadan çıkılsın mı?', 'Leave the leaderboard?', 'ランキングから退出しますか？', '¿Salir de la clasificación?', 'Quitter le classement ?', 'Rangliste verlassen?'],
  leaveB: ['Kaydın ve adın listeden silinir. Daha sonra yeniden katılabilirsin.', 'Your entry and name are removed from the list. You can join again later.', '記録と名前がリストから削除されます。後で再参加できます。', 'Tu registro y tu nombre se borran de la lista. Puedes volver a unirte más tarde.', 'Ton entrée et ton nom sont retirés de la liste. Tu pourras revenir plus tard.', 'Dein Eintrag und Name werden gelöscht. Du kannst später wieder beitreten.'],
  left: ['Sıralamadan çıktın.', 'You left the leaderboard.', 'ランキングから退出しました。', 'Has salido de la clasificación.', 'Tu as quitté le classement.', 'Du hast die Rangliste verlassen.'],
  report: ['Bildir', 'Report', '報告', 'Denunciar', 'Signaler', 'Melden'],
  reportQ: ['Bu ad uygunsuz mu?', 'Is this name inappropriate?', 'この名前は不適切ですか？', '¿Este nombre es inapropiado?', 'Ce nom est-il inapproprié ?', 'Ist dieser Name unangemessen?'],
  reportB: ['Birkaç oyuncu bildirirse ad listede gizlenir.', 'If several players report it, the name is hidden from the list.', '複数のプレイヤーが報告すると、名前は非表示になります。', 'Si varios jugadores lo denuncian, el nombre se oculta.', 'Si plusieurs joueurs le signalent, le nom est masqué.', 'Melden es mehrere Spieler, wird der Name ausgeblendet.'],
  reported: ['Bildirildi. Teşekkürler.', 'Reported. Thank you.', '報告しました。ありがとうございます。', 'Denunciado. Gracias.', 'Signalé. Merci.', 'Gemeldet. Danke.'],
  badName: ['Bu ad kullanılamaz. Başka bir ad dene.', 'This name can’t be used. Try another one.', 'この名前は使用できません。別の名前を試してください。', 'Este nombre no se puede usar. Prueba otro.', 'Ce nom ne peut pas être utilisé. Essaie un autre.', 'Dieser Name ist nicht erlaubt. Versuch einen anderen.'],
  nameRule: ['Ad 2–20 karakter olmalı; harf, rakam ve boşluk kullanabilirsin.', 'Names must be 2–20 characters: letters, numbers and spaces.', '名前は2〜20文字（文字・数字・スペース）にしてください。', 'El nombre debe tener 2–20 caracteres: letras, números y espacios.', 'Le nom doit faire 2 à 20 caractères : lettres, chiffres et espaces.', 'Der Name muss 2–20 Zeichen lang sein: Buchstaben, Zahlen, Leerzeichen.'],
  needCareer: ['Sıralamaya katılmak için önce bir kariyere başla.', 'Start a career first to join the leaderboard.', 'ランキングに参加するには、まずキャリアを始めてください。', 'Empieza una carrera para unirte a la clasificación.', 'Commence une carrière pour rejoindre le classement.', 'Starte zuerst eine Karriere, um beizutreten.'],
  rules: ['Yalnızca oynayarak kazandığın rütbeler sayılır; Premium rütbe atlaması puan getirmez. Eşit puanda daha az günde ulaşan öne geçer.', 'Only ranks earned by playing count; Premium rank jumps give no points. On equal score, the faster career ranks higher.', 'プレイで獲得した階級のみがカウントされます（プレミアムの階級ジャンプは対象外）。同点の場合は日数が少ない方が上位です。', 'Solo cuentan los rangos ganados jugando; los saltos Premium no suman. A igual puntuación, gana la carrera más rápida.', 'Seuls les grades gagnés en jouant comptent ; les sauts Premium ne rapportent rien. À score égal, la carrière la plus rapide passe devant.', 'Nur erspielte Ränge zählen; Premium-Rangsprünge bringen keine Punkte. Bei Gleichstand gewinnt die schnellere Karriere.'],
  up: ['Sıralamada yükseldin!', 'You climbed the leaderboard!', 'ランキングが上がった！', '¡Subiste en la clasificación!', 'Tu grimpes au classement !', 'Du bist aufgestiegen!'],
  joined: ['Sıralamaya katıldın!', 'You joined the leaderboard!', 'ランキングに参加しました！', '¡Te uniste a la clasificación!', 'Tu as rejoint le classement !', 'Du bist der Rangliste beigetreten!'],
  busy: ['Çok sık deneme yapıldı. Biraz sonra tekrar dene.', 'Too many attempts. Try again shortly.', '試行回数が多すぎます。しばらくしてから再試行してください。', 'Demasiados intentos. Inténtalo en un momento.', 'Trop de tentatives. Réessaie dans un instant.', 'Zu viele Versuche. Versuch es gleich nochmal.'],
};
function T70(k) { const a = SRT70[k]; if (!a) return k; const i = (typeof LIDX !== 'undefined' && typeof LANG !== 'undefined' && LIDX[LANG] != null) ? LIDX[LANG] : 0; return a[i] || a[0] }
function tr70(s) { try { return typeof trS === 'function' ? trS(s) : s } catch (e) { return s } }
function num70(n) { try { return Number(n).toLocaleString(typeof LANG !== 'undefined' ? LANG : 'tr') } catch (e) { return String(n) } }

/* ---- yerel durum ---- */
function srGet70() { try { return JSON.parse(localStorage.getItem(SR70.key) || '{}') || {} } catch (e) { return {} } }
function srSet70(o) { try { localStorage.setItem(SR70.key, JSON.stringify(o)) } catch (e) {} }
function srNewId70() {
  try { if (crypto.randomUUID) return crypto.randomUUID().toLowerCase() } catch (e) {}
  const b = new Uint8Array(16); try { crypto.getRandomValues(b) } catch (e) { for (let i = 0; i < 16; i++) b[i] = Math.random() * 256 | 0 }
  return [...b].map(x => x.toString(16).padStart(2, '0')).join('').replace(/^(.{8})(.{4})(.{4})(.{4})/, '$1-$2-$3-$4-');
}
function srId70() { const o = srGet70(); if (!o.id) { o.id = srNewId70(); srSet70(o) } return o.id }

/* Bir rütbeye en hızlı kaç günde varılır (sunucudaki hesapla aynı) */
function srMinDay70(r) { let en = 1e9; for (const b of [0, 3, 8]) { if (b > r) continue; let t = 1; for (let i = b; i < r; i++)t += SRG70[i]; en = Math.min(en, t) } return en === 1e9 ? 1 : en }

/* Kazanılmış rütbe kaydı (S.lb). Eski kayıtlarda: gün sayısı rütbeyle uyumluysa mevcut rütbe,
   değilse o gün sayısında oynayarak ulaşılabilecek en yüksek rütbe. */
function srLb70() {
  if (!S) return null;
  if (!S.lb || typeof S.lb.r !== 'number') {
    let r = S.rank || 0;
    while (r > 0 && (S.day || 1) < Math.floor(srMinDay70(r) / 2)) r--;
    S.lb = { r };
  }
  if (S.lb.r > S.rank) S.lb.r = S.rank;
  return S.lb;
}
function srScore70() {
  const lb = srLb70(); if (!lb) return null;
  const r = Math.max(0, Math.min(18, lb.r | 0));
  let p = 0;
  if (r >= 18) { const P = S.pol || {}; p = Math.max(0, Math.floor((S.wins || 0) * 25 + (P.i || 0) * 150 + Math.min(300, P.d || 0))) } // en üst rütbede sınır yok
  else if (r === S.rank) { const need = RANKS[r].xp || 1; p = Math.min(999, Math.max(0, Math.floor((S.xp || 0) / need * 1000))) }
  let rs = 'land'; try { rs = (B().rs || 'land') } catch (e) {}
  if (!/^[a-z]{2,8}$/.test(rs)) rs = 'land';
  return { r, s: r * 1000 + p, g: Math.max(1, S.day | 0), nat: S.nation, rs };
}

/* ---- ağ ---- */
async function srFetch70(path, opt) {
  const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const t = setTimeout(() => { try { ctl && ctl.abort() } catch (e) {} }, 9000);
  try {
    const r = await fetch(SR70.api + path, Object.assign({ cache: 'no-store', signal: ctl ? ctl.signal : undefined }, opt || {}));
    let j = null; try { j = await r.json() } catch (e) {}
    return { ok: r.ok, st: r.status, j: j || {} };
  } finally { clearTimeout(t) }
}
function srPost70(path, body) { return srFetch70(path, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(body) }) }

let srSending70 = null;
/* Puanı gönderir. force: aralık sınırını yok say. Dönen: sunucu yanıtı ya da null */
async function srSend70(force) {
  const o = srGet70(); if (!o.on || !o.ad || !S) return null;
  const sc = srScore70(); if (!sc) return null;
  const now = Date.now();
  if (!force) {
    if (o.last && o.last.s === sc.s && o.last.nat === sc.nat && now - (o.last.t || 0) < 6 * 3600e3) return null;
    if (o.last && now - (o.last.t || 0) < SR70.minGap && o.last.r === sc.r) return null;
  }
  if (srSending70) return srSending70;
  srSending70 = (async () => {
    try {
      let res = await srPost70('/gonder', Object.assign({ id: srId70(), tok: o.tok || undefined, ad: o.ad }, sc));
      if (res.st === 403 && res.j.hata === 'anahtar') {
        /* anahtar kaybolmuş (ör. eski veri): yeni kimlikle yeniden katıl */
        const o2 = srGet70(); o2.id = srNewId70(); delete o2.tok; srSet70(o2);
        res = await srPost70('/gonder', Object.assign({ id: o2.id, ad: o.ad }, sc));
      }
      const o3 = srGet70();
      if (res.ok && res.j.tamam) {
        if (res.j.tok) o3.tok = res.j.tok;
        o3.last = { s: sc.s, r: sc.r, nat: sc.nat, t: Date.now() };
        o3.prev = o3.me ? o3.me.sira : null;
        o3.me = { sira: res.j.sira, toplam: res.j.toplam, us: res.j.ulkeSira, ut: res.j.ulkeToplam, nat: sc.nat, s: res.j.s };
        srSet70(o3);
        return res.j;
      }
      if (res.j && res.j.hata === 'uygunsuz') { o3.bad = 1; srSet70(o3) }
      return Object.assign({ hata: 'x' }, res.j || {}, { st: res.st });
    } catch (e) { return null } finally { srSending70 = null }
  })();
  return srSending70;
}

/* Kayıt her kaydedildiğinde (birkaç saniye bekleyip) gerekirse gönder; terfide hemen */
let srTick70T = 0;
function srTick70() {
  clearTimeout(srTick70T);
  srTick70T = setTimeout(async () => {
    const o = srGet70(); if (!o.on || !S) return;
    const sc = srScore70(); if (!sc) return;
    const promoted = !o.last || sc.r > (o.last.r || 0);
    const before = o.me ? o.me.sira : null;
    const j = await srSend70(promoted);
    if (promoted && j && j.tamam && before && j.sira < before) {
      setTimeout(() => { try { if (!document.querySelector('.cer')) toast(T70('up') + ' #' + num70(j.sira) + ' (▲' + num70(before - j.sira) + ')') } catch (e) {} }, 3500);
    }
  }, 3000);
}
{ const _sv = save; save = function () { const r = _sv.apply(this, arguments); try { srTick70() } catch (e) {} return r } }

/* Kazanılmış rütbe takibi */
{ const _ng = newGame; newGame = function () {
  let start = 0; try { start = (PATHS.find(p => p.id === UI.d.path) || PATHS[0]).r } catch (e) {}
  const r = _ng.apply(this, arguments);
  try { if (S) { S.lb = { r: Math.min(start, S.rank) }; save() } } catch (e) {}
  return r } }
{ const _pc = promoCheck; promoCheck = function () {
  const before = S ? S.rank : null; const r = _pc.apply(this, arguments);
  try { if (S && before != null && S.rank === before + 1) { const lb = srLb70(); lb.r = Math.min(S.rank, lb.r + 1) } } catch (e) {}
  return r } }
if (typeof terfiNow33 === 'function') { const _tn = terfiNow33; terfiNow33 = function () {
  const before = S ? S.rank : null; const r = _tn.apply(this, arguments);
  try { if (S && before != null && S.rank === before + 1) { const lb = srLb70(); lb.r = Math.min(S.rank, lb.r + 1); save() } } catch (e) {}
  return r } }
{ const _fx = fixS; fixS = function () { const r = _fx.apply(this, arguments); try { srLb70() } catch (e) {} return r } }

/* ---- veri çekme ---- */
async function srLoad70(tab, force) {
  const now = Date.now();
  if (!force && SRDATA70[tab] && now - SRDATA70.at[tab] < 60e3) return;
  SRDATA70.load = true; SRDATA70.err = false; srRerender70();
  try {
    const o = srGet70();
    if (o.on && S) await srSend70(true);
    const nat = srNat70();
    const q = '?id=' + encodeURIComponent(srId70()) + (tab === 'n' && nat ? '&ulke=' + encodeURIComponent(nat) : '');
    const res = await srFetch70(q);
    if (!res.ok || !Array.isArray(res.j.top)) throw new Error('bad');
    SRDATA70[tab] = res.j; SRDATA70.at[tab] = Date.now();
  } catch (e) { SRDATA70.err = true }
  SRDATA70.load = false; srRerender70();
}
function srNat70() { const o = srGet70(); return (S && S.nation) || (o.me && o.me.nat) || 'TR' }
function srRerender70() {
  if (UI.scr !== 'sira70' || (typeof MO !== 'undefined' && MO)) return;
  const sc = document.getElementById('scr'); const top = sc ? sc.scrollTop : 0;
  render();
  const sc2 = document.getElementById('scr'); if (sc2) sc2.scrollTop = top;
}

/* ---- simgeler ---- */
const trophy70 = (s = 22) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path d="M7 3h10v2h3v2.5c0 2.6-1.9 4.7-4.4 5A5 5 0 0 1 13 15.7V18h3v3H8v-3h3v-2.3a5 5 0 0 1-2.6-3.2C5.9 12.2 4 10.1 4 7.5V5h3zm0 4H6v.5c0 1.3.8 2.4 2 2.9A5 5 0 0 1 7 8zm10 0v1c0 .8-.2 1.6-.5 2.4 1.2-.5 2-1.6 2-2.9V7z" fill="currentColor"/></svg>`;
const medalC70 = ['#e8c35a', '#c7ccd2', '#cf8f52'];

/* ---- görünümler ---- */
function srRowName70(e) { return `<b class="notr s70-nm">${esc(e.n)}</b>` }
function srRankTxt70(e) { try { return esc(tr70(rankName(e.r, e.nat, e.rs))) } catch (e2) { return '' } }
function srIns70(e, h) { try { return ins(Math.max(0, Math.min(18, e.r | 0)), h, '#3e4a2c') } catch (x) { return '' } }
function srFlag70(k, w) { try { return NAT[k] ? flag(k, w) : '' } catch (e) { return '' } }

function vSira70() {
  const o = srGet70(), tab = UI.s70tab === 'n' ? 'n' : 'w', D = SRDATA70[tab], nat = srNat70();
  const top = `<div class="top gut"><button class="mini" data-a="back">‹ ${esc(tr70('Geri'))}</button><div class="who notr"><b>${T70('title')}</b><span>${T70('sub')}</span></div><span class="s70-tro-h">${trophy70(26)}</span></div>`;
  const tabs = `<div class="s70-tabs notr"><button class="${tab === 'w' ? 'on' : ''}" data-a="s70tab" data-v="w">🌍 ${T70('world')}</button><button class="${tab === 'n' ? 'on' : ''}" data-a="s70tab" data-v="n">${srFlag70(nat, 20)} ${esc(tr70(NAT[nat] ? NAT[nat].n : nat))}</button></div>`;
  let body = '';
  /* katılım ya da ad değiştirme kartı */
  if (!o.on || UI.s70edit) {
    if (!S) body += `<div class="card s70-join notr"><div class="s70-jh">${trophy70(30)}<div><b>${T70('join')}</b><small>${T70('needCareer')}</small></div></div></div>`;
    else {
      const def = o.ad || String(S.name || '').trim().slice(0, 20);
      body += `<div class="card s70-join notr"><div class="s70-jh">${trophy70(30)}<div><b>${UI.s70edit ? T70('rename') : T70('join')}</b><small>${T70('joinSub')}</small></div></div>
      <label class="lbl" for="s70ad">${T70('nameLbl')}</label><input id="s70ad" type="text" maxlength="20" autocomplete="off" autocapitalize="words" value="${esc(def)}" onkeydown="if(event.key==='Enter'){event.preventDefault();A.s70join()}">
      ${UI.s70msg ? `<div class="s70-msg">${esc(UI.s70msg)}</div>` : ''}
      <p class="small muted">${T70('privacy')}</p>
      <div class="row">${UI.s70edit ? `<button class="btn ghost" data-a="s70edit" data-v="0">${T70('cancel')}</button>` : ''}<button class="btn grow" data-a="s70join" ${UI.s70busy ? 'disabled' : ''}>${UI.s70busy ? T70('loading') : (UI.s70edit ? T70('save') : T70('joinBtn'))}</button></div></div>`;
    }
  }
  if (D && D.top) {
    const L = D.top;
    if (!L.length) body += `<div class="card s70-empty notr">${trophy70(40)}<p>${T70('empty')}</p></div>`;
    else {
      const pod = [L[1], L[0], L[2]];
      body += `<div class="s70-pod notr">${pod.map((e, k) => { if (!e) return '<div class="s70-pc empty"></div>'; const pl = k === 1 ? 1 : k === 0 ? 2 : 3;
        return `<div class="s70-pc p${pl}${e.ben ? ' me' : ''}"><div class="s70-med" style="--m:${medalC70[pl - 1]}">${pl === 1 ? '<i class="s70-crown">♛</i>' : ''}${pl}</div><div class="s70-pins">${srIns70(e, pl === 1 ? 54 : 44)}</div>${srRowName70(e)}<span class="s70-pr">${srFlag70(e.nat, 16)} ${srRankTxt70(e)}</span><span class="s70-ps num">${num70(e.s)}</span><div class="s70-step">${pl}</div>${e.ben || e.n === '' ? '' : `<button class="s70-rep" data-a="s70rep" data-v="${esc(e.p)}" aria-label="${T70('report')}">⋯</button>`}</div>` }).join('')}</div>`;
      body += `<div class="s70-list notr">${L.slice(3).map((e, i) => `<div class="s70-row${e.ben ? ' me' : ''}"><span class="s70-no num">${i + 4}</span><span class="s70-ri">${srIns70(e, 30)}</span><span class="s70-who">${srRowName70(e)}<small>${srFlag70(e.nat, 14)} ${srRankTxt70(e)} · ${T70('day')} ${num70(e.g)}</small></span><span class="s70-sc num">${num70(e.s)}<small>${T70('pts')}</small></span>${e.ben ? '' : `<button class="s70-rep" data-a="s70rep" data-v="${esc(e.p)}" aria-label="${T70('report')}">⋯</button>`}</div>`).join('')}</div>`;
    }
    const me = D.ben;
    if (me) body += `<div class="s70-mine notr"><span class="s70-no num">#${num70(me.sira)}</span><span class="s70-ri">${srIns70(me, 30)}</span><span class="s70-who"><b class="s70-nm">${T70('you')} · <span class="notr">${esc(me.n)}</span></b><small>${num70(me.sira)} / ${num70(D.toplam)} ${T70('soldiers')} · ${srRankTxt70(me)}</small></span><span class="s70-sc num">${num70(me.s)}<small>${T70('pts')}</small></span></div>`;
    else if (o.on && S) { const sc = srScore70(); if (sc) body += `<div class="s70-mine notr"><span class="s70-no num">–</span><span class="s70-who"><b class="s70-nm">${T70('you')}</b><small>${num70(D.toplam)} ${T70('soldiers')}</small></span><span class="s70-sc num">${num70(sc.s)}<small>${T70('pts')}</small></span></div>` }
  }
  if (SRDATA70.load && !(D && D.top)) body += `<div class="s70-load notr"><i></i>${T70('loading')}</div>`;
  if (SRDATA70.err && !SRDATA70.load) body += `<div class="card s70-err notr"><p>${T70('err')}</p><button class="btn block" data-a="s70retry">${T70('retry')}</button></div>`;
  body += `<p class="small muted s70-rules notr">${T70('rules')}</p>`;
  if (o.on && !UI.s70edit) body += `<div class="row s70-acts notr"><button class="btn ghost grow" data-a="s70edit" data-v="1">${T70('rename')}</button><button class="btn ghost grow" data-a="s70leave">${T70('leave')}</button></div>`;
  return top + `<div class="scr plain gut s70" id="scr">${tabs}${body}</div>`;
}

/* Karargâh kartı */
function srCard70() {
  const o = srGet70(), me = o.me;
  const line = o.on && me && me.sira
    ? `<b><span class="s70c-k">${T70('world')}</span> #${num70(me.sira)}</b><small>${srFlag70(me.nat, 14)} #${num70(me.us || 0)} · ${num70(me.toplam || 0)} ${T70('soldiers')}</small>`
    : `<b>${T70('join')}</b><small>${T70('joinSub')}</small>`;
  return `<button class="card s70card notr" data-a="sira70"><span class="s70c-i">${trophy70(28)}</span><span class="s70c-t"><span class="lbl">${T70('online')}</span>${line}</span><span class="s70c-go">›</span></button>`;
}

/* ---- bağlama ---- */
{ const _r = render; render = function () {
  if (UI.scr === 'sira70') {
    const app = $('#app');
    try { applyTheme(curNat()) } catch (e) {}
    try { if (typeof fictOff === 'function') fictOff() } catch (e) {}
    try { app.innerHTML = vSira70() } catch (e) { console.error(e); UI.scr = S ? 'game' : 'title'; return _r() }
    try { app.classList.remove('camo') } catch (e) {}
    try { stopTitle() } catch (e) {}
    return;
  }
  const out = _r.apply(this, arguments);
  /* Karargâh: kartı üstteki üs görselinin hemen altına taşı (göze çarpsın) */
  try { if (UI.scr === 'game' && UI.tab === 'hq') { const c = document.querySelector('#scr .s70card'), h = document.querySelector('#scr > .hero53'); if (c && h && h.nextElementSibling !== c) h.after(c) } } catch (e) {}
  return out } }
{ const _ac = adCards; adCards = function () { let h = ''; try { h = srCard70() } catch (e) {} return h + _ac.apply(this, arguments) } }
{ const _vt = vTitleX; vTitleX = function () { const h = _vt.apply(this, arguments);
  const row = `<button class="mrow s70row notr" data-a="sira70"><span class="mi">${trophy70(22)}</span><span><b>${T70('title')}</b><small>${T70('menuSub')}</small></span><span class="chev">›</span></button>`;
  const i = h.indexOf('<button class="mrow" data-a="ledger"');
  return i >= 0 ? h.slice(0, i) + row + h.slice(i) : h.replace(/(<div class="menu">)/, '$1' + row) } }

var A70 = {
  sira70() {
    try { an33 && an33('sira_open') } catch (e) {}
    if (UI.scr !== 'sira70') UI.prev = UI.scr;
    UI.scr = 'sira70'; UI.s70edit = false; UI.s70msg = ''; UI.s70tab = UI.s70tab || 'w';
    render(); const sc = document.getElementById('scr'); if (sc) sc.scrollTop = 0;
    srLoad70(UI.s70tab, true);
  },
  s70tab(v) { UI.s70tab = v === 'n' ? 'n' : 'w'; render(); srLoad70(UI.s70tab) },
  s70retry() { srLoad70(UI.s70tab || 'w', true) },
  s70edit(v) { UI.s70edit = v === '1'; UI.s70msg = ''; render() },
  async s70join() {
    if (!S) return toast(T70('needCareer'));
    const inp = document.getElementById('s70ad');
    const ad = String(inp ? inp.value : '').normalize('NFC').replace(/\s+/g, ' ').trim();
    if (!/^[\p{L}\p{N}][\p{L}\p{N} .'_-]{0,18}[\p{L}\p{N}.]$/u.test(ad)) { UI.s70msg = T70('nameRule'); render(); return }
    const o = srGet70(); const was = { on: o.on, ad: o.ad };
    o.on = 1; o.ad = ad; delete o.bad; srSet70(o);
    UI.s70busy = true; UI.s70msg = ''; render();
    const j = await srSend70(true);
    UI.s70busy = false;
    if (j && j.tamam) {
      const first = !was.on; UI.s70edit = false; SRDATA70.at = { w: 0, n: 0 };
      try { an33 && an33(first ? 'sira_join' : 'sira_rename') } catch (e) {}
      if (first) toast(T70('joined'));
      srLoad70(UI.s70tab || 'w', true); return;
    }
    const o2 = srGet70(); o2.on = was.on; o2.ad = was.ad; srSet70(o2);
    UI.s70msg = !j ? T70('err') : j.hata === 'uygunsuz' || j.hata === 'ad' ? T70('badName') : j.st === 429 ? T70('busy') : T70('err');
    render();
  },
  s70rep(p) {
    if (!/^[0-9a-f]{12}$/.test(p || '')) return;
    pushModal({ k: T70('report'), ti: T70('reportQ'), body: `<p class="notr">${T70('reportB')}</p>`, ch: [
      { t: T70('report'), fn: () => { srPost70('/sikayet', { id: srId70(), hedef: p }).catch(() => {}); setTimeout(() => toast(T70('reported')), 300) } },
      { t: T70('cancel'), fn: () => {} }] });
  },
  s70leave() {
    pushModal({ k: T70('title'), ti: T70('leaveQ'), body: `<p class="notr">${T70('leaveB')}</p>`, ch: [
      { t: T70('leave'), fn: () => {
        const o = srGet70(); const id = srId70(), tok = o.tok;
        srPost70('/sil', { id, tok }).catch(() => {});
        srSet70({ id: srNewId70() }); SRDATA70.w = SRDATA70.n = null; SRDATA70.at = { w: 0, n: 0 };
        try { an33 && an33('sira_leave') } catch (e) {}
        setTimeout(() => { toast(T70('left')); srLoad70(UI.s70tab || 'w', true) }, 200) } },
      { t: T70('cancel'), fn: () => {} }] });
  },
};

/* ---- görünüm ---- */
(function () { const st = document.createElement('style'); st.textContent = `
.s70card{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:12px;width:100%;text-align:left!important;padding:12px 14px;border-radius:16px;color:var(--fg);
 background:linear-gradient(115deg,color-mix(in srgb,#e8c35a 26%,var(--panel)) 0%,var(--panel) 58%,color-mix(in srgb,#e8c35a 12%,var(--panel)) 100%);
 border:1px solid color-mix(in srgb,#e8c35a 55%,var(--line));box-shadow:0 8px 22px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,235,170,.18);position:relative;overflow:hidden}
.s70card::after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,240,190,.22),transparent);transform:skewX(-18deg);animation:s70sh 1.6s .35s ease-out 1 both}
@keyframes s70sh{to{left:130%}}
.s70c-i{width:46px;height:46px;border-radius:13px;display:grid;place-items:center;flex:none;color:#2a2008;background:radial-gradient(circle at 35% 30%,#fff1b8,#e8c35a 45%,#a9802a);box-shadow:0 0 0 2px rgba(0,0,0,.25),0 0 16px rgba(232,195,90,.35)}
.s70c-t{display:flex;flex-direction:column;align-items:flex-start;gap:2px;flex:1;min-width:0}
.s70c-t .lbl{color:#e8c35a}
.s70c-t b{font:800 21px/1.05 var(--font-c);letter-spacing:.04em;text-transform:uppercase}
.s70c-k{color:var(--muted);font-weight:700;font-size:15px;margin-right:2px}
.s70c-t small{color:var(--muted);font-size:12.5px;display:flex;align-items:center;gap:5px}
.s70c-go{font:700 26px/1 var(--font-c);color:#e8c35a}
.s70row .mi{color:#e8c35a!important;background:color-mix(in srgb,#e8c35a 22%,transparent)!important}
.s70-tro-h{color:#e8c35a;display:grid;place-items:center;margin-left:auto}
.s70{padding-bottom:calc(18px + env(safe-area-inset-bottom,0px))}
.s70-tabs{display:flex;gap:6px;background:var(--bg2);border:1px solid var(--line);border-radius:14px;padding:4px;margin:12px 0}
.s70-tabs button{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:9px 6px;border-radius:10px;font:700 15px/1 var(--font-c);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.s70-tabs button.on{background:linear-gradient(180deg,#e8c35a,#b78f33);color:#1d1606;box-shadow:0 2px 10px rgba(232,195,90,.3)}
.s70-join{display:flex;flex-direction:column;gap:9px;border-color:color-mix(in srgb,#e8c35a 45%,var(--line))}
.s70-jh{display:flex;gap:12px;align-items:center;color:#e8c35a}
.s70-jh b{display:block;color:var(--fg);font:800 20px/1.1 var(--font-c);letter-spacing:.04em;text-transform:uppercase}
.s70-jh small{color:var(--muted);font-size:13px}
.s70-join input{width:100%;box-sizing:border-box;font:600 17px/1.2 inherit;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--fg)}
.s70-msg{color:var(--red,#e0574f);font-size:13.5px;font-weight:600}
.s70-pod{display:grid;grid-template-columns:1fr 1.12fr 1fr;gap:8px;align-items:end;margin:18px 0 10px}
.s70-pc{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;min-width:0}
.s70-pc.empty{visibility:hidden}
.s70-med{position:relative;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font:800 17px/1 var(--font-c);color:#1d1606;background:radial-gradient(circle at 35% 30%,#fff,var(--m) 55%,color-mix(in srgb,var(--m) 60%,#000));box-shadow:0 2px 10px rgba(0,0,0,.4),0 0 14px color-mix(in srgb,var(--m) 45%,transparent)}
.s70-crown{position:absolute;top:-19px;left:50%;transform:translateX(-50%);font-style:normal;font-size:20px;color:#e8c35a;text-shadow:0 0 10px rgba(232,195,90,.7)}
.s70-pc.p1 .s70-med{width:42px;height:42px;font-size:21px}
.s70-pins{margin-top:2px}
.s70-nm{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:700 15px/1.15 var(--font-c);letter-spacing:.02em}
.s70-pc.p1 .s70-nm{font-size:17px}
.s70-pr{display:flex;align-items:center;justify-content:center;gap:4px;font-size:11.5px;color:var(--muted);max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.s70-ps{font:800 17px/1 var(--font-c);color:#e8c35a}
.s70-step{width:100%;margin-top:6px;border-radius:12px 12px 4px 4px;display:grid;place-items:center;font:800 26px/1 var(--font-c);color:rgba(255,255,255,.16);
 background:linear-gradient(180deg,color-mix(in srgb,var(--panel2) 85%,#e8c35a 15%),var(--panel));border:1px solid var(--line);border-bottom:none}
.s70-pc.p1 .s70-step{height:76px;background:linear-gradient(180deg,color-mix(in srgb,#e8c35a 38%,var(--panel)),var(--panel));border-color:color-mix(in srgb,#e8c35a 50%,var(--line))}
.s70-pc.p2 .s70-step{height:54px}
.s70-pc.p3 .s70-step{height:40px}
.s70-pc.me .s70-nm{color:#e8c35a}
.s70-list{display:flex;flex-direction:column;gap:6px}
.s70-row,.s70-mine{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:13px;background:var(--panel);border:1px solid var(--line);position:relative}
.s70-row.me{border-color:#e8c35a;background:color-mix(in srgb,#e8c35a 12%,var(--panel))}
.s70-no{width:30px;flex:none;text-align:center;font:800 17px/1 var(--font-c);color:var(--muted)}
.s70-ri{flex:none;display:grid;place-items:center;width:34px}
.s70-who{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.s70-who small{display:flex;align-items:center;gap:4px;font-size:11.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s70-sc{flex:none;text-align:right;font:800 17px/1 var(--font-c);color:var(--fg)}
.s70-sc small{display:block;font:600 10.5px/1.2 var(--font-c);color:var(--muted);letter-spacing:.08em;text-transform:uppercase}
.s70-rep{flex:none;width:26px;height:26px;border-radius:8px;color:var(--muted);font-size:17px;line-height:1;display:grid;place-items:center;opacity:.7}
.s70-pc .s70-rep{position:absolute;bottom:2px;right:2px;opacity:.55}
.s70-mine{position:sticky;bottom:0;margin-top:10px;z-index:2;border:1.5px solid #e8c35a;background:linear-gradient(115deg,color-mix(in srgb,#e8c35a 24%,var(--panel)),var(--panel) 70%);box-shadow:0 -6px 18px rgba(0,0,0,.45)}
.s70-mine .s70-no{color:#e8c35a;width:auto;min-width:30px}
.s70-mine .s70-nm{color:#e8c35a}
.s70-load{display:flex;align-items:center;justify-content:center;gap:10px;padding:34px 0;color:var(--muted);font-weight:600}
.s70-load i{width:18px;height:18px;border-radius:50%;border:2.5px solid var(--line);border-top-color:#e8c35a;animation:s70sp .8s linear infinite}
@keyframes s70sp{to{transform:rotate(360deg)}}
.s70-empty,.s70-err{text-align:center;color:var(--muted)}
.s70-empty svg{color:#e8c35a;opacity:.7}
.s70-rules{margin-top:14px;text-align:center}
.s70-acts{margin-top:6px}
`; document.head.appendChild(st) })();
