/* Karakterler ve mekânlar: hepsi koddan çizilen özgün SVG. */
const KISI = {
  ece:   { ten:"#f2c49b", sac:"#4a2c1d", st:"at",    ust:"#e4572e", alt:"#27466b" },
  mert:  { ten:"#e8b088", sac:"#2b1d17", st:"kisa",  ust:"#2f6fd0", alt:"#33404f" },
  elif:  { ten:"#f0c39e", sac:"#7d5ba6", st:"ortu",  ust:"#a987cf", alt:"#3d3a63" },
  kerem: { ten:"#c98d62", sac:"#1f1613", st:"kivir", ust:"#2c9b6b", alt:"#41372f" },
  zeynep:{ ten:"#f6d0ae", sac:"#a5602b", st:"uzun",  ust:"#f0a81c", alt:"#35506e" },
  ali:   { ten:"#eab98f", sac:"#5b3a22", st:"kisa",  ust:"#c43d5c", alt:"#2f3b4c" },
  ogr:   { ten:"#eebd95", sac:"#3b2a22", st:"uzun",  ust:"#22506b", alt:"#22303d", b:1.17, gz:1 },
  hoca:  { ten:"#dfa67c", sac:"#4c4a49", st:"kisa",  ust:"#56704f", alt:"#30353a", b:1.2, gz:1 }
};
/* duruş: [sol üst kol, sol ön kol, sağ üst kol, sağ ön kol, ağız, baş açısı] */
const DURUS = {
  dur:[8,-8,-8,8,"n",0], mutlu:[142,14,-142,-14,"g",0], uzgun:[4,-4,-4,4,"u",9], el:[8,-8,-140,-22,"g",-4],
  goster:[8,-8,-88,-4,"n",0], gosterS:[88,4,-8,8,"n",0], tut:[-6,-82,6,82,"n",6], bagir:[60,60,-104,-34,"a",-4], bel:[44,-92,-44,92,"u",0],
  dusun:[-14,-84,16,138,"n",6], yaz:[8,-8,-112,-22,"n",0], ver:[8,-8,-62,-30,"g",0], uzat:[8,-8,-62,-30,"n",0], sakin:[30,30,-30,-30,"n",0],
  sas:[36,118,-36,-118,"a",0], konus:[14,-20,-44,-62,"a",0], gul:[-14,-84,-8,8,"g",-5]
};
const AGIZ = { n:"M-8,12 Q0,16 8,12", g:"M-11,9 Q0,24 11,9 Z", u:"M-9,17 Q0,8 9,17", a:"M-7,12 Q0,2 7,12 Q0,24 -7,12 Z" };
const ESYA = {
  telefon:'<rect x="-8" y="-4" width="17" height="29" rx="3" fill="#1c2430"/><rect x="-5" y="-1" width="11" height="22" rx="1" fill="#8fe3ff"/>',
  kitap:'<path d="M-20,-4h38v26h-38z" fill="#b3352c"/><path d="M-16,0h30v18h-30z" fill="#d95a43"/><path d="M-1,-4v26" stroke="#7d211b" stroke-width="2"/>',
  kagit:'<path d="M-14,-6h28v34h-28z" fill="#fff" stroke="#b9c3cc"/><path d="M-9,2h18M-9,9h18M-9,16h11" stroke="#8a98a6" stroke-width="2"/>',
  kalem:'<path d="M-3,-4h6v26l-3,8l-3,-8z" fill="#f2b400"/><path d="M-3,22l3,8l3,-8z" fill="#33251a"/>',
  top:'<circle cx="0" cy="14" r="19" fill="#ef7a2e"/><path d="M-19,14h38M0,-5v38M-13,1q13,13 0,27M13,1q-13,13 0,27" fill="none" stroke="#93410f" stroke-width="2"/>',
  canta:'<path d="M-20,2q0,-10 20,-10t20,10v32h-40z" fill="#3b5ba9"/><path d="M-13,16h26v13h-26z" fill="#2c4684"/><path d="M-8,-8q8,-12 16,0" fill="none" stroke="#2c4684" stroke-width="4"/>',
  kutu:'<rect x="-19" y="0" width="38" height="16" rx="7" fill="#7b4fc4"/><path d="M-15,8h30" stroke="#d9c6ff" stroke-width="2"/>'
};
function kisi(ad, ek = "") {
  const k = KISI[ad], s = k.sac;
  const arka = { uzun:`<path d="M-37,-190Q-38,-226 0,-226T37,-190L39,-136H-39Z" fill="${s}"/>`,
    at:`<path d="M20,-206Q62,-204 50,-140Q44,-126 38,-146Q42,-176 20,-184Z" fill="${s}"/>`,
    ortu:`<path d="M-42,-184Q-42,-230 0,-230T42,-184Q42,-150 40,-128Q0,-108 -40,-128Q-42,-150 -42,-184Z" fill="${s}"/>` }[k.st] || "";
  const on = { kisa:`<path d="M-35,-180Q-40,-226 0,-225T35,-180Q30,-200 14,-202Q-14,-196 -35,-180Z" fill="${s}"/>`,
    kivir:`<g fill="${s}"><circle cx="-26" cy="-202" r="13"/><circle cx="-11" cy="-213" r="14"/><circle cx="8" cy="-214" r="14"/><circle cx="25" cy="-203" r="13"/><circle cx="32" cy="-189" r="8"/><circle cx="-33" cy="-189" r="8"/></g>`,
    uzun:`<path d="M-36,-176Q-40,-226 0,-225T36,-176Q28,-206 4,-206Q-26,-204 -36,-176Z" fill="${s}"/>`,
    at:`<path d="M-35,-180Q-39,-226 0,-225T35,-180Q20,-208 -4,-205Q-26,-200 -35,-180Z" fill="${s}"/>`,
    ortu:`<path d="M-36,-180Q-36,-222 0,-222T36,-180Q34,-150 0,-142Q-34,-150 -36,-180ZM-27,-182Q-26,-156 0,-151Q26,-156 27,-182Q25,-207 0,-207Q-25,-207 -27,-182Z" fill-rule="evenodd" fill="${s}"/><path d="M-36,-138Q0,-116 36,-138L30,-120Q0,-104 -30,-120Z" fill="${s}"/>` }[k.st];
  const bacak = (x, c) => `<g transform="translate(${x},-74)"><g class="bacak ${c}"><path d="M-10,0h20l-1,62h-17z" fill="${k.alt}"/><path d="M-10,60h19q8,3 8,14h-27z" fill="#f7f7f2"/><path d="M-10,70h27v4h-27z" fill="#56606b"/></g></g>`;
  const kol = (x, c) => `<g transform="translate(${x},-138)"><g class="ust ${c}u"><path d="M-9,-4q9,-7 18,0v38h-18z" fill="${k.ust}"/><path d="M${c=="sg"?3:-9},-4h6v38h-6z" fill="#0002"/><g transform="translate(0,32)"><g class="on ${c}o"><path d="M-7,-4h14v28h-14z" fill="${k.ten}"/><circle cy="27" r="9" fill="${k.ten}"/>${c=="sg"?'<g transform="translate(0,26)"><g class="esya"></g></g>':""}</g></g></g></g>`;
  return `<g class="kisi" data-ad="${ad}" ${ek}><ellipse cx="4" cy="3" rx="44" ry="7" fill="#0003"/><g class="boy" style="transform:scale(${k.b||1})">
  ${bacak(-13,"bs")}${bacak(13,"bg")}<g class="nefes">${arka}
  <path d="M-30,-140Q-28,-150 0,-150T30,-140L27,-68H-27Z" fill="${k.ust}"/><path d="M12,-149Q28,-148 30,-140L27,-68H14Z" fill="#0002"/>${k.forma?'<path d="M-15,-150L0,-132L15,-150L9,-154H-9Z" fill="#fff"/><path d="M-4,-134h8l3,30l-7,8l-7,-8z" fill="#b3263d"/>':""}${k.st=="ortu"?"":`<path d="M-9,-156h18v10q-9,9 -18,0z" fill="${k.ten}"/>`}
  <g class="bas"><ellipse cy="-182" rx="33" ry="33" fill="${k.ten}"/>${on}
  <g transform="translate(0,-180)"><g class="goz"><circle cx="-12" cy="0" r="4" fill="#231a16"/><circle cx="12" cy="0" r="4" fill="#231a16"/></g><path class="kas" d="M-18,-10h11M7,-10h11" stroke="${k.st=="ortu"?"#5b3a22":s}" stroke-width="3" stroke-linecap="round"/>${k.gz?'<g fill="none" stroke="#2b3138" stroke-width="2.5"><circle cx="-12" r="9"/><circle cx="12" r="9"/><path d="M-3,0h6"/></g>':""}
  <circle cx="-20" cy="9" r="5" fill="#e8694a55"/><circle cx="20" cy="9" r="5" fill="#e8694a55"/><path class="yas" d="M-14,8q-5,8 0,11q5,-3 0,-11z" fill="#5cc0f0"/><path class="agiz" d="${AGIZ.n}" fill="none" stroke="#6b2a22" stroke-width="3" stroke-linecap="round"/></g></g>
  ${kol(-27,"sl")}${kol(27,"sg")}</g></g></g>`;
}
function durus(g, ad, esya) {
  const d = DURUS[ad] || DURUS.dur, q = s => g.querySelector(s);
  [".slu",".slo",".sgu",".sgo"].forEach((s, i) => q(s).style.transform = `rotate(${d[i]}deg)`);
  q(".bas").style.transform = `rotate(${d[5]}deg)`;
  const a = q(".agiz"); a.setAttribute("d", AGIZ[d[4]]);
  a.setAttribute("fill", d[4]=="g" ? "#fff" : d[4]=="a" ? "#6b2a22" : "none");
  q(".kas").setAttribute("d", d[4]=="u" ? "M-18,-8l11,-4M7,-12l11,4" : d[4]=="a" ? "M-18,-14h11M7,-14h11" : "M-18,-10h11M7,-10h11");
  g.classList.toggle("aglar", ad=="uzgun"); g.classList.toggle("ziplar", ad=="mutlu"); g.classList.toggle("titrer", ad=="bagir" || ad=="sas");
  g.classList.toggle("sallar", ad=="el" || ad=="mutlu");
  if (esya !== undefined) q(".esya").innerHTML = esya ? `<g style="transform:rotate(${-(d[2]+d[3])}deg)">${ESYA[esya]}</g>` : "";
}
const duvar = `<path d="M0,0h800v250H0z" fill="#fbf3df"/><path d="M0,250h800v120H0z" fill="#3fa7a5"/><path d="M0,246h800v8H0z" fill="#1f7678"/><path d="M0,362h800v88H0z" fill="#d9b98c"/><path d="M0,362h800v10H0z" fill="#a9794a"/><path d="M0,410h800M160,372l-60,78M400,372v78M640,372l60,78" stroke="#c39d6b" stroke-width="2"/>`;
const gok = `<defs><linearGradient id="gk" x2="0" y2="1"><stop stop-color="#5cb8ea"/><stop offset="1" stop-color="#d5f0f7"/></linearGradient></defs><path d="M0,0h800v370H0z" fill="url(#gk)"/><g class="bulut" fill="#fff"><path d="M90,90q8,-30 40,-22q24,-28 52,0q34,-4 34,24z"/><path d="M590,62q6,-22 30,-16q20,-22 40,0q26,-2 26,18z"/></g>`;
const pencere = x => `<g transform="translate(${x},60)"><path d="M-6,-6h132v142h-132z" fill="#fff"/><path d="M0,0h120v130H0z" fill="#8ed3ee"/><path d="M0,130v-34q30,-24 60,-6t60,-10v50z" fill="#69b48a"/><path d="M60,0v130M0,60h120" stroke="#fff" stroke-width="7"/><path d="M10,50l36,-42h16l-52,60z" fill="#fff6"/></g>`;
const sira = (x, p) => `<g transform="translate(${x},318)"><path d="M12,18h10v84h-10zM128,18h10v84h-10z" fill="#4b5966"/><path d="M0,0h150v20H0z" fill="#e2a45c"/><path d="M0,14h150v6H0z" fill="#b87a36"/>${p?'<path d="M50,-3l34,-3l8,7h-36z" fill="#fff"/>':'<path d="M48,-13h44v13h-44z" fill="#d1495b"/><path d="M54,-21h36v8h-36z" fill="#2f6fd0"/>'}</g>`;
const MEKAN = {
  kapi: () => gok + `<path d="M0,120h330v250H0z" fill="#e9c9a0"/><path d="M0,250h330v120H0z" fill="#d57f5a"/><path d="M0,106h345v18H0z" fill="#a8432f"/><path d="M110,180h130v190H110z" fill="#1f7678"/><path d="M118,190h54v180h-54zM178,190h54v180h-54z" fill="#8ed3ee"/><path d="M95,150h160v28H95z" fill="#fff"/><text x="175" y="171" text-anchor="middle" font-size="20" font-weight="700" fill="#a8432f">OKUL GİRİŞİ</text><path d="M470,250h330v120H470z" fill="#6fae6a"/><path d="M470,290h330M470,340h330" stroke="#f7f7f2" stroke-width="7"/><path d="M490,262v108M550,262v108M610,262v108M670,262v108M730,262v108M790,262v108" stroke="#f7f7f2" stroke-width="9"/><path d="M0,368h800v82H0z" fill="#b9b3a7"/><path d="M0,410h800M130,370l-50,80M330,370l-20,80M530,370l20,80M720,370l50,80" stroke="#9e978a" stroke-width="2"/>`,
  sinif: () => duvar + pencere(630) + `<path d="M180,54h390v164H180z" fill="#9a6a3a"/><path d="M190,64h370v144H190z" fill="#1f5b46"/><g stroke="#e9f3ea" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"><path d="M224,100h110M224,126h80M224,152h96M400,170l50,-76l50,76z"/></g><path d="M300,218h140v7H300z" fill="#7d5129"/>` + sira(20) + sira(630),
  sinav: () => duvar + pencere(30) + `<path d="M250,64h320v130H250z" fill="#9a6a3a"/><path d="M260,74h300v110H260z" fill="#1f5b46"/><text x="410" y="126" text-anchor="middle" font-size="34" font-weight="700" fill="#eef6ee">SINAV</text><text x="410" y="160" text-anchor="middle" font-size="20" fill="#cfe3d4">Süre: 40 dakika</text>` + sira(30,1) + sira(610,1),
  koridor: () => duvar + `<g>${[0,1,2,3].map(i=>`<g transform="translate(${20+i*62},140)"><path d="M0,0h58v224H0z" fill="${i%2?"#e8b23c":"#dc6b45"}"/><path d="M48,0h10v224H48z" fill="#0002"/><path d="M14,18h26M14,28h26M14,38h26" stroke="#0004" stroke-width="3"/><circle cx="44" cy="112" r="4" fill="#fff"/></g>`).join("")}</g><path d="M330,60h170v110H330z" fill="#9a6a3a"/><path d="M338,68h154v94H338z" fill="#e7c891"/><path d="M350,78h40v50h-40z" fill="#fff"/><path d="M402,86h34v34h-34z" fill="#8ed3ee"/><path d="M446,76h36v60h-36z" fill="#f7d04a"/><path d="M600,120h120v244H600z" fill="#7d5129"/><path d="M610,130h100v234H610z" fill="#b87a42"/><path d="M632,150h56v70h-56z" fill="#cdebf5"/><circle cx="696" cy="262" r="6" fill="#f2d06b"/>`,
  kutuphane: () => duvar + `<path d="M30,40h470v322H30z" fill="#7d5129"/>${[0,1,2,3].map(r=>`<path d="M42,${52+r*78}h446v66H42z" fill="#573618"/>`+Array.from({length:21},(_,i)=>{const h=40+(i*7+r*5)%22;return `<path d="M${46+i*21},${118+r*78-h}h17v${h}h-17z" fill="${["#d1495b","#edae49","#2f8f9d","#f2e8cf","#5b6fb5","#6a994e"][(i*3+r)%6]}"/>`}).join("")).join("")}` + pencere(610) + `<path d="M590,300h190v18H590z" fill="#e2a45c"/><path d="M606,318h12v60h-12zM752,318h12v60h-12z" fill="#7d5129"/><path d="M640,284h66v16h-66z" fill="#d1495b"/><path d="M648,270h56v14h-56z" fill="#2f8f9d"/>`,
  bahce: () => gok + `<path d="M0,300q200,-60 400,-14t400,-20v110H0z" fill="#83c07b"/><path d="M0,360h800v90H0z" fill="#dd8a5c"/><path d="M0,392h800M400,360v90" stroke="#fff" stroke-width="5"/><path d="M96,190h26v176H96z" fill="#8a5a33"/><g fill="#4b9b57"><circle cx="70" cy="180" r="54"/><circle cx="148" cy="176" r="58"/><circle cx="108" cy="124" r="60"/></g><path d="M150,122a58,58 0 0 1 50,84a58,58 0 0 1 -80,24q60,-30 30,-108z" fill="#35804a"/><path d="M700,120h12v250h-12z" fill="#66727e"/><path d="M640,70h110v84H640z" fill="#fff" stroke="#d1495b" stroke-width="6"/><path d="M676,112h36v26h-36z" fill="none" stroke="#d1495b" stroke-width="4"/><path d="M664,154h58" stroke="#ef7a2e" stroke-width="7"/><path d="M668,158l8,34h34l8,-34M682,158l4,34M704,158l-4,34" stroke="#fff" stroke-width="3" fill="none"/>`,
  toren: () => gok + `<path d="M330,130h470v240H330z" fill="#e9c9a0"/><path d="M330,290h470v80H330z" fill="#d57f5a"/><path d="M318,114h482v20H318z" fill="#a8432f"/>${[0,1,2,3].map(i=>`<path d="M${362+i*110},164h70v84h-70z" fill="#fff"/><path d="M${369+i*110},171h56v70h-56z" fill="#7cc4e4"/><path d="M${376+i*110},218l30,-42h14l-44,60z" fill="#fff6"/>`).join("")}<path d="M150,40h9v330h-9z" fill="#eef1f3"/><g class="bayrak"><path d="M159,48q45,-12 80,2t60,0v84q-28,12 -60,0t-80,2z" fill="#d6122f"/><circle cx="212" cy="91" r="22" fill="#fff"/><circle cx="218" cy="91" r="17.500" fill="#d6122f"/><path d="M233,91l15,-5l-9,13v-16l9,13z" fill="#fff"/></g><path d="M0,368h800v82H0z" fill="#b9b3a7"/><path d="M0,410h800M200,370l-40,80M400,370v80M600,370l40,80" stroke="#9e978a" stroke-width="2"/>`,
  bilisim: () => duvar + `<path d="M250,50h300v150H250z" fill="#26313d"/><path d="M260,60h280v130H260z" fill="#e8f6fb"/><path d="M280,84h110v80H280z" fill="#8ed3ee"/><path d="M410,88h108M410,108h84M410,128h100M410,148h60" stroke="#7b8b99" stroke-width="6"/>${[20,610].map(x=>`<g transform="translate(${x},310)"><path d="M0,0h170v16H0z" fill="#e2a45c"/><path d="M12,16h10v80h-10zM148,16h10v80h-10z" fill="#4b5966"/><path d="M40,-76h90v62H40z" fill="#26313d"/><path d="M46,-70h78v50H46z" fill="#5cc0e6"/><path d="M78,-14h14v14H78zM64,-4h42v5H64z" fill="#26313d"/><path d="M52,-64l24,0l-24,30z" fill="#fff6"/></g>`).join("")}`
};
/* ---- hikâyeler için ek kişiler, eşyalar, mekânlar ---- */
for (const a of ["ece", "mert", "kerem"]) KISI[a + "F"] = { ...KISI[a], ust: "#2b3f6b", forma: 1, ses: a };
KISI.keremF0 = { ...KISI.kerem, ust: "#e2487d", ses: "kerem" };
Object.assign(ESYA, {
  lazer:'<rect x="-5" y="-4" width="10" height="30" rx="4" fill="#39424d"/><circle cy="30" r="5" fill="#ff2b2b"/><circle cy="30" r="11" fill="#ff2b2b44"/>',
  tablet:'<rect x="-22" y="-6" width="44" height="32" rx="4" fill="#1c2430"/><rect x="-18" y="-2" width="36" height="24" rx="1" fill="#9be7c4"/><path d="M-10,14l8,-10l6,7l5,-5l7,9z" fill="#2c9b6b"/>',
  ucak:'<path d="M-22,8l46,-14l-18,28l-8,-10z" fill="#fff" stroke="#9fb0bd" stroke-width="2"/><path d="M24,-6l-26,18" stroke="#9fb0bd" stroke-width="2"/>',
  kumbara:'<rect x="-20" y="-6" width="40" height="36" rx="4" fill="#d1495b"/><rect x="-10" y="0" width="20" height="5" rx="2" fill="#5e1622"/><path d="M0,24l-8,-8a5,5 0 0 1 8,-6a5,5 0 0 1 8,6z" fill="#fff"/>'
});
Object.assign(MEKAN, {
  yatakhane: () => duvar + pencere(330) + [30, 560].map((x, i) => `<g transform="translate(${x},150)"><path d="M0,0h12v230H0zM198,0h12v230h-12z" fill="#6c7a88"/>${[34, 146].map(y => `<path d="M12,${y + 26}h186v14H12z" fill="#6c7a88"/><path d="M12,${y}h186v28H12z" fill="${i ? "#e8b23c" : "#d1495b"}"/><path d="M${i ? 146 : 18},${y - 12}h44v20h-44z" fill="#fff"/>`).join("")}</g>`).join(""),
  spor: () => `<path d="M0,0h800v300H0z" fill="#f2e2c4"/><path d="M0,250h800v112H0z" fill="#2f6fb0"/><path d="M0,360h800v90H0z" fill="#e0a55b"/><path d="M0,395h800M400,360v90" stroke="#fff" stroke-width="5"/><path d="M40,60h180v70H40zM580,60h180v70H580z" fill="#8ed3ee" stroke="#fff" stroke-width="7"/><path d="M340,40h120v80H340z" fill="#fff" stroke="#d1495b" stroke-width="6"/><path d="M380,84h40v26h-40z" fill="none" stroke="#d1495b" stroke-width="4"/><path d="M366,122h68" stroke="#ef7a2e" stroke-width="7"/><path d="M372,126l8,36h40l8,-36M388,126l4,36M412,126l-4,36" stroke="#fff" stroke-width="3" fill="none"/><path d="M30,336h170v28H30z" fill="#d1495b"/><path d="M30,310h170v26H30z" fill="#e8b23c"/>`,
  kantin: () => duvar + `<path d="M40,50h300v130H40z" fill="#7d5129"/><path d="M50,60h280v52H50zM50,120h280v52H50z" fill="#573618"/>${[0,1,2,3,4,5,6].map(i => `<path d="M${60 + i * 38},${84}h26v28h-26z" fill="${["#f4bd2b","#d1495b","#2f8f9d"][i % 3]}"/><path d="M${64 + i * 38},138h18v34h-18z" fill="${["#fff","#8ed3ee","#6a994e"][i % 3]}"/>`).join("")}<path d="M20,262h340v104H20z" fill="#e8b23c"/><path d="M10,250h360v18H10z" fill="#b87a36"/><path d="M130,290h120v44H130z" fill="#fff"/><text x="190" y="320" text-anchor="middle" font-size="24" font-weight="700" fill="#a8432f">KANTİN</text>` + pencere(620)
});
const cop = `<g transform="translate(640,330)"><path d="M0,0h64l-7,70h-50z" fill="#5b6b78"/><path d="M-5,-8h74v12h-74z" fill="#7d8f9d"/><path d="M18,14v44M32,14v44M46,14v44" stroke="#43505a" stroke-width="4"/></g>`;
const masa = `<path d="M390,322h130v14H390z" fill="#e2a45c"/><path d="M402,336h10v66h-10zM498,336h10v66h-10z" fill="#7d5129"/>`;
/* sahneye eklenen küçük olay çizimleri */
const EK = {
  zil:`<g transform="translate(560,70)"><g class="zil"><path d="M-26,30q0,-52 26,-52t26,52l8,10h-68z" fill="#f4bd2b"/><circle cy="46" r="8" fill="#b9851a"/></g><path d="M-48,-6q-14,16 0,34M48,-6q14,16 0,34" fill="none" stroke="#a8432f" stroke-width="5" stroke-linecap="round"/></g>`,
  bos: cop,
  cop: cop + `<g fill="#fff" stroke="#9fb0bd" stroke-width="2"><path d="M150,410l22,-12l14,16l-20,10z"/><path d="M430,418l26,-6l4,16l-24,4z"/><path d="M560,400l18,-10l12,14l-16,8z"/></g><path d="M330,412h34v12h-34z" fill="#d1495b"/><path d="M230,400h26v9h-26z" fill="#f4bd2b"/>`,
  karala:`<path class="cizgi" d="M400,216q20,-40 40,0t40,0t40,0M410,240q50,-20 100,0" fill="none" stroke="#7b2cbf" stroke-width="7" stroke-linecap="round"/>`,
  duman: cop + `<g fill="#6b7480">${[0,1,2,3,4,5].map(i => `<circle class="dmn" style="animation-delay:${-i * .5}s" cx="${660 + (i % 3) * 14}" cy="320" r="${22 + i * 3}"/>`).join("")}</g>`,
  gece:`<path d="M0,0h800v450H0z" fill="#0b1f4a" opacity=".58"/><circle cx="415" cy="105" r="22" fill="#fff6d0"/><circle cx="425" cy="99" r="19" fill="#33527c"/>`,
  mesaj:`<g transform="translate(70,60)"><rect width="170" height="290" rx="20" fill="#1c2430"/><rect x="9" y="16" width="152" height="256" rx="8" fill="#e6f4f2"/>${[0,1,2,3].map(i => `<g class="msj" style="animation-delay:${i * .35}s"><rect x="${i % 2 ? 46 : 18}" y="${32 + i * 58}" width="106" height="44" rx="11" fill="${i % 2 ? "#0b5f69" : "#c22a42"}"/><path d="M${(i % 2 ? 46 : 18) + 14},${47 + i * 58}h74M${(i % 2 ? 46 : 18) + 14},${60 + i * 58}h48" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/></g>`).join("")}</g>`,
  ucak:`<g class="ucar"><g transform="translate(380,120) scale(1.5)">${ESYA.ucak}</g></g>`,
  maket: masa + `<path d="M418,322v-46l36,-30l36,30v46z" fill="#e4572e"/><path d="M410,280l44,-38l44,38z" fill="#7f2f20"/><path d="M444,322v-26h20v26z" fill="#fff"/>`,
  kirik: masa + `<path d="M400,322l20,-28l22,28z" fill="#e4572e"/><path d="M452,322l34,-14l12,14z" fill="#7f2f20"/><path d="M380,424l26,-16l10,18zM520,418l30,-8l-8,18z" fill="#e4572e"/><path d="M440,426l22,-4l-6,-14z" fill="#fff"/>`,
  sandik: masa + `<path d="M414,262h82v60h-82z" fill="#2f6fd0"/><path d="M436,258h38v8h-38z" fill="#12305e"/><text x="455" y="302" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">OY</text>`,
  sandalye:`<g transform="translate(520,330) rotate(24)" fill="#b87a36"><path d="M0,30h70v11H0z"/><path d="M0,-34h9v66H0zM56,41h9v40h-9z"/><path d="M0,-34h60v10H0z"/></g><path d="M500,424l54,-7v9l-54,7z" fill="#b87a36"/>`
};
