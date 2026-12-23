/* Ahenk anlatımı: ses/ klasöründeki önceden üretilmiş kayıtları çalar.
   Kaydı olmayan bir metin (örneğin sizin eklediğiniz okul kuralı) cihazın Türkçe sesiyle okunur.
   Duraklat / devam et, cümlenin ortasında bile kaldığı yerden sürer. */
const Anlatim = (() => {
  const paket = {}, cal = new Audio(); let jeton = 0, acik = null, bekleyen = null, duzey = 1, kazanc = null, actx = null;
  let durakli = false, kapi = null, kapiAc = null, calisiyor = false, sira = 0, toplam = 0, kayitli = false, haber = () => {};
  const bildir = () => haber({ calisiyor, durakli, sira, toplam });
  const ozet = s => { let x = 2166136261; for (const c of s) { x ^= c.codePointAt(0); x = Math.imul(x, 16777619); } return (x >>> 0).toString(36); };
  const kayit = (t, s) => (window.SES_DIZIN || {})[ozet((s || "") + "|" + t)];
  function yukle(p) {
    return paket[p] ??= new Promise((ok, hata) => {
      const e = document.createElement("script"); e.src = `ses/${p}.js`;
      e.onload = () => { const b = atob(window.SES_PAKET[p]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); delete window.SES_PAKET[p]; ok(u); };
      e.onerror = () => { delete paket[p]; hata(new Error(p)); }; document.head.append(e);
    });
  }
  /* iPhone ve iPad'de audio.volume değişmez; orada ses düzeyi Web Audio ile ayarlanır */
  function duzeyVer(d) {
    duzey = d; cal.muted = d === 0; cal.volume = d;
    if (Math.abs(cal.volume - d) > .01 && !kazanc && d < 1) try { actx = new AudioContext(); kazanc = actx.createGain(); actx.createMediaElementSource(cal).connect(kazanc).connect(actx.destination); } catch {}
    if (kazanc) { kazanc.gain.value = d; actx.resume(); }
  }
  async function cihaz(t, j) {
    do { /* cihaz sesi güvenilir biçimde duraklamaz: devam edince cümleyi baştan okur */
      if (durakli) await kapi; if (j !== jeton) return;
      await new Promise(son => { const sure = setTimeout(son, 1500 + t.length * 95), bit = () => { clearTimeout(sure); son(); }; bekleyen = bit;
        try { const u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices().find(v => v.lang.startsWith("tr")); u.lang = "tr-TR"; if (v) u.voice = v; u.volume = duzey; u.onend = u.onerror = bit; speechSynthesis.speak(u); } catch {} });
    } while (durakli && j === jeton);
  }
  async function tek(t, s, j) {
    kayitli = false; const k = kayit(t, s); if (!k) return cihaz(t, j);
    let b; try { b = await yukle(k[0]); } catch { return cihaz(t, j); }
    if (durakli) await kapi; if (j !== jeton) return;
    if (acik) URL.revokeObjectURL(acik);
    cal.src = acik = URL.createObjectURL(new Blob([b.subarray(k[1], k[1] + k[2])], { type: "audio/mpeg" })); kayitli = true; actx?.resume();
    await new Promise(son => { bekleyen = son; cal.onended = cal.onerror = son; cal.play().catch(e => { if (e.name != "AbortError") setTimeout(son, 1200); }); });
    kayitli = false;
  }
  function duraklat() { if (durakli) return; durakli = true; kapi = new Promise(r => kapiAc = r); if (kayitli) cal.pause(); else { try { speechSynthesis.cancel(); } catch {} } bildir(); }
  function devam() { if (!durakli) return; durakli = false; kapiAc(); if (kayitli) cal.play().catch(() => {}); bildir(); }
  function sus() { jeton++; calisiyor = false; kayitli = false; if (durakli) { durakli = false; kapiAc(); } cal.pause(); cal.onended = cal.onerror = null; try { speechSynthesis.cancel(); } catch {} const b = bekleyen; bekleyen = null; b?.(); document.querySelectorAll(".okunuyor").forEach(e => e.classList.remove("okunuyor")); bildir(); }
  /* duraklatmaya uyan bekleme */
  async function uyku(ms) { let k = ms; while (k > 0) { if (durakli) await kapi; const d = Math.min(k, 100); await new Promise(r => setTimeout(r, d)); k -= d; } if (durakli) await kapi; }
  /* liste: [{t: metin, s: ses, el: vurgulanacak öğe}]  -> tamamı okunduysa true */
  async function oku(liste) {
    sus(); const j = jeton; calisiyor = true; toplam = liste.length; sira = 0;
    for (const m of liste) { sira++; bildir(); m.el?.classList.add("okunuyor"); await tek(m.t, m.s, j); m.el?.classList.remove("okunuyor"); if (j !== jeton) return false; await uyku(160); if (j !== jeton) return false; }
    calisiyor = false; bildir(); return true;
  }
  return { oku, sus, duraklat, devam, uyku, duzeyVer, get durakli() { return durakli; }, get calisiyor() { return calisiyor; }, set dinleyici(f) { haber = f; } };
})();
