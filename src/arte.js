/* ===== Brasileirão Imobiliário: desenhos animados dos estádios (um para cada nível) =====
   stadium(lvl, a, b) devolve um SVG. a/b = cores do clube. As animações ficam no imob.css (.st-*). */
function stadium(lvl, a, b, cls, shape) {
  a = a || "#19c37d"; b = b || "#ffffff";
  const dark = c => /^#(0|1|2)/i.test(c) || c === "#151515";
  const seat = dark(a) ? b : a, seat2 = dark(a) ? a : b;
  const pitch = `<polygon points="24,34 96,34 106,66 14,66" fill="#2fae5f"/>
    <polygon points="33,34 42,34 40,66 28,66" fill="#36bd69"/><polygon points="51,34 60,34 60,66 47,66" fill="#36bd69"/><polygon points="69,34 78,34 80,66 70,66" fill="#36bd69"/><polygon points="87,34 96,34 106,66 93,66" fill="#36bd69" opacity=".6"/>
    <polygon points="24,34 96,34 106,66 14,66" fill="none" stroke="#fff" stroke-width="1.1" opacity=".9"/>
    <path d="M60 34V66" stroke="#fff" stroke-width="1" opacity=".9"/><ellipse cx="60" cy="50" rx="8" ry="4.5" fill="none" stroke="#fff" stroke-width="1" opacity=".9"/>
    <path d="M19.5 44.5h6l-1.4 10h-6.6z M100.5 44.5h-6l1.4 10h6.6z" fill="none" stroke="#fff" stroke-width=".9" opacity=".8"/>`;
  const goals = `<path d="M16 46v8M16 46l-4 1.5v8.5l4-2" stroke="#fff" stroke-width="1.3" fill="rgba(255,255,255,.25)"/><path d="M104 46v8M104 46l4 1.5v8.5l-4-2" stroke="#fff" stroke-width="1.3" fill="rgba(255,255,255,.25)"/>`;
  const shadow = r => `<ellipse cx="60" cy="72" rx="${r}" ry="7" fill="rgba(0,0,0,.28)"/>`;
  const pole = (x, top, on, bot) => `<path d="M${x} ${bot || 68}V${top}" stroke="#7d8aa3" stroke-width="1.6"/><rect x="${x - 4}" y="${top - 4}" width="8" height="4.5" rx="1" fill="#3a4766"/>
    ${on ? `<circle class="st-flk" cx="${x}" cy="${top - 2}" r="6.5" fill="#fff6c8" opacity=".55"/><rect x="${x - 3.4}" y="${top - 3.4}" width="6.8" height="3" rx=".8" fill="#fffbe6"/>` : `<rect x="${x - 3.4}" y="${top - 3.4}" width="6.8" height="3" rx=".8" fill="#c9c2a2"/>`}`;
  const flag = (x, y, c, d) => `<path d="M${x} ${y}v-11" stroke="#dfe6f2" stroke-width="1"/><path class="st-wave" style="animation-delay:${d || 0}s" d="M${x} ${y - 11}q4 -1.5 8 0t0 5q-4 1.5-8 0z" fill="${c}"/>`;
  const crowd = (pts, d) => pts.map(([x, y], k) => `<circle class="st-tw" style="animation-delay:${((k * 37) % 17) / 10 + (d || 0)}s" cx="${x}" cy="${y}" r="1" fill="${["#fff", "#ffd42a", seat2, "#ff7a8a"][k % 4]}"/>`).join("");
  let svg = "";
  if (lvl <= 1) { // Campinho de terra e grama: traves, bola quicando e uma árvore
    svg = shadow(50) + `<polygon points="20,32 100,32 110,68 10,68" fill="#b98a52"/>` + pitch + goals +
      `<g class="st-ball"><circle cx="64" cy="54" r="2.6" fill="#fff" stroke="#1b2233" stroke-width=".7"/></g>
      <circle cx="104" cy="26" r="7" fill="#2f8f4e"/><circle cx="99" cy="29" r="5" fill="#3aa75c"/><path d="M104 32v8" stroke="#7a5532" stroke-width="2"/>
      <rect x="30" y="26" width="16" height="3" rx="1" fill="#8b6a46"/><path d="M32 29v4M44 29v4" stroke="#8b6a46" stroke-width="1.2"/>`;
  } else if (lvl === 2) { // Estádio de bairro: uma arquibancada, alambrado e 2 postes
    svg = shadow(54) + `<polygon points="10,30 110,30 114,70 6,70" fill="#24563c"/>
      <polygon points="18,32 102,32 98,14 22,14" fill="#c7ccd6"/>
      ${[0, 1, 2, 3].map(k => `<polygon points="${19 + k},${30 - k * 4} ${101 - k},${30 - k * 4} ${100.5 - k},${28 - k * 4} ${19.5 + k},${28 - k * 4}" fill="${k % 2 ? seat : seat2}" opacity=".95"/>`).join("")}
      ${crowd([[30, 27], [38, 23], [46, 27], [54, 19], [62, 27], [70, 23], [78, 27], [86, 19], [92, 23], [26, 19]])}` + pitch + goals +
      `<path d="M8 68 14 34M112 68 106 34" stroke="#9aa6bb" stroke-width=".8" stroke-dasharray="1.5 1.5"/>` + pole(8, 12, true) + pole(112, 12, true) + flag(60, 14, seat);
  } else if (lvl === 3) { // Estádio: arquibancadas dos dois lados, 4 refletores, bandeiras e torcida
    svg = shadow(58) + `<polygon points="6,26 114,26 118,72 2,72" fill="#1b2b44"/>
      <polygon points="12,32 108,32 104,10 16,10" fill="${seat}"/><polygon points="16,10 104,10 103,7 17,7" fill="#e9edf5"/>
      ${[0, 1, 2, 3, 4].map(k => `<path d="M${13 + k * .8} ${29 - k * 4.2}H${107 - k * .8}" stroke="${k % 2 ? "#ffffff" : seat2}" stroke-width=".7" opacity=".45"/>`).join("")}
      <polygon points="4,70 116,70 110,64 10,64" fill="${seat}"/><polygon points="4,70 116,70 116,74 4,74" fill="${seat2}"/>
      <polygon points="8,32 14,64 6,66 2,30" fill="${seat2}" opacity=".9"/><polygon points="112,32 106,64 114,66 118,30" fill="${seat2}" opacity=".9"/>
      ${crowd([[22, 27], [30, 23], [38, 19], [46, 15], [54, 27], [62, 23], [70, 19], [78, 15], [86, 27], [94, 23], [100, 19], [26, 15], [58, 13], [90, 13], [18, 67], [40, 67], [62, 67], [84, 67], [104, 67]])}` + pitch + goals +
      pole(4, 6, true) + pole(116, 6, true) + pole(24, 0, true, 9) + pole(96, 0, true, 9) + flag(44, 8, seat2, .2) + flag(70, 8, seat, .5) +
      `<rect x="52" y="1.5" width="16" height="7" rx="1.2" fill="#0b1426" stroke="#3a4766" stroke-width=".6"/><text x="60" y="7" font-size="5" text-anchor="middle" fill="#ffd42a" font-family="Arial" font-weight="900" class="st-tw">GOL</text>`;
  } else if (shape === "r") { // nível máximo, arena retangular (Allianz, Neo Química, Arena MRV...)
    const beams = `<g class="st-beam" style="transform-origin:14px 12px"><polygon points="14,12 -4,-28 6,-30" fill="rgba(255,246,200,.18)"/></g><g class="st-beam r" style="transform-origin:106px 12px"><polygon points="106,12 124,-28 114,-30" fill="rgba(255,246,200,.18)"/></g>`;
    const fw = (x, y, c, d) => `<g class="st-fw" style="animation-delay:${d}s;transform-origin:${x}px ${y}px">${[0, 45, 90, 135, 180, 225, 270, 315].map(r => `<path d="M${x} ${y}l${(Math.cos(r * Math.PI / 180) * 6).toFixed(1)} ${(Math.sin(r * Math.PI / 180) * 6).toFixed(1)}" stroke="${c}" stroke-width="1.1" stroke-linecap="round"/>`).join("")}</g>`;
    svg = beams + fw(10, 2, "#ffd42a", 0) + fw(110, 0, "#ff7a8a", .7) + fw(60, -6, "#7cd1f5", 1.3) + `<ellipse cx="60" cy="76" rx="62" ry="8" fill="rgba(0,0,0,.35)"/>
      <rect x="2" y="16" width="116" height="60" rx="12" fill="${seat2}"/><rect x="2" y="13" width="116" height="60" rx="12" fill="${seat}"/>
      <rect x="9" y="19" width="102" height="48" rx="7" fill="${seat2}" opacity=".85"/>
      ${[0, 1, 2].map(k => `<rect x="${12 + k * 3}" y="${21 + k * 2.5}" width="${96 - k * 6}" height="${44 - k * 5}" rx="5" fill="none" stroke="${k % 2 ? "#fff" : seat}" stroke-width=".6" opacity=".4"/>`).join("")}
      ${crowd([[16, 24], [28, 22], [40, 22], [52, 22], [64, 22], [76, 22], [88, 22], [100, 24], [104, 36], [104, 50], [100, 62], [86, 64], [72, 64], [58, 64], [44, 64], [30, 64], [16, 62], [14, 44], [34, 21], [82, 21]], .3)}
      <rect x="26" y="31" width="68" height="25" rx="2" fill="#2fae5f"/>${[0, 1, 2, 3].map(k => `<rect x="${26 + k * 17}" y="31" width="8.5" height="25" fill="#36bd69"/>`).join("")}
      <rect x="28" y="33" width="64" height="21" fill="none" stroke="#fff" stroke-width=".8" opacity=".85"/><path d="M60 33v21" stroke="#fff" stroke-width=".8" opacity=".85"/><ellipse cx="60" cy="43.5" rx="5" ry="4" fill="none" stroke="#fff" stroke-width=".8"/>
      <rect x="2" y="13" width="116" height="60" rx="12" fill="none" stroke="rgba(230,240,255,.6)" stroke-width="4"/>
      <rect class="st-led" x="2" y="13" width="116" height="60" rx="12" fill="none" stroke="#ffd42a" stroke-width="1.3" stroke-dasharray="3 5"/>
      <rect x="47" y="1" width="26" height="11" rx="1.5" fill="#0b1426" stroke="#e9edf5" stroke-width=".8"/><text class="st-tw" x="60" y="9" font-size="6.5" text-anchor="middle" fill="#ffd42a" font-family="Arial" font-weight="900">⚽ 4×0</text>
      <path d="M60 -9l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#ffd42a" stroke="#b3800f" stroke-width=".6" class="st-star"/>`;
  } else { // Arena Monumental: anel completo, cobertura com LED, telão, canhões de luz e fogos
    const beams = `<g class="st-beam" style="transform-origin:22px 8px"><polygon points="22,8 4,-30 14,-32" fill="rgba(255,246,200,.18)"/></g><g class="st-beam r" style="transform-origin:98px 8px"><polygon points="98,8 116,-30 106,-32" fill="rgba(255,246,200,.18)"/></g>`;
    const fw = (x, y, c, d) => `<g class="st-fw" style="animation-delay:${d}s;transform-origin:${x}px ${y}px">${[0, 45, 90, 135, 180, 225, 270, 315].map(r => `<path d="M${x} ${y}l${(Math.cos(r * Math.PI / 180) * 6).toFixed(1)} ${(Math.sin(r * Math.PI / 180) * 6).toFixed(1)}" stroke="${c}" stroke-width="1.1" stroke-linecap="round"/>`).join("")}</g>`;
    svg = beams + fw(14, 4, "#ffd42a", 0) + fw(106, 2, "#ff7a8a", .7) + fw(60, -6, "#7cd1f5", 1.3) + `<ellipse cx="60" cy="74" rx="60" ry="9" fill="rgba(0,0,0,.35)"/>
      <ellipse cx="60" cy="48" rx="58" ry="27" fill="${seat2}"/><ellipse cx="60" cy="46" rx="58" ry="27" fill="${seat}"/>
      <ellipse cx="60" cy="47" rx="49" ry="21" fill="${seat2}" opacity=".85"/>
      ${[0, 1, 2].map(k => `<ellipse cx="60" cy="47" rx="${46 - k * 4}" ry="${19.5 - k * 2}" fill="none" stroke="${k % 2 ? "#fff" : seat}" stroke-width=".6" opacity=".4"/>`).join("")}
      ${crowd([[20, 40], [26, 33], [36, 29], [48, 27], [60, 26.5], [72, 27], [84, 29], [94, 33], [100, 40], [100, 55], [92, 61], [80, 65], [66, 66.5], [52, 66.5], [38, 65], [26, 61], [19, 54], [30, 31], [90, 31], [43, 28], [77, 28]], .3)}
      <ellipse cx="60" cy="48" rx="34" ry="12.5" fill="#2fae5f"/><path d="M26 48h68" stroke="#36bd69" stroke-width="5" opacity=".5"/>
      <ellipse cx="60" cy="48" rx="31" ry="10.5" fill="none" stroke="#fff" stroke-width=".8" opacity=".85"/><path d="M60 37.5v21" stroke="#fff" stroke-width=".8" opacity=".85"/><ellipse cx="60" cy="48" rx="5" ry="2.4" fill="none" stroke="#fff" stroke-width=".8"/>
      <ellipse cx="60" cy="44" rx="60" ry="29" fill="none" stroke="rgba(230,240,255,.55)" stroke-width="4"/>
      <ellipse class="st-led" cx="60" cy="44" rx="60" ry="29" fill="none" stroke="#ffd42a" stroke-width="1.3" stroke-dasharray="3 5"/>
      <rect x="48" y="4" width="24" height="11" rx="1.5" fill="#0b1426" stroke="#e9edf5" stroke-width=".8"/><text class="st-tw" x="60" y="12" font-size="6.5" text-anchor="middle" fill="#ffd42a" font-family="Arial" font-weight="900">⚽ 4×0</text>
      <path d="M60 -8l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#ffd42a" stroke="#b3800f" stroke-width=".6" class="st-star"/>`;
  }
  return `<svg class="stad lv${lvl} ${cls || ""}" viewBox="0 -6 120 84" aria-hidden="true" preserveAspectRatio="xMidYMid meet">${svg}</svg>`;
}

/* Litoral: estádio à beira-mar, com ondas, coqueiro e sol */
function beach(a, b, n) {
  const dark = c => /^#(0|1|2)/i.test(c) || c === "#151515";
  const seat = dark(a) ? b : a, seat2 = dark(a) ? a : b;
  const waves = [0, 1, 2].map(k => `<path class="st-sea" style="animation-delay:${k * .5}s" d="M-4 ${58 + k * 6}q6 -3 12 0t12 0 12 0 12 0 12 0" fill="none" stroke="rgba(255,255,255,${.7 - k * .2})" stroke-width="1.4"/>`).join("");
  return `<svg class="stad beach" viewBox="0 -6 120 84" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
    <circle class="st-sun" cx="104" cy="6" r="7" fill="#ffd42a"/><circle cx="104" cy="6" r="11" fill="#ffd42a" opacity=".2" class="st-sun"/>
    <path d="M-2 50h56l14 30H-2z" fill="#1f8fd6"/><path d="M-2 50h56l2 4H-2z" fill="#5cc3f5"/>${waves}
    <path d="M54 50h68v30H68z" fill="#f2d38a"/><path d="M54 50h68v3H55z" fill="#ffe7ae"/>
    <path d="M14 50 18 22" stroke="#8b6a46" stroke-width="2.4" stroke-linecap="round"/><g class="st-palm" style="transform-origin:18px 22px"><path d="M18 22q-10-4-16 2M18 22q-8-9-16-8M18 22q4-10 14-10M18 22q10-2 14 6M18 22q2 6-2 12" stroke="#2f9e57" stroke-width="3" fill="none" stroke-linecap="round"/></g>
    <polygon points="62,46 116,46 113,22 65,22" fill="${seat}"/><polygon points="65,22 113,22 112,19 66,19" fill="#e9edf5"/>
    ${[0, 1, 2, 3].map(k => `<path d="M${63 + k * .7} ${43 - k * 5}H${115 - k * .7}" stroke="${k % 2 ? "#fff" : seat2}" stroke-width=".7" opacity=".45"/>`).join("")}
    ${[[70, 40], [80, 35], [90, 40], [100, 30], [108, 38], [76, 27], [96, 26]].map(([x, y], k) => `<circle class="st-tw" style="animation-delay:${k * .23}s" cx="${x}" cy="${y}" r="1" fill="${["#fff", "#ffd42a", seat2][k % 3]}"/>`).join("")}
    <polygon points="62,46 118,46 120,58 60,58" fill="#2fae5f"/><path d="M62 46h56l2 12H60z" fill="none" stroke="#fff" stroke-width=".8" opacity=".85"/><path d="M90 46v12" stroke="#fff" stroke-width=".8" opacity=".85"/>
    <path d="M64 60v-10" stroke="#7d8aa3" stroke-width="1.2"/><circle class="st-flk" cx="64" cy="49" r="3.5" fill="#fff6c8" opacity=".5"/></svg>`;
}

/* Nível máximo: simulação do estádio de verdade do clube (STADIUMS em dados.js).
   Vista de cima, com o "pé" da fachada aparecendo na frente para dar volume. */
function realStadium(name, a, b, cls) {
  const sp = (typeof STADIUMS !== "undefined" && STADIUMS[name]) || { type: "box", ext: "#dfe3ea", sides: { b: { d: 3, roof: 1 }, t: { d: 3, roof: 1 }, l: { d: 2 }, r: { d: 2 } }, corners: 1 };
  const shade = (hex, f) => { const n = parseInt(hex.slice(1), 16); const c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(v * f)))); return "#" + c.map(v => v.toString(16).padStart(2, "0")).join(""); };
  let seed = name.length * 97; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const seats = sp.seats || [a, b], ext = sp.ext, extD = shade(ext, .7), extL = shade(ext, 1.12);
  const k = sp.small ? .86 : 1;
  const P = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const fanDot = (x, y, i) => `<circle class="st-tw" style="animation-delay:${(i * .37) % 1.7}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r=".75" fill="${["#ffffff", "#ffd42a", "#ff7a8a", "#7cd1f5"][i % 4]}"/>`;
  const pole = (x, y) => `<path d="M${x} ${y + 24}V${y}" stroke="#8592a8" stroke-width="1.5"/><circle class="st-flk" cx="${x}" cy="${y - 1.5}" r="6.5" fill="#fff6c8" opacity=".45"/><rect x="${x - 4}" y="${y - 3.6}" width="8" height="4" rx="1" fill="#3a4766"/><rect x="${x - 3.4}" y="${y - 3}" width="6.8" height="2.8" rx=".7" fill="#fffbe6"/>`;
  const fw = (x, y, c, d) => `<g class="st-fw" style="animation-delay:${d}s;transform-origin:${x}px ${y}px">${[0, 45, 90, 135, 180, 225, 270, 315].map(r => `<path d="M${x} ${y}l${(Math.cos(r * Math.PI / 180) * 5.5).toFixed(1)} ${(Math.sin(r * Math.PI / 180) * 5.5).toFixed(1)}" stroke="${c}" stroke-width="1" stroke-linecap="round"/>`).join("")}</g>`;
  const cross = (cx, cy, r) => { const t = r * .62, arm = ([ax, ay, px, py]) => `M${cx} ${cy}L${cx + ax * r + px * t} ${cy + ay * r + py * t}Q${cx + ax * r * .8} ${cy + ay * r * .8} ${cx + ax * r - px * t} ${cy + ay * r - py * t}Z`;
    return `<path d="${[[0, -1, 1, 0], [0, 1, 1, 0], [-1, 0, 0, 1], [1, 0, 0, 1]].map(arm).join("")}" fill="#d6001c" stroke="#fff" stroke-width="${r * .1}" stroke-linejoin="round"/><path d="M${cx} ${cy - r * .6}V${cy + r * .6}M${cx - r * .6} ${cy}H${cx + r * .6}" stroke="#fff" stroke-width="${r * .16}"/>`; };
  const pitch = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2fae5f"/>${[0, 1, 2, 3, 4, 5].filter(i => i % 2).map(i => `<rect x="${x + i * w / 6}" y="${y}" width="${w / 6}" height="${h}" fill="#37bb69"/>`).join("")}
    <rect x="${x + 1.5}" y="${y + 1.5}" width="${w - 3}" height="${h - 3}" fill="none" stroke="#fff" stroke-width=".6" opacity=".9"/><path d="M${x + w / 2} ${y + 1.5}v${h - 3}" stroke="#fff" stroke-width=".6" opacity=".9"/><circle cx="${x + w / 2}" cy="${y + h / 2}" r="${h * .17}" fill="none" stroke="#fff" stroke-width=".6" opacity=".9"/>
    <path d="M${x + 1.5} ${y + h * .28}h${w * .12}v${h * .44}h-${w * .12}M${x + w - 1.5} ${y + h * .28}h-${w * .12}v${h * .44}h${w * .12}" fill="none" stroke="#fff" stroke-width=".6" opacity=".9"/>`;
  let g = "";
  if (sp.type === "bowl") {
    const cx = 60, cy = 44, R0 = [38, 16.5], R1 = [56, 27], mid = [47, 21.8];
    const open = sp.open || 0, a0 = open / 2, a1 = 360 - open / 2; // abertura voltada para a direita
    const arc = (rx, ry, from, to, n) => { const pts = []; for (let i = 0; i <= n; i++) { const t = (from + (to - from) * i / n) * Math.PI / 180; pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]); } return pts; };
    const ring = (r0, r1, from, to) => { const o = arc(r1[0], r1[1], from, to, 48), i = arc(r0[0], r0[1], to, from, 48); return "M" + o.concat(i).map(p => P(p[0], p[1])).join("L") + "Z"; };
    if (sp.lake) g += `<path d="M121 8Q104 44 121 80Z" fill="#2f8fd6"/>${[0, 1, 2].map(i => `<path class="st-sea" style="animation-delay:${i * .4}s" d="M${113 + i * 2} ${30 + i * 8}q2 -1 4 0" stroke="#bfe6ff" stroke-width=".8" fill="none"/>`).join("")}`;
    g += `<ellipse cx="${cx}" cy="${cy + 30}" rx="58" ry="6" fill="rgba(0,0,0,.35)"/>`;
    // muro externo com o "pé" da fachada
    g += `<path d="${ring([R1[0] - 1, R1[1] - 1], [R1[0] + 2.5, R1[1] + 3.2], a0, a1).replace(/M/, "M")}" fill="${extD}" transform="translate(0 2.6)"/><path d="${ring([R1[0] - 1, R1[1] - 1], [R1[0] + 2.5, R1[1] + 3.2], a0, a1)}" fill="${ext}"/>`;
    if (sp.glass) g += arc(R1[0] + 1.6, R1[1] + 2.3, 15, 165, 18).map(([x, y]) => `<path d="M${P(x, y)}l1.4 3.2" stroke="rgba(255,255,255,.7)" stroke-width=".9"/>`).join("");
    if (sp.pillars === "y") g += arc(R1[0] + 1.6, R1[1] + 2.3, 8, 172, 22).map(([x, y]) => `<path d="M${P(x, y + 4)}v-2.6l-1.3 -1.6M${P(x, y + 1.4)}l1.3 -1.6" stroke="${extD}" stroke-width=".9" fill="none"/>`).join("");
    if (sp.pillars === "plain") g += arc(R1[0] + 1.6, R1[1] + 2.3, 10, 170, 24).map(([x, y]) => `<path d="M${P(x, y)}v3.6" stroke="${extD}" stroke-width="1.1"/>`).join("");
    if (sp.ramps) g += `<ellipse cx="${cx - 60}" cy="${cy + 2}" rx="4.5" ry="7" fill="${extL}" stroke="${extD}" stroke-width=".8"/><ellipse cx="${cx + 60}" cy="${cy + 2}" rx="4.5" ry="7" fill="${extL}" stroke="${extD}" stroke-width=".8"/>`;
    // arquibancadas
    const tiers = sp.tiers === 2 ? [[R0, [mid[0] - .8, mid[1] - .4]], [[mid[0] + .6, mid[1] + .3], R1]] : [[R0, R1]];
    tiers.forEach(([r0, r1], ti) => {
      g += `<path d="${ring(r0, r1, a0, a1)}" fill="${seats[ti % seats.length]}"/>`;
      if (sp.sectors) { const n = 8; for (let s2 = 0; s2 < n; s2++) { const f = a0 + (a1 - a0) * s2 / n, t2 = a0 + (a1 - a0) * (s2 + .97) / n; g += `<path d="${ring(r0, [r0[0] + (r1[0] - r0[0]) * .22, r0[1] + (r1[1] - r0[1]) * .22], f, t2)}" fill="${seats[1 + (s2 % (seats.length - 1))]}" opacity=".9"/>`; } }
      for (let r = 1; r < 4; r++) { const rr = [r0[0] + (r1[0] - r0[0]) * r / 4, r0[1] + (r1[1] - r0[1]) * r / 4]; const pts = arc(rr[0], rr[1], a0, a1, 40); g += `<path d="M${pts.map(p => P(p[0], p[1])).join("L")}" fill="none" stroke="rgba(0,0,0,.18)" stroke-width=".4"/>`; }
    });
    if (sp.mosaic) for (let i = 0; i < (sp.mosaicN || 260); i++) { const t = a0 + (a1 - a0) * rnd(), u = rnd(), rx = R0[0] + (R1[0] - R0[0]) * u, ry = R0[1] + (R1[1] - R0[1]) * u, ang = t * Math.PI / 180; g += `<rect x="${(cx + rx * Math.cos(ang) - .6).toFixed(1)}" y="${(cy + ry * Math.sin(ang) - .5).toFixed(1)}" width="1.3" height="1" fill="${seats[1 + Math.floor(rnd() * (seats.length - 1))] || seats[0]}"/>`; }
    for (let i = 0; i < 26; i++) { const t = (a0 + (a1 - a0) * rnd()) * Math.PI / 180, u = .2 + .7 * rnd(); g += fanDot(cx + (R0[0] + (R1[0] - R0[0]) * u) * Math.cos(t), cy + (R0[1] + (R1[1] - R0[1]) * u) * Math.sin(t), i); }
    if (open && sp.gapBuilding) g += `<rect x="103" y="34" width="13" height="20" rx="1.5" fill="${extL}" stroke="${extD}" stroke-width=".7"/>${[0, 1, 2, 3].map(i => `<rect x="105" y="${36.5 + i * 4.3}" width="9" height="2" fill="#7fa6c8"/>`).join("")}`;
    if (open && !sp.gapBuilding) g += `<path d="${ring([R0[0], R0[1]], [R1[0] + 2, R1[1] + 2], -a0, a0)}" fill="#c9cfd6"/><path d="${ring([R0[0], R0[1]], [R0[0] + 5, R0[1] + 2.5], -a0 + 4, a0 - 4)}" fill="#3a3f48"/>${[-14, 0, 14].map(d => { const t = d * Math.PI / 180; return `<circle cx="${(cx + (R1[0] - 4) * Math.cos(t)).toFixed(1)}" cy="${(cy + (R1[1] - 2) * Math.sin(t)).toFixed(1)}" r="2" fill="#3aa75c"/>`; }).join("")}`;
    // gramado (bowl interno)
    g += `<ellipse cx="${cx}" cy="${cy}" rx="${R0[0]}" ry="${R0[1]}" fill="#2a9a55"/>` + pitch(cx - 31, cy - 11, 62, 22);
    // cobertura
    if (sp.roof === "membrane" || sp.roof === "opaque") {
      const rr0 = [R1[0] - 8.5, R1[1] - 4.2], col = sp.roof === "opaque" ? "rgba(214,219,227,.96)" : "rgba(250,252,255,.92)";
      g += `<path d="${ring(rr0, [R1[0] + 1.5, R1[1] + 2], open ? a0 + 4 : 0, open ? a1 - 4 : 360)}" fill="${col}"/>`;
      g += `<path d="${ring([rr0[0] - 2.5, rr0[1] - 1.2], rr0, open ? a0 + 4 : 0, open ? a1 - 4 : 360)}" fill="${sp.roof === "opaque" ? "rgba(160,215,245,.75)" : "rgba(255,255,255,.45)"}"/>`;
      if (sp.roof === "membrane") g += arc(R1[0] - 2, R1[1] - 1, open ? a0 + 6 : 0, open ? a1 - 6 : 360, 32).map(([x, y]) => `<path d="M${P(x, y)}L${P(cx + (x - cx) * .86, cy + (y - cy) * .86)}" stroke="rgba(160,170,190,.5)" stroke-width=".4"/>`).join("");
    }
    if (sp.roof === "partial") { const rr0 = [R1[0] - 8, R1[1] - 4]; g += `<path d="${ring(rr0, [R1[0] + 1.5, R1[1] + 2], 205, 335)}" fill="rgba(245,248,252,.94)"/><path d="${ring(rr0, [R1[0] + 1.5, R1[1] + 2], 25, 155)}" fill="rgba(245,248,252,.94)"/>`; }
    if (sp.roof === "petal") g += arc(R1[0] - .5, R1[1] - .2, 0, 360, 34).slice(0, 34).map(([x, y], i) => { const ang = Math.atan2(y - cy, x - cx) * 180 / Math.PI; return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6.4" ry="2.7" transform="rotate(${(ang + 90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#ffffff" stroke="#c4cad4" stroke-width=".45"/>`; }).join("");
    if (sp.roof === "none") g += `<path d="${ring([R1[0] - .6, R1[1] - .4], [R1[0] + .8, R1[1] + .8], a0, a1)}" fill="${extL}"/>`;
    if (sp.towers) g += pole(4, 4) + pole(116, 4) + pole(4, 50) + pole(116, 50);
  } else {
    // box: cada lado com a sua arquibancada
    const X0 = 27, X1 = 93, Y0 = 32, Y1 = 56, U = 4.6, S = sp.sides || {}, side = k2 => S[k2] || { d: 0 };
    const dT = side("t").d * U, dB = side("b").d * U, dL = side("l").d * U, dR = side("r").d * U;
    const ox0 = X0 - dL, ox1 = X1 + dR, oy0 = Y0 - dT, oy1 = Y1 + dB;
    g += `<rect x="${ox0 - 1}" y="${oy1 - 2}" width="${ox1 - ox0 + 2}" height="8" rx="2" fill="rgba(0,0,0,.35)" transform="translate(0 3)"/>`;
    const band = (key, x, y, w, h, horiz) => {
      const sd = side(key); if (!sd.d) return "";
      const col = (sd.c || seats), base = col[0];
      let o = "";
      if (sd.curve) { // arquibancada em curva atrás do gol (lado esquerdo)
        o += `<path d="M${X0} ${oy0 + 1}Q${X0 - dL * 1.9} ${(Y0 + Y1) / 2} ${X0} ${oy1 - 1}L${X0} ${Y1}Q${X0 - dL * .55} ${(Y0 + Y1) / 2} ${X0} ${Y0}Z" fill="${extD}" transform="translate(0 2)"/>`;
        o += `<path d="M${X0} ${oy0 + 1}Q${X0 - dL * 1.9} ${(Y0 + Y1) / 2} ${X0} ${oy1 - 1}L${X0} ${Y1}Q${X0 - dL * .55} ${(Y0 + Y1) / 2} ${X0} ${Y0}Z" fill="${base}"/>`;
        for (let r = 1; r < 4; r++) o += `<path d="M${X0} ${Y0 - (dT * r / 4)}Q${X0 - dL * (.55 + 1.35 * r / 4)} ${(Y0 + Y1) / 2} ${X0} ${Y1 + dB * r / 4}" fill="none" stroke="rgba(0,0,0,.2)" stroke-width=".45"/>`;
        return o;
      }
      o += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${base}"/>`;
      const rows = Math.max(2, sd.d + 1);
      for (let r = 1; r < rows; r++) o += horiz ? `<path d="M${x} ${y + h * r / rows}h${w}" stroke="rgba(0,0,0,.2)" stroke-width=".45"/>` : `<path d="M${x + w * r / rows} ${y}v${h}" stroke="rgba(0,0,0,.2)" stroke-width=".45"/>`;
      if (sp.mosaic && col.length > 1) for (let i = 0; i < w * h / 7; i++) o += `<rect x="${(x + rnd() * (w - 1.2)).toFixed(1)}" y="${(y + rnd() * (h - 1)).toFixed(1)}" width="1.2" height=".9" fill="${col[1 + Math.floor(rnd() * (col.length - 1))]}"/>`;
      for (let i = 0; i < Math.max(3, w * h / 60); i++) o += fanDot(x + 1 + rnd() * (w - 2), y + 1 + rnd() * (h - 2), i);
      return o;
    };
    const cx0 = sp.corners ? ox0 : X0, cx1 = sp.corners ? ox1 : X1;
    // muro externo / fachada (aparece na frente)
    const outline = (sp.corners ? `M${ox0} ${oy0}H${ox1}V${oy1}H${ox0}Z` : `M${X0} ${oy0}H${X1}V${Y0}H${ox1}V${Y1}H${X1}V${oy1}H${X0}V${Y1}H${ox0}V${Y0}H${X0}Z`);
    g += `<path d="${outline}" fill="${extD}" transform="translate(0 2.8)"/><path d="${outline}" fill="${ext}"/>`;
    g += band("t", cx0, oy0 + .8, cx1 - cx0, dT - .8, true) + band("b", cx0, Y1, cx1 - cx0, dB - .8, true) + band("l", ox0 + .8, Y0, dL - .8, Y1 - Y0, false) + band("r", X1, Y0, dR - .8, Y1 - Y0, false);
    if (sp.corners) ["tl", "tr", "bl", "br"].forEach(c2 => { const x = c2[1] === "l" ? ox0 + .8 : X1, y = c2[0] === "t" ? oy0 + .8 : Y1, w = c2[1] === "l" ? dL - .8 : dR - .8, h = c2[0] === "t" ? dT - .8 : dB - .8; if (w > 0 && h > 0) g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${shade(seats[0], .85)}"/>`; });
    g += `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="#2a9a55"/>` + pitch(X0 + 1.5, Y0 + 1.5, X1 - X0 - 3, Y1 - Y0 - 3);
    // cobertura por lado
    const roofCol = sp.retract ? "rgba(150,160,176,.88)" : "rgba(250,252,255,.88)", RF = .4;
    const roofs = { t: [cx0, oy0, cx1 - cx0, dT * RF], b: [cx0, oy1 - dB * RF, cx1 - cx0, dB * RF], l: [ox0, Y0, dL * RF, Y1 - Y0], r: [ox1 - dR * RF, Y0, dR * RF, Y1 - Y0] };
    Object.keys(roofs).forEach(k2 => { const sd = side(k2); if (!sd.roof || !sd.d) return; const [x, y, w, h] = roofs[k2]; g += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${roofCol}"/>`; g += k2 === "t" ? `<path d="M${x} ${y + h}h${w}" stroke="rgba(170,180,196,.9)" stroke-width=".6"/>` : k2 === "b" ? `<path d="M${x} ${y}h${w}" stroke="rgba(170,180,196,.9)" stroke-width=".6"/>` : ""; });
    if (sp.corners && Object.keys(S).every(k2 => side(k2).roof)) g += `<rect class="st-led" x="${ox0 + .6}" y="${oy0 + .6}" width="${ox1 - ox0 - 1.2}" height="${oy1 - oy0 - 1.2}" fill="none" stroke="#ffd42a" stroke-width=".7" stroke-dasharray="2.5 3.5"/>`;
    if (sp.retract) g += `<rect x="${X0 - 1}" y="${Y0 - 1}" width="${(X1 - X0) * .5 + 1}" height="${Y1 - Y0 + 2}" fill="rgba(180,205,225,.55)" stroke="#e8eef7" stroke-width=".6"/>${[0, 1, 2, 3].map(i => `<path d="M${X0 + i * 8.5} ${Y0 - 1}v${Y1 - Y0 + 2}" stroke="#e8eef7" stroke-width=".5"/>`).join("")}`;
    if (sp.arches) g += `<path d="M${ox0 - 2} ${oy0 + 4}Q60 ${oy0 - 20} ${ox1 + 2} ${oy0 + 4}" fill="none" stroke="#f4f6f9" stroke-width="2.6"/><path d="M${ox0 - 2} ${oy1 - 2}Q60 ${oy1 + 18} ${ox1 + 2} ${oy1 - 2}" fill="none" stroke="#f4f6f9" stroke-width="2.6"/>${[-30, -15, 0, 15, 30].map(dx => `<path d="M${60 + dx} ${oy0 - 8 + Math.abs(dx) * .27}V${oy0 + 1}M${60 + dx} ${oy1 + 7 - Math.abs(dx) * .24}V${oy1 - 1}" stroke="#cdd3de" stroke-width=".6"/>`).join("")}`;
    if (sp.placar) g += `<rect x="${X1 + 2}" y="${(Y0 + Y1) / 2 - 5}" width="9" height="10" rx="1" fill="#0b1426" stroke="#e9edf5" stroke-width=".5"/><text class="st-tw" x="${X1 + 6.5}" y="${(Y0 + Y1) / 2 + 1.5}" font-size="3.6" text-anchor="middle" fill="#ffd42a" font-family="Arial" font-weight="900">1×0</text>`;
    if (sp.cross) g += cross(X1 + 6.5, (Y0 + Y1) / 2 - 10, 3.6);
    const facade = f => { if (!f) return ""; const y = f.side === "t" ? oy0 - 4.5 : oy1 + .4, x0 = cx0, w = cx1 - cx0; let o = "";
      if (f.kind === "colonial") { const bx = 36, bw = 48; o += `<rect x="${bx}" y="${oy1 - 2}" width="${bw}" height="9" fill="#f6f1e4" stroke="#c9bfa6" stroke-width=".5"/><path d="M${bx - 2} ${oy1 - 2}h${bw + 4}l-3 -3H${bx + 1}z" fill="#b5502f"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${bx + 4 + i * 6.6} ${oy1 + 6}v-4a2 2 0 0 1 4 0v4z" fill="#3a4766"/>`).join("")}<circle cx="60" cy="${oy1 - 6.5}" r="3.6" fill="#f6f1e4" stroke="#c9bfa6" stroke-width=".4"/>` + cross(60, oy1 - 6.5, 3); }
      if (f.kind === "glass") o += `<rect x="${x0}" y="${y}" width="${w}" height="4" fill="#8cc4e6"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${x0 + 3 + i * w / 10} ${y + 4}l3 -4" stroke="rgba(255,255,255,.7)" stroke-width="1"/>`).join("")}`;
      if (f.kind === "led") o += `<rect x="${x0}" y="${y}" width="${w}" height="3.6" fill="${shade(ext, .55)}"/><rect class="st-led" x="${x0 + 1}" y="${y + 1.3}" width="${w - 2}" height="1" fill="none" stroke="${/^#(0|1|2)/i.test(a) ? b : a}" stroke-width="1.2" stroke-dasharray="4 2.5"/>`;
      if (f.kind === "screen") o += `<rect x="${x0 + 2}" y="${y}" width="${w - 4}" height="5" rx=".8" fill="#0b1426" stroke="#e9edf5" stroke-width=".4"/><text class="st-tw" x="60" y="${y + 3.9}" font-size="3.8" text-anchor="middle" fill="#ffd42a" font-family="Arial" font-weight="900">⚽ GOOOOOL ⚽</text>`;
      if (f.kind === "stripes") o += Array.from({ length: 22 }, (_, i) => `<rect x="${x0 + i * w / 22}" y="${y}" width="${w / 44}" height="4" fill="${i % 2 ? "#151515" : "#ffffff"}"/>`).join("") + `<rect x="${x0}" y="${y}" width="${w}" height="4" fill="none" stroke="#151515" stroke-width=".4"/>`;
      return o; };
    g += facade(sp.facade) + facade(sp.facade2);
    if (sp.towers) g += pole(ox0 - 2, oy0 - 2) + pole(ox1 + 2, oy0 - 2) + pole(ox0 - 2, Y1 - 4) + pole(ox1 + 2, Y1 - 4);
  }
  const fx = fw(10, -2, "#ffd42a", 0) + fw(110, -3, "#ff7a8a", .8) + (sp.small ? "" : fw(60, -5, "#7cd1f5", 1.5));
  return `<svg class="stad lv4 real ${cls || ""}" viewBox="0 -6 120 84" aria-hidden="true" preserveAspectRatio="xMidYMid meet">${fx}<g transform="translate(60 44) scale(${k}) translate(-60 -44)">${g}</g></svg>`;
}
