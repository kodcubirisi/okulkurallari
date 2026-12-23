{
const $ = i => document.getElementById(i), kac = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const karistir = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const azHareket = matchMedia("(prefers-reduced-motion:reduce)").matches;
const ANAHTAR = "gerisar-1";
let hid = null, hk = 0, hOynuyor = false, biten = {}, sesAcik = true, anlatAcik = true, duzey = 1, sessiz = false, oda = 0, no = 0, adim = 0, suz = "H", secili = [];
try { const k = JSON.parse(localStorage.getItem(ANAHTAR) || "{}"); biten = k.biten || {}; sesAcik = k.ses !== false; anlatAcik = k.anlat !== false; duzey = k.duzey ?? 1; sessiz = !!k.sessiz; } catch {}
const kaydet = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify({ biten, ses: sesAcik, anlat: anlatAcik, duzey, sessiz })); } catch {} };

/* ---- ses ---- */
let ctx;
function bip(...n) {
  const kuvvet = sessiz ? 0 : duzey; if (!sesAcik || !kuvvet) return;
  try { ctx ??= new AudioContext(); ctx.resume();
    n.forEach((f, i) => { const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * .11;
      o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.16 * kuvvet, t); g.gain.exponentialRampToValueAtTime(.001, t + .2);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .22); }); } catch {}
}
const SES = { iyi: () => bip(523, 659, 784), kotu: () => bip(330, 262, 196), eksik: () => bip(392, 370), sar: () => bip(880, 740, 620, 520, 430, 350) };
const sus = Anlatim.sus;
const HOP = '<path d="M3 9v6h4l6 5V4L7 9z"/>', DAL = '<path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>', CIZ = '<path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>';
const ik = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const okuTus = (t, s = "") => `<button type="button" class="oku" data-oku="${kac(t)}" data-ses="${s}" aria-label="Sesli oku" title="Sesli oku">${ik(HOP + DAL)}</button>`;
document.querySelectorAll("[data-konus]").forEach(e => e.innerHTML = okuTus(e.dataset.konus));
document.addEventListener("click", e => { const b = e.target.closest(".oku"); if (!b) return; e.preventDefault(); if (b.classList.contains("okunuyor")) return Anlatim.durakli ? Anlatim.devam() : Anlatim.duraklat(); hDur(); Anlatim.oku([{ t: b.dataset.oku, s: b.dataset.ses, el: b }]); });
const anlat = l => anlatAcik ? Anlatim.oku(l) : Promise.resolve(true);
const DUR = '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>', OYNA = '<path d="M7 4v16l12-8z"/>';
function sesYaz() {
  const k = sessiz ? 0 : duzey, i = ik(HOP + (k ? k < .5 ? '<path d="M16 8q3 4 0 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>' : DAL : CIZ));
  Anlatim.duzeyVer(k); $("sesac").innerHTML = i + `<span>${k ? "Ses %" + Math.round(k * 100) : "Ses kapalı"}</span>`; $("sesac").setAttribute("aria-label", "Ses ayarları"); $("sesac").title = "Ses ayarları";
  $("sessiz").innerHTML = i; $("sessiz").setAttribute("aria-label", k ? "Sesi kapat" : "Sesi aç"); $("sessiz").title = k ? "Sesi kapat" : "Sesi aç";
  $("sesduzey").value = Math.round(k * 100); $("sesduzey").style.setProperty("--d", k * 100 + "%"); $("sesyuzde").textContent = "%" + Math.round(k * 100); $("anlat").checked = anlatAcik; $("ses").checked = sesAcik;
}
$("sessiz").onclick = () => { sessiz = !(sessiz || !duzey); if (!sessiz && !duzey) duzey = .5; sesYaz(); kaydet(); bip(660); };
$("sesduzey").oninput = e => { duzey = e.target.value / 100; sessiz = false; sesYaz(); };
$("sesduzey").onchange = () => { kaydet(); if (!Anlatim.calisiyor) bip(660); };
$("ses").onchange = e => { sesAcik = e.target.checked; kaydet(); bip(660); };
$("anlat").onchange = e => { anlatAcik = e.target.checked; kaydet(); if (!anlatAcik) { const h = hOynuyor; if (h) { hDur(); sus(); hOynuyor = true; hOyna(); } else sus(); } };
const panelAc = a => { $("sespanel").hidden = !a; $("sesac").setAttribute("aria-expanded", a); };
$("sesac").onclick = e => { e.stopPropagation(); panelAc($("sespanel").hidden); };
document.addEventListener("pointerdown", e => { if (!e.target.closest("#sespanel,#sesac")) panelAc(false); });
document.addEventListener("keydown", e => { if (e.key == "Escape" && !$("sespanel").hidden) { panelAc(false); $("sesac").focus(); } });
sesYaz();
/* okuma çubuğu: duraklat, devam et, bitir. Hikâyede oynatıcının kendi düğmesi aynı işi yapar. */
Anlatim.dinleyici = d => {
  document.body.classList.toggle("durakli", d.durakli); $("okucubuk").hidden = !d.calisiyor || hOynuyor;
  $("odur").innerHTML = ik(d.durakli ? OYNA : DUR); $("odur").setAttribute("aria-label", d.durakli ? "Okumaya devam et" : "Okumayı duraklat"); $("odur").title = d.durakli ? "Devam et" : "Duraklat";
  $("odurum").textContent = (d.durakli ? "Duraklatıldı" : "Okunuyor") + (d.toplam > 1 ? ` ${d.sira}/${d.toplam}` : ""); if (hid) hTus();
};
$("odur").onclick = () => Anlatim.durakli ? Anlatim.devam() : Anlatim.duraklat(); $("obitir").onclick = () => sus();
if (document.fullscreenEnabled) $("tam").onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {}); else $("tam").hidden = true;

/* ---- okul binası ---- */
let gkNo = 0; const mekan = m => { const n = ++gkNo; return MEKAN[m]().replace(/gk/g, "gk" + n); };
const toplam = ODALAR.reduce((t, o) => t + o.olay.length, 0);
function binaCiz() {
  $("odalar").innerHTML = ODALAR.map((o, i) => `<button class="oda" data-i="${i}"><svg viewBox="100 0 600 450" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${mekan(o.id)}<g style="transform:translate(400px,428px) scale(1.4)">${kisi(o.kisi)}</g></svg><span class="plaka">${o.ad}<span class="isik">${o.olay.map((_, j) => `<i class="${biten[o.id + j] ? "y" : ""}"></i>`).join("")}</span></span></button>`).join("");
  const D = ["dusun", "gul", "tut", "bagir", "tut", "tut", "dur", "el"], E = ["canta", "", "kagit", "", "kitap", "top", "", ""];
  document.querySelectorAll("#odalar .kisi").forEach((g, i) => durus(g, D[i], E[i]));
  document.querySelectorAll(".oda").forEach(b => { const o = ODALAR[b.dataset.i], n = o.olay.filter((_, j) => biten[o.id + j]).length;
    b.setAttribute("aria-label", `${o.ad}, ${o.olay.length} olaydan ${n} tanesi tamam`);
    b.onclick = () => { oda = +b.dataset.i; const ilk = o.olay.findIndex((_, j) => !biten[o.id + j]); no = Math.max(0, ilk); location.hash = "olay"; if (location.hash === "#olay") goster(); }; });
  const n = Object.keys(biten).length;
  $("ilerleme").textContent = n == toplam ? "Bütün olayları çözdün. Söz belgeni hazırlayabilirsin." : `${toplam} olaydan ${n} tanesini çözdün.`;
}
$("sifirla").onclick = () => { biten = {}; secili = []; $("bad").value = $("bsinif").value = ""; kaydet(); binaCiz(); belgeCiz(); };

/* ---- olay sahnesi ---- */
/* bir SVG ile bir balon katmanını canlı sahneye çevirir */
function sahneYap(t, balon) {
  let aktor = {};
  const bas = m => { aktor = {}; t.innerHTML = `<g class="arka">${mekan(m)}</g><g class="ek"></g>`; };
  function kur(d, ani, ek = []) {
    t.querySelector(".ek").innerHTML = ek.map(e => EK[e]).join("");
    for (const ad in d) if (!aktor[ad]) {
      t.insertAdjacentHTML("beforeend", `<g class="yer">${kisi(ad)}</g>`); const y = t.lastElementChild; aktor[ad] = y;
      y.x = ani ? d[ad][1] : (d[ad][1] > 400 ? 900 : -100); y.style.transform = `translate(${y.x}px,425px) scale(1.18)`; durus(y.firstElementChild, "dur", ""); y.getBoundingClientRect();
    }
    for (const ad in aktor) { const y = aktor[ad], v = d[ad];
      if (!v) { /* bu karede olmayan kişi yürüyerek çıkar */
        delete aktor[ad]; if (ani) { y.remove(); continue; }
        y.firstElementChild.classList.add("yurur"); y.style.transform = `translate(${y.x > 400 ? 930 : -130}px,425px) scale(1.18)`; setTimeout(() => y.remove(), 950); continue; }
      const g = y.firstElementChild;
      if (y.x != v[1] && !ani) { g.classList.remove("yurur"); g.getBoundingClientRect(); g.classList.add("yurur"); setTimeout(() => g.classList.remove("yurur"), 950); }
      y.x = v[1]; y.style.transform = `translate(${v[1]}px,425px) scale(1.18)`; durus(g, v[0] == "goster" && v[1] > 500 ? "gosterS" : v[0], v[2] || "");
    }
    const diz = Object.entries(d).filter(([, v]) => v[3]).sort((a, b) => a[1][1] - b[1][1]), ust = diz.map(([ad]) => KISI[ad].b ? 22 : 33);
    diz.forEach(([, v], i) => { if (i && ust[i] == ust[i - 1] && v[1] - diz[i - 1][1][1] < 260) ust[i - 1] -= 13; });
    balon.innerHTML = diz.map(([ad, v], i) => `<div class="balon" style="left:${Math.min(83, Math.max(17, v[1] / 8))}%;top:${ust[i]}%">${v[3]}</div>`).join("");
    /* konuşma sırası: okunurken hem balon hem ağız canlanır */
    return diz.map(([ad, v], i) => ({ t: v[3], s: KISI[ad].ses || ad, el: { classList: { add: c => { balon.children[i]?.classList.add(c); aktor[ad]?.classList.add("konusur"); }, remove: c => { balon.children[i]?.classList.remove(c); aktor[ad]?.classList.remove("konusur"); } } } }));
  }
  return { bas, kur };
}
const olaySahne = sahneYap($("tuval"), $("balonlar"));
function olayCiz() {
  const o = ODALAR[oda], e = o.olay[no]; sus();
  $("olayad").textContent = e.ad; $("olaysay").textContent = `${o.ad}, ${no + 1}. olay`;
  olaySahne.bas(o.id); secenekler(olaySahne.kur(e.b, true));
}
function secenekler(sozler, oku = true) {
  const e = ODALAR[oda].olay[no], sira = karistir(e.sec.map((_, i) => i));
  $("panel").innerHTML = `<p id="olaym">${e.m}</p><div class="sec">${sira.map(i => `<button data-s="${i}">${e.sec[i][0]}</button>`).join("")}</div><div class="tuslar"><button class="ikincil" id="dinle">${ik(HOP + DAL)} Sesli dinle</button></div>`;
  const tus = [...$("panel").querySelectorAll("[data-s]")]; tus.forEach(b => b.onclick = () => sonuc(+b.dataset.s));
  const liste = () => [{ t: e.m, el: $("olaym") }, ...sozler, ...tus.map(b => ({ t: b.textContent + ".", el: b }))];
  $("dinle").onclick = () => Anlatim.oku(liste()); if (oku) anlat(liste());
}
function sonuc(i) {
  const o = ODALAR[oda], e = o.olay[no], [, s, n, neden, d] = e.sec[i]; sus();
  const sozler = olaySahne.kur(d), iyi = s == "+", y = DUZEY[s];
  iyi ? SES.iyi() : y ? SES.kotu() : SES.eksik();
  if (iyi) { biten[o.id + no] = 1; kaydet(); }
  const madde = y && KURAL[s].find(k => k[0] == n), son = no + 1 < o.olay.length, bas = iyi ? "Doğru karar" : y ? y.ad + " gerektirir" : "Yaptırım yok ama sorun sürüyor";
  $("panel").innerHTML = `<h3 tabindex="-1" id="sbas">${bas}</h3>
  ${y ? `<div class="merdiven" aria-hidden="true">${["U", "K", "O"].map(k => `<div class="${k == s ? "v " + k : ""}">${DUZEY[k].ad}</div>`).join("")}</div>` : ""}
  <p id="sneden">${neden}</p>${madde ? `<p class="madde">Madde 55/1-${y.bent}-${n}: ${madde[1]}. <a href="#hikaye-${s.toLowerCase()}${n}">Hikâyesini izle</a></p>` : ""}
  <div class="tuslar">${iyi ? `<button id="sonraki">${son ? "Sıradaki olay" : "Okula dön"}</button><button class="ikincil" id="sar">Diğer seçimlere bak</button>` : `<button id="sar">Zamanı geri sar</button>`}<button class="ikincil" id="dinle">${ik(HOP + DAL)} Sesli dinle</button></div>`;
  $("sbas").focus({ preventScroll: true });
  $("sar").onclick = sar; if (iyi) $("sonraki").onclick = () => { if (son) { no++; olayCiz(); } else location.hash = "okul"; };
  const liste = () => [...sozler, { t: bas + ".", el: $("sbas") }, { t: neden, el: $("sneden") }];
  $("dinle").onclick = () => Anlatim.oku(liste()); setTimeout(() => { if ($("sneden")?.textContent == neden) anlat(liste()); }, 550);
}
function sar() {
  sus(); SES.sar(); const p = $("sarma"), simdi = ODALAR[oda].olay[no]; p.classList.add("a"); $("panel").querySelectorAll("button").forEach(b => b.disabled = true);
  setTimeout(() => { p.classList.remove("a"); if (ODALAR[oda].olay[no] === simdi) { secenekler(olaySahne.kur(simdi.b, true), false); } }, azHareket ? 250 : 1000);
}

/* ---- kurallar ---- */
function suzCiz() {
  const n = k => KURAL[k].length;
  $("suz").innerHTML = [["H", "Hepsi", n("U") + n("K") + n("O")], ...["U", "K", "O"].map(k => [k, DUZEY[k].ad, n(k)]), ].map(([k, a, s]) => `<button data-k="${k}" class="${k == "H" ? "" : k}" aria-pressed="${k == suz}"><b>${s}</b>${a}</button>`).join("");
  $("suz").querySelectorAll("button").forEach(b => b.onclick = () => { suz = b.dataset.k; suzCiz(); listeCiz(); });
}
const sade = s => s.toLocaleLowerCase("tr").replace(/[âîûçğıöşü]/g, c => ({ â: "a", î: "i", û: "u", ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" })[c]);
const SIRA = ["U", "K", "O"].flatMap(k => KURAL[k].map(r => k + r[0]));
/* kartın küçük resmi: hikâyenin ikinci karesi, hareketsiz; ekrana yaklaşınca çizilir */
function kucuk(id) {
  const h = HIKAYE[id], f = h[3], g = document.createElementNS("http://www.w3.org/2000/svg", "svg"); g.setAttribute("viewBox", "0 0 800 450"); g.setAttribute("aria-hidden", "true");
  const b = document.createElement("div"); const s = sahneYap(g, b); s.bas(f[3] || h[1]); s.kur(f[1], true, f[2]); return g;
}
const kartGoz = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { kartGoz.unobserve(x.target); x.target.append(kucuk(x.target.dataset.h)); } }), { rootMargin: "400px" });
function listeCiz() {
  const q = sade($("ara").value.trim()); let h = "";
  for (const k of ["U", "K", "O"]) { if (suz != "H" && suz != k) continue;
    const l = KURAL[k].filter(r => !q || sade(r[1] + " " + r[2] + " " + HIKAYE[k + r[0]][0]).includes(q)); if (!l.length) continue;
    h += `<div class="grup"><h3 class="${k}">${DUZEY[k].ad}</h3><p>${DUZEY[k].acik} ${okuTus(DUZEY[k].acik)}</p><div class="kartlar">${l.map(r => `<a class="kart" href="#hikaye-${k.toLowerCase()}${r[0]}"><span class="resim" data-h="${k + r[0]}"><i class="oynatik">${ik('<path d="M7 4v16l12-8z"/>')}</i></span><b>${HIKAYE[k + r[0]][0]}</b><span class="d">${r[1]}</span><small>Madde 55/1-${DUZEY[k].bent}-${r[0]}${r[3] ? ", yatılı okullar için" : ""}${r[4] ? ", 2026'da eklendi" : ""}</small></a>`).join("")}</div></div>`; }
  if (suz == "H") { const l = OKUL_KURALLARI.filter(r => !q || sade(r.join(" ")).includes(q));
    if (l.length) h += `<div class="grup"><h3 class="N">Günlük okul kuralları</h3><p>Örnek listedir. Okulunun kendi kurallarını öğretmenin ekler.</p>${l.map(r => `<div class="satir"><p class="d">${kac(r[0])}</p><p>${kac(r[1])}${HIKAYE[r[2]] ? ` <a href="#hikaye-${r[2].toLowerCase()}">Hikâyesini izle</a>` : ""}</p>${okuTus(r[0] + ". " + r[1])}</div>`).join("")}</div>`; }
  $("liste").innerHTML = h || "<p>Bu kelimeyle eşleşen davranış yok. Daha kısa bir kelime dene.</p>";
  document.querySelectorAll(".resim").forEach(e => kartGoz.observe(e));
}
$("ara").oninput = listeCiz;

/* ---- hikâye oynatıcı ---- */
const hs = sahneYap($("htuval"), $("hbalon")); let hMekan = "", hTur = 0, hBitti = false;
const KARE = ["Durum", "Ne oldu?", "Doğrusu"];
function hTus() { const o = hOynuyor && !Anlatim.durakli; $("hoyna").innerHTML = ik(o ? DUR : hBitti ? '<path d="M12 5V1L6 6l6 5V7a5 5 0 1 1-5 5H4a8 8 0 1 0 8-7z"/>' : OYNA); $("hoyna").setAttribute("aria-label", o ? "Duraklat" : hBitti ? "Baştan izle" : Anlatim.durakli ? "Devam et" : "Oynat"); }
function hDur() { if (hOynuyor) { hOynuyor = false; hTur++; hTus(); } }
function hikayeAc(id) {
  hid = id; hk = 0; hBitti = false; hMekan = ""; const k = id[0], r = KURAL[k].find(x => x[0] == id.slice(1));
  $("had").textContent = HIKAYE[id][0]; $("hduzey").className = "etiket " + k; $("hduzey").textContent = DUZEY[k].ad;
  $("hkural").innerHTML = `<div class="hk"><p><b>Yönetmelikte</b>${r[1]}. <small>Madde 55/1-${DUZEY[k].bent}-${r[0]}${r[3] ? ", yatılı okullar için" : ""}</small></p>${okuTus(r[1] + ".")}</div><div class="hk iyi"><p><b>Sen ne yapabilirsin?</b>${r[2]}</p>${okuTus(r[2])}</div>`;
  const i = SIRA.indexOf(id); $("honce").disabled = !i; $("hsonra").disabled = i == SIRA.length - 1; hOynuyor = true; hOyna();
}
function hKareCiz(ani) {
  const h = HIKAYE[hid], f = h[hk + 2], m = f[3] || h[1], yeni = m != hMekan; if (yeni) { hs.bas(m); hMekan = m; }
  const soz = hs.kur(f[1], ani || yeni, f[2]); $("hkare").textContent = KARE[hk]; $("hkare").className = "kare k" + hk; $("hmetin").textContent = f[0];
  $("hcubuk").querySelectorAll("i").forEach((e, i) => e.className = i < hk ? "t" : i == hk ? "s" : ""); hTus();
  return [{ t: f[0], el: $("hmetin") }, ...soz];
}
async function hOyna() {
  const tur = ++hTur, dur = Anlatim.uyku; hBitti = false;
  while (tur === hTur && hOynuyor) {
    const l = hKareCiz(hk == 0); if (hk == 2) SES.iyi();
    if (anlatAcik) { await dur(500); if (tur !== hTur) return; await Anlatim.oku(l); if (tur !== hTur) return; await dur(500); } else await dur(2200 + HIKAYE[hid][hk + 2][0].length * 55);
    if (tur !== hTur) return;
    if (hk < 2) hk++; else { hOynuyor = false; hBitti = true; hTus(); }
  }
}
function hGit(k) { if (Anlatim.durakli) hDur(); sus(); hBitti = false; hk = Math.max(0, Math.min(2, k)); if (hOynuyor) hOyna(); else hKareCiz(); }
$("hgeri").onclick = () => hGit(hk - 1); $("hileri").onclick = () => hGit(hk + 1);
$("hoyna").onclick = () => { if (hOynuyor) Anlatim.durakli ? Anlatim.devam() : Anlatim.duraklat(); else { sus(); if (hBitti) hk = 0; hOynuyor = true; hOyna(); } };
const hKomsu = y => { const s = SIRA[SIRA.indexOf(hid) + y]; if (s) location.hash = "hikaye-" + s.toLowerCase(); };
$("honce").onclick = () => hKomsu(-1); $("hsonra").onclick = () => hKomsu(1);
addEventListener("keydown", e => { if ($("b-hikaye").hidden || /INPUT|BUTTON|A/.test(e.target.tagName) && e.key == " ") return; if (e.key == "ArrowRight") hGit(hk + 1); else if (e.key == "ArrowLeft") hGit(hk - 1); else if (e.key == " ") { e.preventDefault(); $("hoyna").click(); } });

/* ---- süreç ---- */
const DX = [90, 245, 400, 555, 710];
$("yolsvg").innerHTML = `<path d="M0 0h800v300H0z" fill="#fbf3df"/><path d="M0 150h800v110H0z" fill="#3fa7a5"/><path d="M0 146h800v8H0z" fill="#1f7678"/><path d="M0 252h800v48H0z" fill="#d9b98c"/>` +
  DX.map((x, i) => `<g transform="translate(${x},0)"><path d="M-52 66h104v190h-104z" fill="#7d5129"/><path class="kapi" d="M-44 74h88v182h-88z" fill="#b87a42"/><circle cx="32" cy="170" r="5" fill="#f2d06b"/><path d="M-66 14h132v44h-132z" fill="${["#f4bd2b", "#f4bd2b", "#f4bd2b", "#ef7d32", "#c22a42"][i]}"/><text text-anchor="middle" font-size="16" font-weight="600" fill="${i == 4 ? "#fff" : "#2b2100"}">${[["Sözlü", "uyarma"], ["Öğrenci", "sözleşmesi"], ["Veli", "görüşmesi"], ["Değerlendirme", "kurulu"], ["Karar"]][i].map((t, j, a) => `<tspan x="0" y="${a.length > 1 ? 32 + j * 18 : 42}">${t}</tspan>`).join("")}</text></g>`).join("") + `<g class="yer" id="yuruyen">${kisi("mert")}</g>`;
function adimCiz(duzeldi, oku) {
  const y = $("yuruyen"), g = y.firstElementChild; y.style.transform = `translate(${DX[adim]}px,278px) scale(.82)`;
  g.classList.remove("yurur"); g.getBoundingClientRect(); g.classList.add("yurur");
  durus(g, duzeldi ? "mutlu" : ["dur", "yaz", "dusun", "uzgun", "uzgun"][adim], "");
  document.querySelectorAll("#yolsvg .kapi").forEach((k, i) => k.setAttribute("fill", i == adim ? "#ffe9b0" : "#b87a42"));
  $("adad").textContent = duzeldi ? "Süreç burada biter" : SUREC[adim][0];
  $("admetin").textContent = duzeldi ? "Olumsuz davranış sürmediği için sonraki adıma geçilmez. Ne kadar erken düzeltirsen o kadar kolay." : SUREC[adim][1];
  $("ilerle").textContent = duzeldi || adim == 4 ? "Baştan başla" : "Davranış sürerse"; $("duzelt").hidden = !!duzeldi || adim > 2; bitti = duzeldi || adim == 4;
  const m = duzeldi ? "Süreç burada biter. " + $("admetin").textContent : SUREC[adim].join(". "); $("adses").innerHTML = okuTus(m); if (oku) anlat([{ t: m, el: $("admetin") }]);
}
let bitti = false;
$("ilerle").onclick = () => { adim = bitti ? 0 : adim + 1; bip(400 - adim * 40); adimCiz(false, true); };
$("duzelt").onclick = () => { SES.iyi(); adimCiz(true, true); };
$("bilgi").innerHTML = BILGI.map(b => `<div><dt>${b[0]} ${okuTus(b[0] + ". " + b[1])}</dt><dd>${b[1]}</dd></div>`).join("");

/* ---- yarış ---- */
let y = null, sayac;
const CEV = [["N", "Yaptırım yok"], ["U", "Uyarma"], ["K", "Kınama"], ["O", "Okul değiştirme"]];
function yarisAc() {
  clearInterval(sayac); sus(); y = null;
  $("yarisalan").innerHTML = `<div class="tanit"><div><h2>Hangi basamak?</h2><p>Ekrana bir davranış gelir. Karşılığını ${AYAR.soruSuresi} saniyede bul. Hızlı cevap daha çok puan getirir. Doğru davranışlar da araya karışır, dikkat et.</p><div class="kur"><button data-t="1">Tek başıma</button><button data-t="2">İki takım</button></div></div><svg viewBox="0 0 800 450" aria-hidden="true">${MEKAN.sinif()}<g style="transform:translate(290px,425px) scale(1.18)">${kisi("ece")}</g><g style="transform:translate(470px,425px) scale(1.18)">${kisi("kerem")}</g></svg></div>`;
  const k = $("yarisalan").querySelectorAll(".kisi"); durus(k[0], "el", ""); durus(k[1], "mutlu", "");
  $("yarisalan").querySelectorAll("[data-t]").forEach(b => b.onclick = () => { const n = +b.dataset.t; y = { n, p: Array(n).fill(0), d: Array(n).fill(0), i: 0, s: karistir(YARIS).slice(0, AYAR.soruSayisi) }; soru(); });
}
const puanlar = s => `<div class="puan">${y.p.map((p, i) => `<div class="${y.n > 1 && i === s ? "s" : ""}">${y.n > 1 ? ["Turuncu takım", "Mavi takım"][i] : "Puanın"}<b>${p}</b></div>`).join("")}<div>Soru<b>${Math.min(y.i + 1, y.s.length)}/${y.s.length}</b></div></div>`;
function soru() {
  clearInterval(sayac); const s = y.s[y.i], t = y.i % y.n; let kalan = AYAR.soruSuresi, son = performance.now();
  $("yarisalan").innerHTML = puanlar(t) + `<div class="sure"><i id="sr" style="width:100%"></i></div><div class="soru" id="soru">${s[0]}</div><div class="cev">${CEV.map(c => `<button class="${c[0]}" data-c="${c[0]}">${c[1]}</button>`).join("")}</div><div class="tepki" id="tepki" aria-live="polite">${y.n > 1 ? `<p><b>Sıra ${["turuncu", "mavi"][t]} takımda.</b></p>` : ""}</div>`;
  anlat([{ t: s[0] + ".", el: $("soru") }]);
  const cevap = c => { clearInterval(sayac); const ok = c == s[1]; if (ok) { y.p[t] += 50 + Math.round(50 * kalan / AYAR.soruSuresi); y.d[t]++; SES.iyi(); } else SES.kotu();
    const m = s[1] != "N" && KURAL[s[1]].find(k => k[0] == s[2]), pd = document.querySelectorAll("#yarisalan .puan b")[t]; pd.textContent = y.p[t];
    $("yarisalan").querySelectorAll("[data-c]").forEach(b => { b.disabled = true; if (b.dataset.c == s[1]) b.classList.add("dogru"); });
    $("tepki").innerHTML = `<p><b>${ok ? "Doğru." : c ? "Bu değil." : "Süre doldu."}</b> ${m ? `Yönetmelikte: ${m[1]}. Doğrusu: ${m[2]}` : "Bu doğru bir davranış, yaptırım gerektirmez."}</p><button id="dev">${y.i + 1 < y.s.length ? "Sıradaki" : "Sonuçlar"}</button>`;
    anlat([{ t: ok ? "Doğru." : c ? "Bu değil." : "Süre doldu!" }, { t: m ? m[2] : "Bu doğru bir davranış, yaptırım gerektirmez." }]);
    $("dev").onclick = () => { sus(); y.i++; y.i < y.s.length ? soru() : yarisSon(); }; $("dev").focus({ preventScroll: true }); };
  $("yarisalan").querySelectorAll("[data-c]").forEach(b => b.onclick = () => cevap(b.dataset.c));
  sayac = setInterval(() => { const n = performance.now(); if (!document.hidden && !$("b-yaris").hidden) kalan -= (n - son) / 1000; son = n; const e = $("sr"); if (e) e.style.width = Math.max(0, kalan / AYAR.soruSuresi * 100) + "%"; if (kalan <= 0) cevap(null); }, 250);
}
function yarisSon() {
  const [a, b] = y.p, bas = y.n > 1 ? (a == b ? "Berabere bitti" : (a > b ? "Turuncu" : "Mavi") + " takım kazandı") : `${y.s.length} sorudan ${y.d[0]} doğru`;
  $("yarisalan").innerHTML = `<h2>${bas}</h2>` + puanlar(-1) + `<p>Karıştırdığın davranışlara Kurallar bölümünden tekrar bak.</p><div class="kur"><button id="tekrar">Yeniden oyna</button></div>`; $("tekrar").onclick = yarisAc; SES.iyi();
}

/* ---- belge ---- */
$("sozler").innerHTML = SOZLER.map((s, i) => `<label><input type="checkbox" id="soz${i}">${s}</label>`).join("");
SOZLER.forEach((_, i) => $("soz" + i).onchange = e => { e.target.checked ? secili.push(i) : secili = secili.filter(x => x != i); belgeCiz(); });
function belgeCiz() {
  SOZLER.forEach((_, i) => { const c = $("soz" + i); c.checked = secili.includes(i); c.disabled = secili.length >= 3 && !c.checked; });
  $("bsay").textContent = secili.length; const n = Object.keys(biten).length;
  const b = { okul: AYAR.okulAdi, ad: $("bad").value.trim(), sinif: $("bsinif").value.trim(), sozler: secili.map(i => SOZLER[i]), toplam, biten: n, tarih: new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) };
  $("belgekart").setAttribute("aria-label", `Söz belgesi. ${b.ad} ${b.sinif}. ${b.sozler.join(". ")}`); Belge.ciz($("belgekart"), b); return b;
}
$("bad").oninput = $("bsinif").oninput = () => { $("bmesaj").textContent = ""; belgeCiz(); }; $("bform").onsubmit = e => e.preventDefault();
Belge.cocuklar(belgeCiz); document.fonts?.load('800 60px "Baloo 2"').then(() => document.fonts.load("500 40px Lexend")).then(belgeCiz, () => {});
/* Claude içinde açıldığında kaydetme izni bu yoldan gelir; GitHub'da normal indirme kullanılır */
const icerde = self !== top; let claudeIndir = null; window.claude?.use?.("downloads").then(d => claudeIndir = d, () => {});
const mesaj = m => $("bmesaj").innerHTML = m;
function belgeDosya() {
  const b = belgeCiz(); if (!b.ad) { mesaj("Önce adını yaz."); $("bad").focus(); return null; } if (!b.sozler.length) { mesaj("Önce en az bir söz seç."); return null; }
  return new File([Belge.pdf($("belgekart"))], `Soz Belgesi - ${b.ad.replace(/[^\p{L}\p{N} ]/gu, "").trim() || "Ogrenci"}.pdf`, { type: "application/pdf" });
}
async function belgeKaydet(f) {
  if (icerde) { if (!claudeIndir) return "yok"; try { await claudeIndir.save({ filename: f.name, data: f }); return "tamam"; } catch { return "iptal"; } }
  const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return "tamam";
}
const KAYIT = { tamam: "PDF kaydedildi. İndirilenler klasörüne bak.", iptal: "Kaydetme tamamlanmadı. Yeniden deneyebilirsin.", yok: "Dosya kaydetme burada kullanılamıyor. Uygulamayı kendi adresinden açınca çalışır." };
$("pdfkaydet").onclick = async () => { const f = belgeDosya(); if (f) mesaj(KAYIT[await belgeKaydet(f)]); };
$("paylas").onclick = async () => {
  const f = belgeDosya(); if (!f) return;
  if (!icerde && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f], title: "Söz Belgesi" }); mesaj("Paylaşım penceresi tamamlandı."); return; } catch (e) { if (e.name == "AbortError") return mesaj("Paylaşmaktan vazgeçtin."); } }
  const d = await belgeKaydet(f);
  mesaj(d == "tamam" ? 'Bu ekran dosyayı doğrudan gönderemiyor. PDF kaydedildi: <a href="https://web.whatsapp.com/" target="_blank" rel="noopener">WhatsApp\'ı aç</a>, sohbette ataç simgesinden bu dosyayı ekle.' : KAYIT[d]);
};
if (icerde) $("yazdir").hidden = true; else $("yazdir").onclick = () => print();

/* ---- gezinme ---- */
const BOL = ["okul", "olay", "kurallar", "hikaye", "surec", "yaris", "belge"];
let onceki, listeY = 0, kaydirma = 0; addEventListener("scroll", () => { if (!$("b-kurallar").hidden) kaydirma = scrollY; }, { passive: true });
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
function goster() {
  let h = location.hash.slice(1); const hm = /^hikaye-([uko])(\d+)$/.exec(h), id = hm && hm[1].toUpperCase() + hm[2]; h = HIKAYE[id] ? "hikaye" : BOL.includes(h) ? h : "okul"; hDur(); sus();
  BOL.forEach(b => $("b-" + b).hidden = b != h);
  document.querySelectorAll("nav a").forEach(a => a.getAttribute("href") == "#" + (h == "olay" ? "okul" : h == "hikaye" ? "kurallar" : h) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  if (h == "okul") binaCiz(); if (h == "olay") olayCiz(); if (h == "surec") adimCiz(); if (h == "belge") belgeCiz(); if (h == "yaris" && !y) yarisAc();
  if (h == "hikaye") hikayeAc(id);
  /* listeye dönünce kaldığın yerden devam et */
  if (onceki == "kurallar" && h != "kurallar") listeY = kaydirma;
  if (onceki && onceki != h) scrollTo(0, onceki == "hikaye" && h == "kurallar" ? listeY : 0); onceki = h;
}
addEventListener("hashchange", goster);
function basla(d) {
  if (d?.g) { ({ oda, no, adim, suz, secili } = d.g); $("bad").value = d.g.ad; $("bsinif").value = d.g.sn; $("ara").value = d.g.ara; }
  suzCiz(); listeCiz(); belgeCiz(); goster();
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ g: { oda, no, adim, suz, secili, ad: $("bad").value, sn: $("bsinif").value, ara: $("ara").value } }));
hot?.ready ? hot.ready(basla) : basla(hot?.data);
}
