/* Söz belgesi: tuvale çizilir; ekranda görünen, yazdırılan, PDF olarak kaydedilen ve paylaşılan aynı resimdir. */
const Belge = (() => {
  const G = 2338, Y = 1654; /* A4 yatay, 200 dpi */
  let cocuk = null;
  /* iki öğrenciyi SVG'den resme çevir */
  function cocuklar(bitince) {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("xmlns", "http://www.w3.org/2000/svg"); s.setAttribute("viewBox", "0 0 1000 260"); s.setAttribute("width", 2000); s.setAttribute("height", 520);
    s.innerHTML = `<style>.yas{opacity:0}.bas{transform-origin:0 -152px}</style><g transform="translate(80,250)">${kisi("elif")}</g><g transform="translate(920,250)">${kisi("mert")}</g>`;
    const k = s.querySelectorAll(".kisi"); durus(k[0], "el", ""); durus(k[1], "mutlu", "");
    const r = new Image(); r.onload = () => { cocuk = r; bitince(); }; r.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(s));
  }
  function ciz(tuval, b) {
    tuval.width = G; tuval.height = Y; const c = tuval.getContext("2d"), O = G / 2, BAS = '"Baloo 2","Trebuchet MS",sans-serif', GOV = 'Lexend,"Trebuchet MS",sans-serif';
    const yaz = (t, y, boy, kalin, renk = "#12333a", aile = GOV, x = O, en = G - 420) => { do { c.font = `${kalin} ${boy}px ${aile}`; boy -= 2; } while (c.measureText(t).width > en && boy > 20); c.fillStyle = renk; c.textAlign = "center"; c.fillText(t, x, y); return c.measureText(t).width; };
    c.fillStyle = "#fff"; c.fillRect(0, 0, G, Y); c.fillStyle = "#0b5f69"; c.fillRect(0, 0, G, 300); c.lineWidth = 44; c.strokeStyle = "#0b5f69"; c.strokeRect(22, 22, G - 44, Y - 44);
    c.lineWidth = 8; c.strokeStyle = "#f4bd2b"; c.strokeRect(66, 66, G - 132, Y - 132);
    yaz(b.okul, 148, 46, 500, "#fff"); yaz("Söz Belgesi", 254, 104, 800, "#fff", BAS);
    const w = yaz(b.ad || "Adın soyadın", 452, 112, 800, b.ad ? "#c9431f" : "#8aa3a7", BAS); c.fillStyle = "#f4bd2b"; c.fillRect(O - Math.max(w, 700) / 2 - 40, 488, Math.max(w, 700) + 80, 9);
    if (b.sinif) yaz(b.sinif, 556, 46, 600);
    yaz("Okulumda herkesin güvende ve saygı içinde olması için söz veriyorum:", 654, 46, 400);
    const s = b.sozler.length ? b.sozler : ["Sözlerini listeden seç"];
    s.forEach((t, i) => { const y = 780 + i * 112; c.fillStyle = "#e6f4f2"; c.beginPath(); c.rect(O - 700, y - 66, 1400, 96); c.fill(); yaz(t + ".", y, 56, 700, "#12333a", BAS, O, 1320); });
    yaz(`Geri Sar oyununda ${b.toplam} olaydan ${b.biten} tanesini çözdüm.`, 1150, 38, 400, "#47646a");
    if (cocuk) c.drawImage(cocuk, 120, 1010, G - 240, (G - 240) * .26);
    c.fillStyle = "#12333a"; for (const [x, t] of [[O - 330, "Öğrenci"], [O + 330, "Öğretmen"]]) { c.fillRect(x - 230, 1420, 460, 5); yaz(t, 1474, 38, 500, "#12333a", GOV, x, 460); }
    yaz(b.tarih, 1290, 40, 500, "#12333a");
  }
  /* tek sayfalık PDF: resmi A4 yatay sayfaya yerleştirir */
  function pdf(tuval) {
    const j = atob(tuval.toDataURL("image/jpeg", .92).split(",")[1]), r = new Uint8Array(j.length); for (let i = 0; i < j.length; i++) r[i] = j.charCodeAt(i);
    const p = [], yer = []; let n = 0; const ek = v => { const u = typeof v == "string" ? new TextEncoder().encode(v) : v; p.push(u); n += u.length; }, nesne = f => { yer.push(n); ek(`${yer.length} 0 obj\n`); f(); ek("\nendobj\n"); };
    const cizim = "q 841.89 0 0 595.28 0 0 cm /R Do Q";
    ek("%PDF-1.4\n"); nesne(() => ek("<</Type/Catalog/Pages 2 0 R>>")); nesne(() => ek("<</Type/Pages/Kids[3 0 R]/Count 1>>"));
    nesne(() => ek("<</Type/Page/Parent 2 0 R/MediaBox[0 0 841.89 595.28]/Resources<</XObject<</R 4 0 R>>>>/Contents 5 0 R>>"));
    nesne(() => { ek(`<</Type/XObject/Subtype/Image/Width ${G}/Height ${Y}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${r.length}>>stream\n`); ek(r); ek("\nendstream"); });
    nesne(() => ek(`<</Length ${cizim.length}>>stream\n${cizim}\nendstream`));
    const x = n; ek(`xref\n0 6\n0000000000 65535 f \n${yer.map(y => String(y).padStart(10, "0") + " 00000 n \n").join("")}trailer<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
    return new Blob(p, { type: "application/pdf" });
  }
  return { ciz, pdf, cocuklar };
})();
