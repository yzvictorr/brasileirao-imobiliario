
/* ---------- ícones desenhados (traço único, 24×24) no lugar dos emojis ---------- */
const ICO = {
  olho: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  olhox: '<path d="M3 3l18 18M10.6 6.1c.5-.1.9-.1 1.4-.1 6.4 0 10 6 10 6a17 17 0 0 1-3 3.6M6.6 6.7A16.6 16.6 0 0 0 2 12s3.6 6.5 10 6.5c1.8 0 3.3-.5 4.6-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  bola: '<circle cx="12" cy="12" r="9"/><path d="M12 7.6l3.5 2.5-1.3 4.1H9.8l-1.3-4.1z"/><path d="M12 7.6V3.2M15.5 10.1l4.2-1.4M14.2 14.2l2.6 3.6M9.8 14.2l-2.6 3.6M8.5 10.1L4.3 8.7"/>',
  chuteira: '<path d="M3 15.5V9.5h4.5l1.5 2h3.5l2-1.5h1.5c2.5 0 5 1.5 5 4v1.5z"/><path d="M3 15.5v1.5h18v-1.5M6.5 17v2.2M10.5 17v2.2M14.5 17v2.2M18.5 17v2.2M10 9.5l1.2-1.8M13 10l1.2-1.8"/>',
  celular: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M10.5 18.2h3"/>',
  dupla: '<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.6"/><path d="M2.5 20c0-3.3 2.5-5.6 5.5-5.6s5.5 2.3 5.5 5.6M13.2 15c.9-.6 2-.9 3.3-.9 2.8 0 5 2.1 5 5.4"/>',
  moeda: '<circle cx="12" cy="12" r="8.5"/><path d="M14.6 9.4c-.5-.9-1.5-1.4-2.6-1.4-1.5 0-2.6.8-2.6 2s1 1.6 2.6 2 2.6.8 2.6 2-1.1 2-2.6 2c-1.1 0-2.1-.5-2.6-1.4M12 6.4v1.6M12 16v1.6"/>',
  taca: '<path d="M7 3.5h10v4.5a5 5 0 0 1-10 0z"/><path d="M7 5.5H4.2a3 3 0 0 0 3.1 4M17 5.5h2.8a3 3 0 0 1-3.1 4M12 13v3.5M8.5 20.5h7M9.5 16.5h5v4h-5z"/>',
  estrela: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.4a2.6 2.6 0 1 1 3.7 2.4c-.7.3-1.1.9-1.1 1.6v.6M12 16.9v.2"/>',
  contrato: '<path d="M6 2.5h8.5l4 4v15H6z"/><path d="M14.5 2.5v4h4M9 11h7M9 14.5h4.5M13 19.2l4.2-4.2 1.6 1.6-4.2 4.2H13z"/>',
  lesao: '<path d="M4.4 15.3l10.9-10.9a3.1 3.1 0 0 1 4.3 0l0 0a3.1 3.1 0 0 1 0 4.3L8.7 19.6a3.1 3.1 0 0 1-4.3 0l0 0a3.1 3.1 0 0 1 0-4.3z"/><path d="M9.4 9.4l5.2 5.2M11 12h.01M12.6 10.4h.01M12.6 13.6h.01M14.2 12h.01"/>',
  cartas: '<rect x="4" y="7" width="11" height="14" rx="1.6"/><path d="M8 7V4.6A1.6 1.6 0 0 1 9.6 3h8.8A1.6 1.6 0 0 1 20 4.6v11.8a1.6 1.6 0 0 1-1.6 1.6H15"/>',
  bifurca: '<path d="M12 22v-8.5M12 13.5L6.5 8M12 13.5L17.5 8M6.5 8V3.5M6.5 3.5L4 6M6.5 3.5L9 6M17.5 8V3.5M17.5 3.5L15 6M17.5 3.5L20 6"/>',
  broto: '<path d="M12 21v-9.5"/><path d="M12 11.5c0-4.2-3-6.5-7.5-6.5 0 4.2 3 6.5 7.5 6.5zM12 14c0-3.3 2.6-5.5 6.5-5.5 0 3.3-2.6 5.5-6.5 5.5z"/>',
  guardasol: '<path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9zM12 3c-2.5 2.5-3.5 5.5-3.5 9M12 3c2.5 2.5 3.5 5.5 3.5 9M12 12v8.5M8.5 21h7"/>',
  estadio: '<path d="M2.5 10c3.2-3.4 15.8-3.4 19 0v7.5c-3.2 3.4-15.8 3.4-19 0z"/><path d="M2.5 10c3.2 3.4 15.8 3.4 19 0M6 7.6V3.5M18 7.6V3.5M4.5 3.5h3M16.5 3.5h3M12 12.5v6"/>',
  escudo: '<path d="M12 2.5l8 3v6c0 5-3.4 8.7-8 10.5-4.6-1.8-8-5.5-8-10.5v-6z"/>',
  alvo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  espadas: '<path d="M4 4l10 10M4 4h3.5M4 4v3.5M20 4L10 14M20 4h-3.5M20 4v3.5M8 13l-4 4 3 3 4-4M16 13l4 4-3 3-4-4"/>',
  carrinho: '<path d="M2.5 4h2.6l2.4 11h10.4L20.5 7.5H6.2"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
  casa: '<path d="M3 11l9-7 9 7v9.5H3z"/><path d="M9.5 20.5V14h5v6.5"/>',
  coroa: '<path d="M3 8l4.5 4.5L12 5l4.5 7.5L21 8l-2 11H5z"/><path d="M5 19h14"/>',
  microfone: '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v4M8.5 21.5h7"/>',
  aviao: '<path d="M21.5 4.5L2.5 11l6.5 2.5L21.5 4.5zM9 13.5l2.5 6.5 3-4.5M21.5 4.5L14.5 16"/>',
  coracao: '<path d="M12 20s-8.5-5.2-8.5-11.2A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 8.5 2.3C20.5 14.8 12 20 12 20z"/>',
  nota: '<rect x="2.5" y="6" width="19" height="12" rx="1.8"/><circle cx="12" cy="12" r="3"/><path d="M6 9.5v5M18 9.5v5"/>',
  livro: '<path d="M4 5.2A2.2 2.2 0 0 1 6.2 3H19.5v15.5H6.2A2.2 2.2 0 0 0 4 20.7z"/><path d="M4 20.7A2.2 2.2 0 0 1 6.2 18.5h13.3V21H6.2"/>',
  dado: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/>',
  raio: '<path d="M13.5 2.5L4.5 13.5h6.5l-1 8 9-11h-6.5z"/>',
  apito: '<path d="M3 11.5a5.5 5.5 0 1 0 11 0V9h7.5V5.5H8.5A5.5 5.5 0 0 0 3 11z"/><circle cx="8.5" cy="11.5" r="1.6"/>',
  grupo: '<circle cx="12" cy="7.5" r="3"/><circle cx="5.5" cy="9.5" r="2.2"/><circle cx="18.5" cy="9.5" r="2.2"/><path d="M6.5 20.5c0-3.2 2.4-5.5 5.5-5.5s5.5 2.3 5.5 5.5M1.5 19c0-2.3 1.7-4 4-4M22.5 19c0-2.3-1.7-4-4-4"/>',
  mapa: '<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  balao: '<path d="M4 5.5h16v10.5H10l-4.5 4v-4H4z"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 2"/>',
  bandeira: '<path d="M5 21V3.5M5 4h12.5l-2.5 4 2.5 4H5"/>',
  cadeado: '<rect x="5" y="10.5" width="14" height="10.5" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5"/>',
  setas: '<path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/>',
  predio: '<path d="M4 21V5.5l8-3v18.5M12 21V9l8 2.5V21M7 8.5h2M7 12h2M7 15.5h2M15 14h2M15 17.5h2M2.5 21h19"/>'
};
function ico(n, cls) { return `<svg class="ico ${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[n] || ICO.bola}</svg>`; }
/* não redesenha a tela no meio de um toque/clique (senão o botão some e o clique se perde) */
const HOLD = { down: false, pend: false, at: 0 };
function holdRender(fn) { if (HOLD.down && Date.now() - HOLD.at < 1500) { HOLD.pend = fn; return true; } return false; }
document.addEventListener("pointerdown", () => { HOLD.down = true; HOLD.at = Date.now(); }, true);
["pointerup", "pointercancel"].forEach(ev => document.addEventListener(ev, () => { HOLD.down = false; if (HOLD.pend) { const f = HOLD.pend; HOLD.pend = false; setTimeout(f, 40); } }, true));
/* ================= Brasileirão Imobiliário: telas e rede ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } };
const MYPID = store("bi_pid") || (() => { const p = "p" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); store("bi_pid", p); return p; })();
/* ---------- camisas (avatar dos jogadores): padrões de clubes de verdade, sem escudo ---------- */
// [padrão, cor 1, cor 2, cor 3, clube] · v listras verticais, h horizontais, s faixa diagonal, c faixa central, b faixa no peito, m mangas, x metades, p lisa
const AVKITS = [
  ["h", "#c8102e", "#111111", "", "Flamengo"], ["p", "#ffffff", "#111111", "", "Corinthians"], ["p", "#006437", "#ffffff", "", "Palmeiras"], ["b", "#ffffff", "#e30613", "#111111", "São Paulo"],
  ["p", "#ffffff", "#111111", "", "Santos"], ["s", "#111111", "#ffffff", "", "Vasco"], ["v", "#8a1538", "#00613c", "#ffffff", "Fluminense"], ["v", "#111111", "#ffffff", "", "Botafogo"],
  ["v", "#0d80bf", "#111111", "#ffffff", "Grêmio"], ["p", "#e30613", "#ffffff", "", "Internacional"], ["v", "#ffffff", "#111111", "", "Atlético-MG"], ["p", "#0033a0", "#ffffff", "", "Cruzeiro"],
  ["b", "#ffffff", "#0055a4", "#e30613", "Bahia"], ["h", "#d0101b", "#0b3d91", "#ffffff", "Fortaleza"], ["h", "#d71920", "#111111", "", "Sport"], ["v", "#c8102e", "#111111", "", "Athletico-PR"],
  ["v", "#111111", "#ffffff", "", "Ceará"], ["h", "#cc1010", "#111111", "", "Vitória"],
  ["p", "#ffffff", "#e8c400", "", "Real Madrid"], ["v", "#a50044", "#004d98", "", "Barcelona"], ["p", "#6cabdd", "#ffffff", "", "Manchester City"], ["p", "#c8102e", "#ffffff", "", "Liverpool"],
  ["p", "#da291c", "#111111", "", "Manchester United"], ["m", "#ef0107", "#ffffff", "", "Arsenal"], ["p", "#034694", "#ffffff", "", "Chelsea"], ["p", "#dc052d", "#ffffff", "", "Bayern"],
  ["c", "#0a1d4a", "#d0101b", "#ffffff", "PSG"], ["v", "#ffffff", "#111111", "", "Juventus"], ["v", "#d0101b", "#111111", "", "Milan"], ["v", "#0a4aa6", "#111111", "", "Inter de Milão"],
  ["p", "#fde100", "#111111", "", "Borussia Dortmund"], ["v", "#d0101b", "#ffffff", "", "Atlético de Madrid"], ["p", "#e30613", "#ffffff", "", "Benfica"], ["v", "#1d4fa8", "#ffffff", "", "Porto"]
];
const AVKITS_BR = 18; // as 18 primeiras são do Brasil
function kitIdx(av, name) { const m = /^k(\d+)$/.exec(av || ""); if (m && AVKITS[+m[1]]) return +m[1]; let h = 0; for (const c of String(name || av || "?")) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % AVKITS.length; }
function kitSVG(k, txt) {
  const [pat, c1, c2, c3x] = AVKITS[k] || AVKITS[0], c3 = c3x || c2, id = "kt" + (kitSVG.n = (kitSVG.n || 0) + 1);
  const SH = "M30 12 L42 8 Q50 16 58 8 L70 12 L92 26 L82 44 L72 38 L72 92 L28 92 L28 38 L18 44 L8 26 Z";
  let d = "";
  if (pat === "v") for (let i = 1; i < 9; i += 2) d += `<rect x="${i * 11.1}" y="0" width="11.1" height="100" fill="${c3x && i % 4 === 3 ? c3 : c2}"/>`;
  if (pat === "h") for (let i = 1; i < 8; i += 2) d += `<rect x="0" y="${8 + i * 11}" width="100" height="11" fill="${c3x && i % 4 === 3 ? c3 : c2}"/>`;
  if (pat === "s") d = `<path d="M18 20 L34 8 L86 92 L70 92 Z" fill="${c2}"/>`;
  if (pat === "c") d = `<rect x="40" y="0" width="20" height="100" fill="${c2}"/>${c3x ? `<rect x="37" y="0" width="3" height="100" fill="${c3}"/><rect x="60" y="0" width="3" height="100" fill="${c3}"/>` : ""}`;
  if (pat === "b") d = c3x ? `<rect x="0" y="38" width="100" height="7" fill="${c2}"/><rect x="0" y="45" width="100" height="4" fill="#ffffff"/><rect x="0" y="49" width="100" height="7" fill="${c3}"/>` : `<rect x="0" y="40" width="100" height="16" fill="${c2}"/>`;
  if (pat === "m") d = `<path d="M70 12 L92 26 L82 44 L72 38 Z M30 12 L8 26 L18 44 L28 38 Z" fill="${c2}"/>`;
  if (pat === "x") d = `<rect x="50" y="0" width="50" height="100" fill="${c2}"/>`;
  const light = pat === "p" && /^#(f|e|6c|fd)/i.test(c1);
  const t = txt ? `<text x="50" y="75" text-anchor="middle" font-family="Archivo, Inter, sans-serif" font-weight="900" font-size="32" fill="${light ? "#111" : "#fff"}" stroke="rgba(0,0,0,.5)" stroke-width="${light ? 0 : 1.2}">${String(txt).replace(/[<>&"]/g, "")}</text>` : "";
  return `<svg class="kit" viewBox="4 4 92 92" aria-hidden="true"><defs><clipPath id="${id}"><path d="${SH}"/></clipPath></defs><path d="${SH}" fill="${c1}"/><g clip-path="url(#${id})">${d}</g><path d="M44 8 Q50 16 56 8 L58 9 Q50 22 42 9Z" fill="${pat === "p" ? c2 : "#fff"}"/><path d="${SH}" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="2.5"/>${t}</svg>`;
}
function kitIni(name) { const w = String(name || "?").trim().split(/\s+/); return ((w[0] || "?")[0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase(); }
/* camisa de um jogador da sala (p = {av, name}) */
function AV(p) { return p ? kitSVG(kitIdx(p.av, p.name), kitIni(p.name)) : kitSVG(0, "?"); }
/* seletor de camisa da tela inicial: Brasil e Europa */
const KSHORT = { "Manchester City": "Man. City", "Manchester United": "Man. United", "Inter de Milão": "Inter", "Borussia Dortmund": "Dortmund", "Atlético de Madrid": "Atl. Madrid", "Internacional": "Inter-RS", "Athletico-PR": "Athletico" };
function kitPicker(cur, name) {
  const k = /^k\d+$/.test(cur || "") ? kitIdx(cur, name) : -1, ini = kitIni(name || "?");
  const b = i => `<button type="button" class="${i === k ? "on" : ""}" data-a="av" data-k="k${i}" title="${AVKITS[i][4]}" aria-label="Camisa do ${AVKITS[i][4]}">${kitSVG(i, ini)}<small>${KSHORT[AVKITS[i][4]] || AVKITS[i][4]}</small></button>`;
  const all = AVKITS.map((_, i) => i);
  return `<div class="kitg"><span class="kitl">🇧🇷 Brasil</span><div class="kits">${all.slice(0, AVKITS_BR).map(b).join("")}</div><span class="kitl">🇪🇺 Europa</span><div class="kits">${all.slice(AVKITS_BR).map(b).join("")}</div>${k >= 0 ? `<span class="kitsel">Você vai jogar com a camisa do <b>${AVKITS[k][4]}</b></span>` : ""}</div>`;
}

/* ---------- troca a tela sem derrubar o campo em que a pessoa está digitando ---------- */
function setApp(html, root) {
  root = root || document.getElementById("app");
  const ae = document.activeElement;
  const typing = ae && ae.id && root.contains(ae) && (ae.tagName === "TEXTAREA" || (ae.tagName === "INPUT" && /^(text|search|email|tel|url|password|)$/.test(ae.type || "")));
  if (!typing) { root.innerHTML = html; return; }
  const tmp = root.cloneNode(false); tmp.innerHTML = html;
  const nw = tmp.querySelector("#" + (window.CSS && CSS.escape ? CSS.escape(ae.id) : ae.id));
  if (!nw || nw.tagName !== ae.tagName) { root.innerHTML = html; return; }
  const sync = (o, n) => { for (const a of [...o.attributes]) if (!n.hasAttribute(a.name) && a.name !== "value") o.removeAttribute(a.name); for (const a of [...n.attributes]) if (a.name !== "value" && o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value); };
  const walk = (o, n) => {
    if (o === ae) { sync(o, n); return true; }
    const nk = [...n.childNodes], ki = nk.findIndex(c => c === nw || (c.contains && c.contains(nw)));
    const ok = [...o.childNodes].find(c => c === ae || (c.contains && c.contains(ae)));
    if (ki < 0 || !ok || ok.nodeName !== nk[ki].nodeName) return false;
    for (const c of [...o.childNodes]) if (c !== ok) o.removeChild(c);
    nk.forEach((c, i) => { if (i < ki) o.insertBefore(c, ok); else if (i > ki) o.appendChild(c); });
    if (o !== root) sync(o, n);
    return walk(ok, nk[ki]);
  };
  if (!walk(root, tmp)) root.innerHTML = html;
}

const PAWN_COLORS = ["#f7c948", "#3fa9f5", "#ff4d61", "#19c37d", "#a98bff", "#ff8a3d", "#2fe0c0", "#ff9ecb"];
const LITS_I = [5, 15, 25, 35], UTILS_I = [12, 28];
let S = null;
// modo streamer: esconde o código da sala na tela
function codeTxt(c) { return UI.streamer ? "••••" : esc(c); }
const UI = { streamer: !!store("bi_streamer"), evq: [], ev: null, fxSeen: 0, name: store("bi_name") || "", err: "", invite: "", rules: false, sq: null, tab: "clubes", mtab: "mesa", tr: null, mute: !!store("bi_mute"), leaveAsk: false, tp: {}, anim: {}, mvSeen: {}, fxSeen: 0, floats: [] };
const NET = { ws: null, code: null, seq: Date.now(), queue: [], tries: 0, hb: null, off: 0, joined: false };

/* ---------- utilidades ---------- */
function me() { return S ? S.players.find(p => p.pid === MYPID) : null; }
function isHost() { return !!S && S.hostPid === MYPID; }
function now() { return Date.now() + (NET.off || 0); }
function pl(pid) { return (S && S.players.find(p => p.pid === pid)) || { name: "?", color: "#8d9bb4", av: "" }; }
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2800); }
function isMobile() { return window.innerWidth < 900; }
function fm(n) { const neg = n < 0; return (neg ? "−" : "") + "R$ " + String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function plural(n, a, b) { return n === 1 ? a : b; }
function online(pid) { return !S.on || S.on[pid] !== 0; }
function tag(pid, extra) { const p = pl(pid); return `<span class="tagw" style="--c:${p.color}"><i class="av">${AV(p)}</i>${esc(p.name)}${extra || ""}</span>`; }
function dlEl(d) { return d ? `<b class="clock num" data-dl="${d}">–</b>` : ""; }
function animDelay(t0) { return `animation-delay:${-Math.max(0, now() - t0)}ms`; }
function seg(key, cur, opts, dis) { return `<div class="seg">${opts.map(([v, t]) => `<button data-a="set" data-k="${key}" data-v="${v}" class="${String(cur) === String(v) ? "on" : ""}" ${dis ? "disabled" : ""}>${t}</button>`).join("")}</div>`; }
function ownerOf(i) { const o = S.own[i]; return o ? o.pid : null; }
function myProps(pid) { return Object.keys(S.own).map(Number).filter(i => S.own[i].pid === pid).sort((a, b) => a - b); }
function gIdx(g) { return BOARD.map((b, i) => b.k === "club" && b.g === g ? i : -1).filter(i => i >= 0); }
function ownsG(pid, g) { return gIdx(g).every(i => ownerOf(i) === pid); }
function isBuy(i) { const k = BOARD[i].k; return k === "club" || k === "lit" || k === "util"; }
function patr(p) { return p.money + myProps(p.pid).reduce((t, i) => t + (S.own[i].inv || BOARD[i].price), 0); }
function T() { return S && S.turn; }
function myTurn() { return !!T() && T().pid === MYPID; }
function sideOf(i) { return i % 10 === 0 ? "c" : ["b", "l", "t", "r"][Math.floor(i / 10)]; }
function r5(x) { return Math.round(x / 5) * 5; }
function clubRent(b, lvl, full) { return r5(b.price * RENT_MULT[lvl] * (b.big ? 1.25 : 1) * (full ? 2 : 1)); }
function takeCostC(i) { return r5((S.own[i].inv || BOARD[i].price) * TAKEOVER); }
function upCostC(i, l) { return r5(BOARD[i].price * UP_MULT[l]); }
function rentNow(i) {
  const b = BOARD[i], o = S.own[i]; if (!o) return 0;
  if (b.k === "club") return clubRent(b, o.lvl || 1, ownsG(o.pid, b.g));
  if (b.k === "lit") return LIT_RENT[LITS_I.filter(j => ownerOf(j) === o.pid).length - 1];
  return null;
}

/* ---------- rede (servidor na Cloudflare) ---------- */
function act(a) { if (!S) return; NET.seq++; const it = { s: NET.seq, a }; NET.queue.push(it); srvSend({ t: "in", q: [it] }); return true; }
function srvUrl(code) { return String(window.CG_SERVER).replace(/^http/, "ws").replace(/\/+$/, "") + "/room/" + code; }
function srvSend(o) { try { if (NET.ws && NET.ws.readyState === 1) NET.ws.send(JSON.stringify(o)); } catch (e) { } }
function srvConnect(code, create) {
  NET.code = code; store("bi_last", code);
  let ws; try { ws = new WebSocket(srvUrl(code)); } catch (e) { return srvRetry(); }
  NET.ws = ws;
  ws.onopen = () => { NET.tries = 0; ws.send(JSON.stringify({ t: "hello", pid: MYPID, code, create: create ? { name: UI.name } : undefined })); if (NET.queue.length) srvSend({ t: "in", q: NET.queue }); };
  ws.onmessage = ev => { let m; try { m = JSON.parse(ev.data); } catch (e) { return; } onSrv(m); };
  ws.onclose = () => { if (NET.ws === ws) { NET.ws = null; srvRetry(); } };
  clearInterval(NET.hb); NET.hb = setInterval(() => srvSend({ t: "hb" }), 15000);
}
function srvRetry() { if (!NET.code) return; NET.tries++; setTimeout(() => { if (NET.code && !NET.ws) srvConnect(NET.code, false); }, Math.min(8000, 600 * NET.tries)); }
function onSrv(m) {
  if (m.t === "nf") { UI.err = "Sala não encontrada. Confira o código."; leaveRoom(); return; }
  if (m.t === "taken") { UI.err = "Esse código já está em uso. Tente de novo."; leaveRoom(); return; }
  if (m.t === "S") {
    const prev = S; S = m.S; if (S.now) NET.off = S.now - Date.now();
    NET.queue = NET.queue.filter(it => it.s > (S.seq || 0));
    if (S.phase === "lobby" && !me() && !NET.joined && S.players.length < 8) { NET.joined = true; act({ t: "join", name: UI.name }); }
    if (me() && store("bi_av") && (me().av || "") !== store("bi_av")) act({ t: "avatar", av: store("bi_av") });
    if (prev && prev.phase !== S.phase) { window.scrollTo(0, 0); UI.sq = null; UI.tr = null; }
    if (S.phase === "lobby") NET.joined = !!me() || NET.joined;
    rememberRoom(); syncTokens(prev); queueEvents(prev); render(); effects(prev); pumpEvents();
  }
}
function rooms() { try { return JSON.parse(store("bi_rooms") || "[]").filter(r => Date.now() - r.t < 864e5).slice(0, 1); } catch (e) { return []; } }
// só guarda a sala que ainda está rolando; partida encerrada sai da lista de "voltar"
function rememberRoom() { if (!S || !me()) return; if (S.phase === "final") { if (rooms().some(r => r.code === S.code)) store("bi_rooms", JSON.stringify(rooms().filter(r => r.code !== S.code))); return; } store("bi_rooms", JSON.stringify([{ code: S.code, t: Date.now() }])); }
function leaveRoom() { UI.invite = ""; if (NET.ws && S && S.phase === "lobby" && me()) act({ t: "leave" }); if (NET.ws) { srvSend({ t: "bye" }); try { NET.ws.close(); } catch (e) { } } NET.ws = null; NET.code = null; NET.joined = false; NET.queue = []; S = null; UI.tp = {}; UI.anim = {}; store("bi_last", null); history.replaceState(null, "", location.pathname); render(); }
function newCode() { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ"; let c = ""; for (let i = 0; i < 4; i++) c += A[Math.floor(Math.random() * A.length)]; return c; }
function roomLink(code) { return location.origin + location.pathname + "?sala=" + code; }
async function copyLink() {
  const url = roomLink(S.code);
  if (navigator.share && isMobile()) { try { await navigator.share({ title: "Brasileirão Imobiliário", text: "Bora jogar Brasileirão Imobiliário! Sala " + S.code, url }); return; } catch (e) { } }
  try { await navigator.clipboard.writeText(url); toast("Link da sala copiado! Manda pros amigos."); } catch (e) { toast(url); }
}

/* ---------- ícones ---------- */
const IC = {
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>',
  sound: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  mute: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6M21 9l-5 6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
  exit: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/>',
  qr: '<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2"/>',
  swap: '<path d="M4 8h14l-4-4M20 16H6l4 4"/>',
  build: '<path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/>',
  stadium: '<ellipse cx="12" cy="9" rx="9" ry="4"/><path d="M3 9v6c0 2.2 4 4 9 4s9-1.8 9-4V9"/><path d="M8 12.6v4M16 12.6v4M12 13v4.5"/>',
  shirt: '<path d="M8 3 3 6l2 5 3-1v11h8V10l3 1 2-5-5-3c0 2-2 3-4 3S8 5 8 3z"/>',
  handshake: '<path d="m11 17 2 2a1.4 1.4 0 0 0 2-2M14 14l2.5 2.5a1.4 1.4 0 0 0 2-2L14 10l-2 2a2 2 0 0 1-3-3l3-3 4 0 5 5M3 11l4-4h3M3 11l6 6"/>',
  var: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="m8 8 2 4 2-4M14 12l1.5-4 1.5 4M14.5 10.6h2"/>',
  bag: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9a2.6 2.6 0 0 0-2.8-1.5c-1.6 0-2.8.9-2.8 2.1 0 2.9 5.8 1.6 5.8 4.6 0 1.2-1.3 2.2-3 2.2a3 3 0 0 1-3-1.7M12 6v1.5M12 16.5V18"/>',
  gavel: '<path d="m14 5 5 5M11 8l5 5M9.5 6.5l8 8M4 20l7-7M3 21h8"/>',
  bus: '<rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16M7 20v-3M17 20v-3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',
  card: '<rect x="7" y="3" width="10" height="15" rx="1.5" transform="rotate(12 12 10.5)"/>',
  go: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 20h8M9 17h6"/>',
  bank: '<path d="M3 10 12 4l9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 0 1 5.5 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  ball: '<circle cx="12" cy="12" r="9"/><path d="m12 7.5 3.4 2.5-1.3 4h-4.2l-1.3-4zM12 3v4.5M20.5 9.5l-5.1.5M17.5 19l-3.4-5M6.5 19l3.4-5M3.5 9.5l5.1.5"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>'
};
function ic(n, cls) { return `<svg class="ic ${cls || ""}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ""}</svg>`; }
const LOGO = `<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="lgb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe17f"/><stop offset="1" stop-color="#e9a514"/></linearGradient></defs>
<rect x="8" y="8" width="104" height="104" rx="22" fill="#0b1426" stroke="url(#lgb)" stroke-width="5"/>
<g stroke="#0b1426" stroke-width="2"><rect x="16" y="16" width="88" height="14" fill="#19c37d"/><rect x="16" y="90" width="88" height="14" fill="#2f6fe0"/><rect x="16" y="30" width="14" height="60" fill="#ef3b36"/><rect x="90" y="30" width="14" height="60" fill="#ffd42a"/></g>
<g stroke="#0b1426" stroke-width="1.5" fill="none" opacity=".55"><path d="M38 16v14M60 16v14M82 16v14M38 90v14M60 90v14M82 90v14M16 52h14M16 68h14M90 52h14M90 68h14"/></g>
<circle cx="60" cy="60" r="20" fill="#fff"/><path d="m60 50 7 5-2.7 8.2h-8.6L53 55z" fill="#0b1426"/><path d="M60 40v10M79 54l-12 1M72 77l-7.7-13.8M48 77l7.7-13.8M41 54l12 1" stroke="#0b1426" stroke-width="2.6"/></svg>`;

/* ---------- peças visuais ---------- */
function crest(b, cls) { return `<span class="crestf ${cls || ""}" style="--a:${b.a};--b:${b.b}">${esc(b.s)}${window.ESCUDOS !== false && TM[b.s] ? `<img src="https://tmssl.akamaized.net/images/wappen/head/${TM[b.s]}.png" alt="" loading="lazy" onerror="this.remove()">` : ""}</span>`; }
const LIT_COLOR = "#2bc0c9";
function stName(i, lvl) { const b = BOARD[i]; return lvl >= 4 && b.st ? b.st : LEVELS[lvl]; }
function artOf(i, lvl) { const b = BOARD[i]; return b.k === "lit" ? beach(b.a, b.b) : lvl >= 4 && b.st ? realStadium(b.st, b.a, b.b) : stadium(lvl, b.a, b.b, "", b.shape); }
function hasArt(b) { return b.k === "club" || b.k === "lit"; }
function sqIcon(b) { return { lit: "stadium", util: b.s === "PAT" ? "handshake" : "shirt", var: "var", mkt: "bag", tax: "coin", jail: "gavel", park: "bus", gojail: "card", go: "go" }[b.k]; }

/* ---------- tabuleiro ---------- */
const CORNER = 1.55, UNITS = CORNER * 2 + 9;
function rc(i) { if (i <= 10) return [11, 11 - i]; if (i <= 20) return [11 - (i - 10), 1]; if (i <= 30) return [1, i - 19]; return [i - 29, 11]; }
function trackCenter(k) { return k === 1 ? CORNER / 2 : k === 11 ? UNITS - CORNER / 2 : CORNER + (k - 2) + 0.5; }
function sqXY(i) { const [r, c] = rc(i); return [trackCenter(c) / UNITS * 100, trackCenter(r) / UNITS * 100]; }
function square(i) {
  const b = BOARD[i], o = S && S.own[i], sd = sideOf(i), th = T(), here = th && S.players.some(p => !p.out && p.pos === i);
  const owner = o ? pl(o.pid) : null, [r, c] = rc(i);
  const full = o && b.k === "club" && ownsG(o.pid, b.g);
  const cls = `sq k-${b.k} ${b.k === "lit" ? "k-club" : ""} s-${sd} ${o ? "owned" : ""} ${full ? "full" : ""} ${o && o.lvl >= 4 ? "lock" : ""} ${UI.sq === i ? "sel" : ""} ${th && th.step !== "moving" && pl(th.pid).pos === i && !pl(th.pid).out ? "hot" : ""} ${hlSq(i) ? "hl" : ""}`;
  const style = `grid-row:${r};grid-column:${c};${b.k === "club" ? `--g:${GROUPS[b.g].color};` : b.k === "lit" ? `--g:${LIT_COLOR};` : ""}${owner ? `--o:${owner.color};` : ""}`;
  let inner = "";
  if (sd === "c") {
    if (b.k === "go") inner = `<div class="cn go"><b>Largada</b>${ic("go")}<small>Bônus da volta<br>+${fm(LAP_BONUS)}</small></div>`;
    if (b.k === "jail") inner = `<div class="cn jail"><div class="bars">${ic("gavel")}<b>STJD</b></div><small>Só visitando</small></div>`;
    if (b.k === "park") inner = `<div class="cn park">${ic("bus")}<b>Concentração</b><small>${S && S.settings.bicho ? `Bicho: <em class="num">${fm(S.pot || 0)}</em>` : "Descanso"}</small></div>`;
    if (b.k === "gojail") inner = `<div class="cn gojail"><span class="redcard"></span><b>Expulso!</b><small>Vá para o STJD</small></div>`;
  } else if (hasArt(b)) {
    inner = `<span class="band"></span><span class="art">${crest(b, "sm")}${o ? artOf(i, o.lvl) : `<span class="sale">${b.big ? "<i>★</i>" : ""}${fm(b.price)}</span>`}</span><div class="body"><span class="nm">${esc(b.n)}</span>${o ? `<span class="pr num">${fm(rentNow(i))}</span>` : ""}</div>${o && b.k === "club" ? `<i class="lvb l${o.lvl}" title="${esc(stName(i, o.lvl))}">N${o.lvl}</i>` : ""}${o && o.lvl >= 4 ? `<i class="lk">🔒</i>` : ""}`;
  } else {
    const lab = { lit: b.n, util: b.n, var: "VAR", mkt: "Mercado da Bola", tax: b.n }[b.k];
    inner = `<div class="body">${ic(sqIcon(b), "sqi")}<span class="nm">${esc(lab)}</span>${b.price ? `<span class="pr num">${o ? (b.k === "lit" ? fm(rentNow(i)) : "dados ×" + (UTILS_I.filter(j => ownerOf(j) === o.pid).length === 2 ? 10 : 4)) : fm(b.price)}</span>` : b.amt ? `<span class="pr num">−${fm(b.amt)}</span>` : ""}</div>`;
  }
  return `<button class="${cls}" style="${style}" data-a="sq" data-i="${i}" aria-label="${esc(b.n)}">${inner}${owner ? `<i class="own" title="${esc(owner.name)}"><b>${AV(owner)}</b></i>` : ""}</button>`;
}
function hlSq(i) { return UI.tr && (UI.tr.give.includes(i) || UI.tr.get.includes(i)); }
function boardHTML() {
  const th = T(), busy = th && (["buy", "auction", "card", "pickpen"].includes(th.step) || (th.pid === MYPID && me() && me().money < 0));
  return `<div class="boardwrap"><div class="board" id="board">${BOARD.map((b, i) => square(i)).join("")}<div class="center ${busy ? "busy" : ""}">${centerHTML()}</div></div></div>`;
}

/* ---------- peões (camada que não é redesenhada) ---------- */
function pawnSVG(p) {
  const id = "pw" + p.pid.replace(/[^a-z0-9]/gi, "");
  return `<svg class="pawn3" viewBox="0 0 40 52" aria-hidden="true"><defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".25" stop-color="${p.color}"/><stop offset="1" stop-color="${p.color}" stop-opacity="1"/></radialGradient><linearGradient id="${id}d" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>
    <ellipse cx="20" cy="48" rx="15" ry="4" fill="rgba(0,0,0,.45)"/><path d="M6 46c0-4 3-6 7-7l2-13h10l2 13c4 1 7 3 7 7z" fill="url(#${id})" stroke="rgba(0,0,0,.35)"/><path d="M6 46c0-4 3-6 7-7l2-13h10l2 13c4 1 7 3 7 7z" fill="url(#${id}d)"/>
    <rect x="11" y="24" width="18" height="4" rx="2" fill="url(#${id})" stroke="rgba(0,0,0,.3)"/><circle cx="20" cy="14" r="11" fill="url(#${id})" stroke="rgba(0,0,0,.35)"/><circle cx="16" cy="10" r="3" fill="#fff" opacity=".55"/></svg>`;
}
function tokLayer() { if (!UI.tokL) { UI.tokL = document.createElement("div"); UI.tokL.id = "toks"; UI.tokL.className = "toks"; } return UI.tokL; }
function syncTokens(prev) {
  if (!S || S.phase !== "game") return;
  const th = S.turn;
  S.players.forEach(p => {
    if (UI.tp[p.pid] == null) { UI.tp[p.pid] = p.pos; return; }
    const mv = th && th.pid === p.pid ? th.mv : null;
    if (mv && UI.mvSeen[p.pid] !== mv.t) {
      UI.mvSeen[p.pid] = mv.t; const path = [];
      if (mv.jump || !mv.n) path.push(p.pos); else { const s = mv.n > 0 ? 1 : -1; for (let k = 1; k <= Math.abs(mv.n); k++) path.push(((mv.from + s * k) % 40 + 40) % 40); }
      if (path[path.length - 1] !== p.pos) path.push(p.pos);
      UI.tp[p.pid] = mv.from; UI.anim[p.pid] = { path, next: 0 };
    } else if (!UI.anim[p.pid] && UI.tp[p.pid] !== p.pos) UI.tp[p.pid] = p.pos;
  });
}
function placeTokens() {
  const board = document.getElementById("board"); if (!board || !S || S.phase !== "game") return;
  const L = tokLayer(); if (L.parentNode !== board) board.appendChild(L);
  const live = S.players.filter(p => !p.out), groups = {};
  live.forEach(p => { const at = UI.tp[p.pid] != null ? UI.tp[p.pid] : p.pos; (groups[at] = groups[at] || []).push(p.pid); });
  const seen = new Set();
  live.forEach(p => {
    seen.add(p.pid); let el = L.querySelector(`[data-p="${p.pid}"]`);
    if (!el) { el = document.createElement("div"); el.className = "tok"; el.dataset.p = p.pid; L.appendChild(el); }
    const at = UI.tp[p.pid] != null ? UI.tp[p.pid] : p.pos, g = groups[at], k = g.indexOf(p.pid), n = g.length;
    let [x, y] = sqXY(at);
    if (at === 10 && p.jail) { x -= 1.6; y -= 1.6; } else if (at === 10) { x += 2.4; y += 2.4; }
    const spread = n > 1 ? 1.9 : 0, cols = Math.min(n, 4), row = Math.floor(k / 4), col = k % 4, rows = Math.ceil(n / 4);
    x += (col - (cols - 1) / 2) * spread; y += (row - (rows - 1) / 2) * spread * 1.2;
    el.style.left = x + "%"; el.style.top = y + "%"; el.style.setProperty("--c", p.color);
    if (el.dataset.c !== p.color + (p.av || "")) { el.dataset.c = p.color + (p.av || ""); el.innerHTML = pawnSVG(p) + `<span class="tav">${AV(p)}</span>`; }
    el.classList.toggle("turn", !!T() && T().pid === p.pid); el.classList.toggle("me", p.pid === MYPID); el.classList.toggle("jailed", !!p.jail);
  });
  L.querySelectorAll(".tok").forEach(el => { if (!seen.has(el.dataset.p)) el.remove(); });
}
setInterval(() => {
  if (!S || S.phase !== "game") return; let moved = false;
  Object.entries(UI.anim).forEach(([pid, a]) => {
    if (Date.now() < a.next) return;
    const nx = a.path.shift(); if (nx == null) { delete UI.anim[pid]; return; }
    UI.tp[pid] = nx; a.next = Date.now() + 215; moved = true; if (a.path.length) SFX.step(); else SFX.land();
    const el = document.querySelector(`.tok[data-p="${pid}"]`); if (el) { el.classList.remove("hop"); void el.offsetWidth; el.classList.add("hop"); }
  });
  if (moved) placeTokens();
}, 40);

/* ---------- dados ---------- */
const FACE_ROT = { 1: "rotateX(0deg) rotateY(0deg)", 2: "rotateX(-90deg)", 3: "rotateY(-90deg)", 4: "rotateY(90deg)", 5: "rotateX(90deg)", 6: "rotateY(180deg)" };
function die(v, k, rolling, t0) {
  const face = n => `<i class="f f${n}">${[...Array(n)].map(() => "<b></b>").join("")}</i>`;
  return `<div class="die ${rolling ? "roll" : ""}" style="${rolling ? animDelay(t0) + ";" : ""}--end:${FACE_ROT[v] || FACE_ROT[1]};--k:${k}"><div class="cube" style="transform:${FACE_ROT[v] || FACE_ROT[1]}">${[1, 2, 3, 4, 5, 6].map(face).join("")}</div></div>`;
}
function diceHTML() {
  const th = T(), d = th && th.dice ? th.dice : [5, 6], rolling = th && th.rollT && now() - th.rollT < 900;
  return `<div class="dice ${th && th.dice ? "" : "idle"}">${die(d[0], 0, rolling, th && th.rollT)}${die(d[1], 1, rolling, th && th.rollT)}</div>`;
}

/* ---------- centro do tabuleiro (ações) ---------- */
function centerHTML() {
  if (!S) return "";
  if (S.phase === "final") return `<div class="cbrand">${LOGO}<b>Fim de jogo</b></div>`;
  const th = T(); if (!th) return "";
  const p = pl(th.pid), mine = th.pid === MYPID, my = me();
  const head = `<div class="turnhead"><span class="who" style="--c:${p.color}"><i>${AV(p)}</i><b>${mine ? "Sua vez" : esc(p.name)}</b></span>${th.step === "auction" || th.step === "pen" ? "" : dlEl(th.dl)}</div>`;
  let body = "";
  if (th.step === "roll") {
    const jailOpts = mine && p.jail ? `<div class="jailbox"><span>${ic("gavel")} Você está suspenso pelo STJD (tentativa ${p.jt + 1}/3)</span><div class="row cen"><button class="btn sm" data-a="jailpay" ${p.money < 50 ? "disabled" : ""}>Pagar ${fm(50)}</button>${p.free ? `<button class="btn sm green" data-a="jailcard">Usar efeito suspensivo</button>` : ""}</div></div>` : "";
    body = diceHTML() + (mine ? `${th.again ? `<div class="kick2">Dupla! Role de novo</div>` : ""}${jailOpts}${my.money < 0 ? debtBox(my) : `<button class="btn gold big rollbtn" data-a="roll">${ic("dice")} ${p.jail ? "Tentar a dupla" : "Rolar os dados"}</button>`}`
      : `<div class="wait">${p.jail ? "Suspenso pelo STJD. " : ""}Esperando ${esc(p.name)} rolar os dados…</div>`);
  } else if (th.step === "moving") {
    body = diceHTML() + `<div class="wait big num">${th.dice ? th.dice[0] + th.dice[1] : ""} ${th.dice ? "casas" : ""}</div>`;
  } else if (th.step === "buy") {
    const i = p.pos, b = BOARD[i];
    body = `<div class="offerbox">${deedMini(i)}${mine ? `<div class="col cen"><button class="btn gold big" data-a="buy" ${my.money < b.price ? "disabled" : ""}>Comprar por ${fm(b.price)}</button>${my.money < b.price ? `<span class="small bad">Você não tem dinheiro suficiente</span>` : ""}<button class="btn ghost sm" data-a="pass">${S.settings.leilao ? "Não comprar (vai a leilão)" : "Não comprar"}</button></div>` : `<div class="wait">${esc(p.name)} está pensando se compra o ${esc(b.n)}…</div>`}</div>`;
  } else if (th.step === "takeover") {
    const i = p.pos, b = BOARD[i], o = S.own[i], c = takeCostC(i);
    body = `<div class="offerbox">${bigDeed(i)}<div class="col cen choice"><span class="kick2">🔁 Recompra</span>${mine ? `<span class="small">Você pagou o ingresso. Quer tomar o ${esc(b.n)} de ${esc(pl(o.pid).name)}?</span><button class="btn gold big" data-a="takeover" ${my.money < c ? "disabled" : ""}>Recomprar por ${fm(c)}</button><span class="small muted">O dinheiro vai todo para ${esc(pl(o.pid).name)}. O estádio continua no mesmo nível.</span><button class="btn ghost sm" data-a="skip">Agora não</button>` : `<div class="wait">${esc(p.name)} pode recomprar o ${esc(b.n)} de ${esc(pl(o.pid).name)} por ${fm(c)}…</div>`}</div></div>`;
  } else if (th.step === "upgrade") {
    const i = p.pos, b = BOARD[i], o = S.own[i], c = upCostC(i, o.lvl + 1);
    body = `<div class="upbox"><span class="kick2">🏗️ Obra no ${esc(b.n)}</span><div class="uprow"><div class="upst">${artOf(i, o.lvl)}<small>${stName(i, o.lvl)}</small></div><span class="arrow">➜</span><div class="upst next">${artOf(i, o.lvl + 1)}<small>${stName(i, o.lvl + 1)}</small></div></div>
      <div class="small">Ingresso: ${fm(clubRent(b, o.lvl, ownsG(o.pid, b.g)))} ➜ <b class="ok">${fm(clubRent(b, o.lvl + 1, ownsG(o.pid, b.g)))}</b>${o.lvl + 1 === 4 ? " · 🔒 ninguém mais recompra" : ""}</div>
      ${mine ? `<div class="row cen"><button class="btn gold big" data-a="upgrade" ${my.money < c ? "disabled" : ""}>Construir por ${fm(c)}</button><button class="btn ghost sm" data-a="skip">Agora não</button></div>` : `<div class="wait">${esc(p.name)} está decidindo se constrói…</div>`}</div>`;
  } else if (th.step === "card" && th.card) {
    body = cardHTML(th.card);
  } else if (th.step === "auction" && th.auc) {
    body = auctionHTML(th.auc);
  } else if (th.step === "pickpen") {
    body = `<div class="penpick"><div class="kick2">⚽ Disputa de pênaltis valendo ${fm(th.pen ? th.pen.prize : 150)}</div>${mine ? `<span class="small muted">Escolha quem vai encarar:</span><div class="row cen">${S.players.filter(x => !x.out && x.pid !== MYPID).map(x => `<button class="btn sm" data-a="penpick" data-k="${x.pid}" style="--c:${x.color}">${tag(x.pid)}</button>`).join("")}</div>` : `<div class="wait">${esc(p.name)} está escolhendo o adversário…</div>`}${dlEl(th.dl)}</div>`;
  } else if (th.step === "pen") {
    body = `<div class="wait">⚽ Disputa de pênaltis rolando…</div>`;
  } else if (th.step === "end") {
    body = diceHTML() + lastLines() + (mine && my.money < 0 ? debtBox(my) : `<div class="passbar"><span class="wait small">${mine ? "Sua jogada acabou. Passando a vez…" : `Fim da jogada de ${esc(p.name)}…`}</span>${mine ? `<button class="btn sm ghost" data-a="end">Passar agora</button>` : ""}</div>`);
  }
  return `<div class="wm">Brasileirão<b>Imobiliário</b></div><div class="lights"><i></i><i></i><i></i><i></i></div>` + head + `<div class="cbody">${body}</div>` + centerFoot() + eventHTML();
}
function centerFoot() {
  const left = S.endAt ? `<span class="pill">${ic("clock")} <b class="num" data-end="${S.endAt}">–</b></span>` : "";
  return `<div class="cfoot">${left}${S.settings.bicho ? `<span class="pill" title="Bicho acumulado na Concentração">💰 ${fm(S.pot || 0)}</span>` : ""}<span class="pill">Rodada ${Math.max(1, Math.ceil((T().n || 1) / Math.max(1, S.players.filter(p => !p.out).length)))}</span></div>`;
}
function lastLines() {
  const L = S.log.slice(-2).filter(l => l.k !== "dice");
  return L.length ? `<div class="lastl">${L.map(l => `<div class="k-${l.k}">${esc(l.txt)}</div>`).join("")}</div>` : "";
}
function debtBox(my) {
  return `<div class="debt"><b>Você está devendo ${fm(-my.money)}</b><span class="small">Venda propriedades ao banco (metade do valor) ou negocie para pagar. Se não der, declare falência.</span><div class="row cen"><button class="btn sm" data-a="tab" data-k="clubes">Vender propriedades</button><button class="btn sm red" data-a="bankrupt">${UI.bkAsk ? "Confirmar falência" : "Declarar falência"}</button></div></div>`;
}
function cardHTML(c) {
  const v = c.kind === "var", card = c.card || {};
  return `<div class="gcard ${v ? "var" : "mkt"}" style="${animDelay(c.t)}"><div class="gtop">${ic(v ? "var" : "bag")}<span>${v ? "Revisão do VAR" : "Mercado da Bola"}</span></div><h3>${esc(card.t)}</h3><p>${esc(card.d)}</p></div>`;
}
function auctionHTML(a) {
  const b = BOARD[a.i], my = me(), can = my && !my.out;
  const inc = [10, 50, 100].map(x => `<button class="btn sm" data-a="bid" data-v="${a.bid + x}" ${!can || my.money < a.bid + x ? "disabled" : ""}>+${x}</button>`).join("");
  return `<div class="auc"><div class="kick2">🔨 Leilão</div><div class="aucrow">${deedMini(a.i, true)}<div class="col cen"><span class="small muted">Maior lance</span><b class="bid num">${a.bid ? fm(a.bid) : "—"}</b>${a.by ? tag(a.by, a.by === MYPID ? " (você)" : "") : `<span class="small muted">Sem lances ainda</span>`}<b class="clock num" data-dl="${a.dl}">–</b></div></div>${can ? `<div class="row cen">${inc}<input type="number" id="bidv" min="${a.bid + 1}" step="10" placeholder="Outro valor" class="bidin"><button class="btn sm gold" data-a="bidc">Dar lance</button></div>` : ""}</div>`;
}
function bigDeed(i) { // carta do clube com o estádio desenhado
  const b = BOARD[i], o = S.own[i], lvl = o ? o.lvl : 1;
  if (!hasArt(b)) return deedMini(i, true);
  const gname = b.k === "lit" ? "Litoral · " + b.city : GROUPS[b.g].name, gcol = b.k === "lit" ? LIT_COLOR : GROUPS[b.g].color;
  return `<button class="bdeed ${b.big ? "big" : ""}" data-a="sq" data-i="${i}" style="--g:${gcol};--a:${b.a};--b:${b.b}"><div class="bdtop">${crest(b)}<div><small>${esc(gname)}${b.big ? " · ★ clube grande" : ""}</small><b>${esc(b.n)}</b></div></div><div class="bdart">${artOf(i, lvl)}<span class="lvtag">${b.k === "lit" ? esc(b.st) : o ? stName(i, lvl) : "À venda"}</span></div><div class="drow"><span>${o ? "Ingresso agora" : "Preço"}</span><b class="num">${o ? fm(rentNow(i)) : fm(b.price)}</b></div></button>`;
}
function deedMini(i, small) {
  const b = BOARD[i];
  if (!small && hasArt(b)) return bigDeed(i);
  const top = b.k === "club" ? `<div class="dtop" style="--g:${GROUPS[b.g].color}">${crest(b)}<div><small>${esc(GROUPS[b.g].name)}</small><b>${esc(b.n)}</b></div></div>`
    : b.k === "lit" ? `<div class="dtop" style="--g:${LIT_COLOR}">${crest(b)}<div><small>Litoral · ${esc(b.city)}</small><b>${esc(b.n)}</b></div></div>`
    : `<div class="dtop dk-${b.k}">${ic(sqIcon(b), "dico")}<div><small>Patrocínio</small><b>${esc(b.n)}</b></div></div>`;
  return `<button class="deedm ${small ? "sm" : ""}" data-a="sq" data-i="${i}">${top}<div class="drow"><span>Preço</span><b class="num">${fm(b.price)}</b></div><div class="drow"><span>Ingresso</span><b class="num">${b.k === "club" ? fm(clubRent(b, 1)) : b.k === "lit" ? fm(25) + " a " + fm(200) : "4× ou 10× os dados"}</b></div><span class="small muted">Ver detalhes</span></button>`;
}

/* ---------- eventos animados (compra, obra, recompra, estado completo, volta) ---------- */
const EV_MS = { turn: 1400, buy: 2300, up: 2800, take: 2600, state: 2800, lap: 2000 };
function queueEvents(prev) {
  const L = S.fxl || [];
  if (!prev || UI.fxRoom !== S.uid) { UI.fxRoom = S.uid; UI.fxSeen = L.length ? L[L.length - 1].id : 0; return; }
  L.filter(f => f.id > UI.fxSeen).forEach(f => { if (EV_MS[f.k]) UI.evq.push(f); });
  if (L.length) UI.fxSeen = Math.max(UI.fxSeen, L[L.length - 1].id);
  const th = T(), pt = prev.turn;
  if (th && pt && th.pid !== pt.pid) UI.evq.push({ k: "turn", pid: th.pid });
  if (UI.evq.length > 6) UI.evq = UI.evq.slice(-6);
}
function pumpEvents() {
  const t = Date.now();
  if (UI.ev && t - UI.ev.t0 > (EV_MS[UI.ev.k] || 2000)) { UI.ev = null; render(); }
  if (!UI.ev && UI.evq.length) { UI.ev = Object.assign({ t0: t }, UI.evq.shift()); evSound(UI.ev); render(); }
}
setInterval(pumpEvents, 120);
function evSound(e) { ({ buy: SFX.cash, up: SFX.build, take: SFX.take, state: SFX.goal, lap: SFX.cash, turn: () => e.pid === MYPID && SFX.turn() }[e.k] || (() => { }))(); }
function eventHTML() {
  const e = UI.ev; if (!e || !S) return ""; const d = `animation-delay:${-(Date.now() - e.t0)}ms;--dur:${EV_MS[e.k]}ms`;
  const b = e.i != null ? BOARD[e.i] : null, who = e.pid ? pl(e.pid) : null;
  let h = "";
  if (e.k === "turn") h = `<div class="evbig" style="--c:${who.color}"><span class="evav">${AV(who)}</span><b>${e.pid === MYPID ? "Sua vez!" : "Vez de " + esc(who.name)}</b></div>`;
  if (e.k === "buy") h = `<span class="evk">${e.auc ? "🔨 Arrematou!" : "Comprou!"}</span>${hasArt(b) ? `<div class="evart pop">${artOf(e.i, 1)}</div>` : `<div class="evico">${ic(sqIcon(b))}</div>`}<b class="evt1">${hasArt(b) ? crest(b) : ""} ${esc(b.n)}</b>${tag(e.pid)}`;
  if (e.k === "up") h = `<span class="evk">🏗️ Obra concluída!</span><div class="evart rise">${artOf(e.i, e.lvl)}</div><b class="evt1">${esc(stName(e.i, e.lvl))}</b><span class="lvline">${[1, 2, 3, 4].map(l => `<i class="${l <= e.lvl ? "on" : ""}"></i>`).join("")}<em>Nível ${e.lvl} de 4</em></span><span class="evt2">${esc(b.n)} · ${e.lvl === 4 ? "🔒 ninguém recompra mais" : "ingresso " + fm(clubRent(b, e.lvl, ownsG(e.pid, b.g)))}</span>`;
  if (e.k === "take") h = `<span class="evk hot">🔁 Recompra!</span>${hasArt(b) ? `<div class="evart shake">${artOf(e.i, S.own[e.i] ? S.own[e.i].lvl : 1)}</div>` : `<div class="evico">${ic(sqIcon(b))}</div>`}<b class="evt1">${hasArt(b) ? crest(b) : ""} ${esc(b.n)}</b><div class="row cen">${tag(e.from)}<span class="evarrow">➜</span>${tag(e.pid)}</div><span class="evt2 num">${fm(e.amt)}</span>`;
  if (e.k === "state") { const g = GROUPS[e.g]; h = `<span class="evk gold">⭐ Estado completo!</span><b class="evt1 st" style="--g:${g.color}">${esc(g.name)}</b><div class="row cen">${gIdx(g.id).map(i => crest(BOARD[i], "lg")).join("")}</div><span class="evt2">Ingresso em dobro em todos os clubes · ${tag(e.pid)}</span>`; }
  if (e.k === "lap") h = `<span class="evk">🏁 Volta completa!</span><b class="evt1 money num">+${fm(LAP_BONUS)}</b><span class="evt2">${tag(e.pid)} ${e.n}ª volta</span>`;
  return `<div class="evt k-${e.k}" style="${d}"><div class="evbox" style="${d}">${h}</div>${["buy", "up", "state", "take"].includes(e.k) ? `<div class="burst" style="${d}">${Array.from({ length: 14 }, (_, k) => `<i style="--r:${k * 360 / 14}deg"></i>`).join("")}</div>` : ""}</div>`;
}

/* ---------- pênaltis (tela cheia) ---------- */
const KEEPER = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 30 L36 46 M86 30 L64 46" stroke="#ffd42a" stroke-width="9" stroke-linecap="round"/><circle cx="12" cy="28" r="8" fill="#fff" stroke="#0b1426" stroke-width="3"/><circle cx="88" cy="28" r="8" fill="#fff" stroke="#0b1426" stroke-width="3"/><rect x="34" y="38" width="32" height="34" rx="9" fill="#ffd42a" stroke="#0b1426" stroke-width="3"/><path d="M40 72v20M60 72v20" stroke="#0b1426" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="24" r="12" fill="#f1c7a1" stroke="#0b1426" stroke-width="3"/><text x="50" y="62" font-size="16" font-weight="900" text-anchor="middle" fill="#0b1426" font-family="Arial">1</text></svg>`;
function penModal() {
  const th = T(); if (!th || th.step !== "pen" || !th.pen) return penResultModal();
  const pen = th.pen, last = pen.showT ? pen.kicks[pen.kicks.length - 1] : null;
  const role = MYPID === pen.kicker ? "kick" : MYPID === pen.keeper ? "keep" : null, chose = pen.ch[MYPID] != null;
  const sc = pid => pen.kicks.filter(k => k.k === pid).map(k => `<i class="${k.g ? "g" : "m"}"></i>`).join("") + `<i class="e"></i>`.repeat(Math.max(0, 3 - pen.kicks.filter(k => k.k === pid).length));
  const A = pen.kicks.filter(k => k.k === pen.a && k.g).length, B = pen.kicks.filter(k => k.k === pen.b && k.g).length;
  const zones = ["Esquerda", "Meio", "Direita"];
  const ballX = last ? [22, 50, 78][last.kc] : 50, keepX = last ? [24, 50, 76][last.sv] : 50;
  return `<div class="modal penm"><div class="penbox">
    <div class="penhead"><div class="pside">${tag(pen.a)}<div class="pk">${sc(pen.a)}</div></div><b class="pscore num">${A} <small>×</small> ${B}</b><div class="pside r">${tag(pen.b)}<div class="pk">${sc(pen.b)}</div></div></div>
    <div class="goal ${last ? (last.g ? "isgoal" : "saved") : ""}"><div class="net"></div><div class="keeper" style="left:${keepX}%" data-dir="${last ? last.sv : 1}">${KEEPER}</div><div class="ballp ${last ? "shot" : ""}" style="--bx:${ballX}%;${last ? animDelay(pen.showT) : ""}"></div>
      ${last ? `<div class="penres ${last.g ? "g" : "m"}" style="${animDelay(pen.showT + 500)}">${last.g ? "GOOOL!" : "DEFENDEU!"}</div>` : ""}</div>
    <div class="penwho">${tag(pen.kicker)} bate · ${tag(pen.keeper)} defende ${pen.showT ? "" : `<b class="clock num" data-dl="${pen.dl}">–</b>`}</div>
    ${!pen.showT && role ? (chose ? `<div class="wait">Escolha feita. Esperando ${esc(pl(role === "kick" ? pen.keeper : pen.kicker).name)}…</div>` : `<div class="kick2">${role === "kick" ? "Onde você vai bater?" : "Pra onde você vai pular?"}</div><div class="zones">${zones.map((z, k) => `<button class="btn big" data-a="pen" data-v="${k}">${z}</button>`).join("")}</div>`)
      : !pen.showT ? `<div class="wait">${(pen.chosen || []).length}/2 escolheram…</div>` : ""}
    <span class="small muted">Valendo ${fm(pen.prize)} · melhor de 3 cobranças para cada, depois alternadas</span></div></div>`;
}
function penResultModal() {
  const th = T(); const r = th && th.penLast; if (!r || now() - r.t > 3500) return "";
  const w = r.A > r.B ? r.a : r.B > r.A ? r.b : null;
  return `<div class="modal penm fade" style="${animDelay(r.t)}"><div class="penbox fin"><div class="kick2">Fim da disputa</div><b class="pscore num">${r.A} <small>×</small> ${r.B}</b>${w ? `<h2>${esc(pl(w).name)} venceu!</h2>` : `<h2>Empate</h2>`}</div></div>`;
}

/* ---------- painel lateral ---------- */
function playersPanel(bare) {
  const ord = (S.order || []).map(pl).filter(p => p.pid);
  const live = ord.length ? ord : S.players;
  return `<div class="${bare ? "" : "card "}col plist">${bare ? "" : `<div class="row"><h3 class="icb">${ic("users")} Jogadores</h3></div>`}${live.map(p => {
    const props = myProps(p.pid), full = GROUPS.filter(g => ownsG(p.pid, g.id));
    return `<button class="prow ${T() && T().pid === p.pid ? "turn" : ""} ${p.out ? "out" : ""} ${online(p.pid) ? "" : "off"} ${p.pid === MYPID ? "mine" : ""}" style="--c:${p.color}" data-a="who" data-k="${p.pid}">
      <span class="pava">${AV(p)}</span><span class="pinfo"><b>${esc(p.name)}${p.pid === MYPID ? ` <em>você</em>` : ""}</b><small>${p.out ? "Faliu" : `${props.length} ${plural(props.length, "propriedade", "propriedades")}`}${p.jail ? " · 🟥 STJD" : ""}${p.free ? " · 📄×" + p.free : ""}${!online(p.pid) && !p.out ? " · offline" : ""}</small>
      ${full.length ? `<span class="gdots">${full.map(g => `<i style="--g:${g.color}" title="${esc(g.name)}"></i>`).join("")}</span>` : ""}</span>
      <span class="pmoney num ${p.money < 0 ? "bad" : ""}" data-m="${p.pid}">${p.out ? "—" : fm(p.money)}</span></button>`;
  }).join("")}</div>`;
}
function winTracker(pid) {
  if (!S.settings.inst) return "";
  const lit = LITS_I.filter(i => ownerOf(i) === pid).length, full = GROUPS.filter(g => ownsG(pid, g.id)).length;
  const sides = [0, 1, 2, 3].map(s => { const sq = []; for (let i = s * 10 + 1; i < s * 10 + 10; i++) if (isBuy(i)) sq.push(i); return [sq.filter(i => ownerOf(i) === pid).length, sq.length]; }).sort((a, b) => b[0] / b[1] - a[0] / a[1])[0];
  const bar = (n, m, lab) => `<div class="wt"><span>${lab}</span><div class="wbar"><i style="width:${n / m * 100}%"></i></div><b class="num">${n}/${m}</b></div>`;
  return `<div class="wtrack"><span class="small muted">Caminho para a vitória</span>${bar(lit, 4, "Clubes do Litoral")}${bar(full, 3, "Estados completos")}${bar(sides[0], sides[1], "Melhor linha")}</div>`;
}
function clubsPanel(pid) {
  pid = pid || MYPID; const p = pl(pid), mine = pid === MYPID, props = myProps(pid);
  const byG = {}; props.forEach(i => { const b = BOARD[i], key = b.k === "club" ? "g" + b.g : b.k; (byG[key] = byG[key] || []).push(i); });
  const order = GROUPS.map(g => "g" + g.id).concat(["lit", "util"]);
  const rows = order.filter(k => byG[k]).map(k => {
    const list = byG[k], g = k[0] === "g" ? GROUPS[+k.slice(1)] : null, total = g ? gIdx(g.id).length : k === "lit" ? 4 : 2;
    return `<div class="grp" style="--g:${g ? g.color : k === "lit" ? LIT_COLOR : "#c9a7ff"}"><div class="ghead"><b>${g ? esc(g.name) : k === "lit" ? "Litoral" : "Patrocínios"}</b><span class="pill ${list.length === total ? "full" : ""}">${list.length}/${total}${list.length === total ? " ✓" : ""}</span></div>${list.map(i => clubLine(i, mine)).join("")}</div>`;
  }).join("");
  return `${mine ? winTracker(pid) : `<div class="row"><span class="small muted">Clubes de</span>${tag(pid)}<span class="spacer"></span><button class="btn sm ghost" data-a="who" data-k="${MYPID}">Ver os meus</button></div>`}${rows || `<div class="empty">${mine ? "Você ainda não tem nenhum clube. Caiu num clube sem dono? Compra!" : esc(p.name) + " ainda não tem nenhum clube."}</div>`}`;
}
function clubActs(i, mine) {
  const my = me(); if (!mine || S.phase !== "game" || !my || my.out) return "";
  return `<button class="btn sm ${my.money < 0 ? "red" : "ghost"}" data-a="sellbank" data-i="${i}" title="O banco paga metade do que foi investido">Vender ao banco +${fm(Math.floor((S.own[i].inv || BOARD[i].price) / 2))}</button>`;
}
function clubLine(i, mine) {
  const b = BOARD[i], o = S.own[i], my = me(), acts = mine && my && my.money < 0 ? clubActs(i, mine) : "";
  const r = rentNow(i);
  const info = o.lvl >= 4 || b.k === "lit" ? "🔒 protegido" : `recompra ${fm(takeCostC(i))}`;
  return `<div class="cline"><button class="clb" data-a="sq" data-i="${i}">${hasArt(b) ? `<span class="mst">${artOf(i, o.lvl)}</span>` : `<span class="mst ico">${ic(sqIcon(b), "sqi")}</span>`}<span class="cn2"><b>${hasArt(b) ? crest(b, "xs") + " " : ""}${esc(b.n)}${b.big ? ` <em class="bigs">★</em>` : ""}</b><small>${b.k === "club" ? stName(i, o.lvl) + " · " : b.k === "lit" ? esc(b.st) + " · " : ""}${r != null ? "ingresso " + fm(r) : "dados × " + (UTILS_I.filter(j => ownerOf(j) === o.pid).length === 2 ? 10 : 4)} · ${info}</small></span></button>${acts ? `<div class="cacts">${acts}</div>` : ""}</div>`;
}
function tradePanel() {
  const my = me(); if (!my || my.out) return `<div class="empty">Só quem está jogando pode negociar.</div>`;
  const others = S.players.filter(p => !p.out && p.pid !== MYPID);
  const inc = S.trades.filter(x => x.to === MYPID), out = S.trades.filter(x => x.from === MYPID);
  const tl = x => `<div class="tlist">${x.give.map(i => `<span>${BOARD[i].k === "club" ? crest(BOARD[i], "xs") : ""}${esc(BOARD[i].n)}</span>`).join("")}${x.gm ? `<span class="money num">${fm(x.gm)}</span>` : ""}${!x.give.length && !x.gm ? `<span class="muted">nada</span>` : ""}</div>`;
  const offerCard = (x, incoming) => `<div class="prop ${incoming ? "in" : "out"}"><div class="row">${incoming ? `${tag(x.from)} <span class="small muted">te propôs:</span>` : `<span class="small muted">Você propôs para</span> ${tag(x.to)}`}</div>
    <div class="ox"><div><small>${incoming ? "Você recebe" : "Você dá"}</small>${tl(x)}</div>${ic("swap")}<div><small>${incoming ? "Você dá" : "Você recebe"}</small>${tl({ give: x.get, gm: x.tm })}</div></div>
    <div class="row">${incoming ? `<button class="btn sm gold" data-a="tacc" data-k="${x.id}">Aceitar</button><button class="btn sm red" data-a="trej" data-k="${x.id}">Recusar</button>` : `<span class="small muted">Esperando resposta…</span><span class="spacer"></span><button class="btn sm ghost" data-a="tcan" data-k="${x.id}">Cancelar</button>`}</div></div>`;
  let form = "";
  if (!others.length) form = "";
  else if (!UI.tr) form = `<div class="col"><span class="small muted">Proponha uma troca de clubes e dinheiro com outro jogador:</span><div class="row">${others.map(p => `<button class="btn sm" data-a="trnew" data-k="${p.pid}">${tag(p.pid)}</button>`).join("")}</div></div>`;
  else {
    const tr = UI.tr, them = pl(tr.to);
    const tradeable = pid => myProps(pid);
    const pick = (pid, key) => tradeable(pid).map(i => `<button class="pk2 ${tr[key].includes(i) ? "on" : ""}" data-a="trpick" data-k="${key}" data-i="${i}">${hasArt(BOARD[i]) ? crest(BOARD[i], "xs") : ic(sqIcon(BOARD[i]), "sqi")}<span>${esc(BOARD[i].n)}</span>${BOARD[i].k === "club" ? `<em>nível ${S.own[i].lvl}</em>` : ""}</button>`).join("") || `<span class="small muted">Nada para negociar</span>`;
    form = `<div class="tform"><div class="row"><b>Proposta para</b> ${tag(tr.to)}<span class="spacer"></span><button class="btn sm ghost" data-a="trclose">Fechar</button></div>
      <div class="grid2"><div class="col"><small class="muted">Você dá</small><div class="picks">${pick(MYPID, "give")}</div><label class="f">Dinheiro que você dá<input type="number" id="trgm" min="0" max="${Math.max(0, my.money)}" step="10" value="${tr.gm || ""}" placeholder="R$ 0"></label></div>
      <div class="col"><small class="muted">${esc(them.name)} dá</small><div class="picks">${pick(tr.to, "get")}</div><label class="f">Dinheiro que ${esc(them.name)} dá<input type="number" id="trtm" min="0" max="${Math.max(0, them.money)}" step="10" value="${tr.tm || ""}" placeholder="R$ 0"></label></div></div>
      <span class="small muted">O estádio vai junto com o clube. Os clubes marcados também acendem no tabuleiro.</span>
      <button class="btn gold" data-a="trsend">Enviar proposta</button></div>`;
  }
  return `${inc.map(x => offerCard(x, true)).join("")}${form}${out.map(x => offerCard(x, false)).join("")}`;
}
function logPanel() {
  const L = S.log.slice(-40).reverse();
  return `<div class="glog">${L.map(l => `<div class="k-${l.k}">${esc(l.txt)}</div>`).join("") || `<span class="muted small">Nada ainda.</span>`}</div>`;
}
function chatBox() { return `<div class="chat col"><div class="msgs">${(S.chat || []).map(c => `<div><b style="color:${c.c}">${esc(c.n)}:</b> ${esc(c.txt)}</div>`).join("") || `<span class="muted small">Ninguém falou nada ainda.</span>`}</div><div class="row"><input type="text" id="chatin" maxlength="200" placeholder="Mensagem" style="flex:1" autocomplete="off"><button class="btn sm" data-a="chat">Enviar</button></div></div>`; }
function tabsPanel() {
  const inc = S.trades.filter(x => x.to === MYPID).length;
  const tabs = [["clubes", "Clubes", "build"], ["neg", "Negociar" + (inc ? ` <em class="nbadge">${inc}</em>` : ""), "swap"], ["lances", "Lances", "chat"]].filter(x => x[0] !== "neg" || S.settings.troca);
  const body = UI.tab === "neg" ? tradePanel() : UI.tab === "lances" ? logPanel() + chatBox() : clubsPanel(UI.who);
  return `<div class="card col tabsp"><div class="tabs2">${tabs.map(([k, l, i]) => `<button class="${UI.tab === k ? "on" : ""}" data-a="tab" data-k="${k}">${ic(i)} ${l}</button>`).join("")}</div>${body}</div>`;
}

/* ---------- ficha do clube (modal) ---------- */
function deedModal() {
  const i = UI.sq; if (i == null) return ""; const b = BOARD[i], o = S && S.own[i];
  let body = "";
  if (b.k === "club") {
    const g = GROUPS[b.g], full = o && ownsG(o.pid, b.g), cur = o ? o.lvl : 0;
    body = `<div class="deed" style="--g:${g.color}"><div class="dhead">${crest(b, "lg")}<div><small>${esc(g.name)} · ${gIdx(b.g).length} clubes${b.big ? " · ★ clube grande (+25%)" : ""}</small><h2>${esc(b.n)}</h2></div></div>
      <div class="dart">${artOf(i, Math.max(1, cur))}<span class="lvtag">${o ? esc(stName(i, cur)) : "À venda por " + fm(b.price)}</span></div>
      <table class="rtab lv"><tr class="th"><td>Nível</td><td>Para construir</td><td>Ingresso${full ? " (estado completo ×2)" : ""}</td></tr>
      ${[1, 2, 3, 4].map(l => `<tr class="${cur === l ? "on" : ""}"><td><span class="ms">${artOf(i, l)}</span>${esc(stName(i, l))}${l === 4 ? " 🔒" : ""}</td><td class="num">${l === 1 ? fm(b.price) : "+" + fm(upCostC(i, l))}</td><td class="num">${fm(clubRent(b, l, full))}</td></tr>`).join("")}</table>
      <div class="dfoot">${o ? (o.lvl >= 4 ? `<span>🔒 ${esc(b.st)}: <b>ninguém pode recomprar</b></span>` : `<span>Recompra agora <b class="num">${fm(takeCostC(i))}</b></span>`) : `<span>Preço <b class="num">${fm(b.price)}</b></span>`}<span>Investido <b class="num">${fm(o ? o.inv || b.price : 0)}</b></span></div>
      <p class="small muted">Para subir de nível, o dono precisa cair de novo aqui. Quem cair na casa de outro paga o ingresso e pode recomprar por 1,5× o valor investido (menos no último nível, o ${esc(b.st)}). Completar ${esc(g.name)} dobra o ingresso de todos os clubes do estado.</p></div>`;
  } else if (b.k === "lit") {
    body = `<div class="deed lit" style="--g:${LIT_COLOR}"><div class="dhead">${crest(b, "lg")}<div><small>Litoral · ${esc(b.city)} · ${esc(b.st)}</small><h2>${esc(b.n)}</h2></div></div><div class="dart">${beach(b.a, b.b)}</div><table class="rtab">${LIT_RENT.map((r, k) => `<tr class="${o && LITS_I.filter(j => ownerOf(j) === o.pid).length === k + 1 ? "on" : ""}"><td>Com ${k + 1} ${plural(k + 1, "clube", "clubes")} do Litoral</td><td class="num">${fm(r)}</td></tr>`).join("")}</table>
      <div class="dfoot"><span>Preço <b class="num">${fm(b.price)}</b></span><span>🔒 Não pode ser recomprado</span></div><p class="small muted">Os clubes do Litoral não têm obra e não podem ser recomprados: o ingresso sobe conforme quantos deles o dono tem. Quem tiver os 4 (Santos, Sport, Vitória e Ceará) vence na hora.</p></div>`;
  } else if (b.k === "util") {
    body = `<div class="deed util"><div class="dhead">${ic(sqIcon(b), "dico")}<div><small>Patrocínio</small><h2>${esc(b.n)}</h2></div></div><table class="rtab"><tr><td>Com 1 patrocínio</td><td>4× os dados</td></tr><tr><td>Com os 2 patrocínios</td><td>10× os dados</td></tr></table><div class="dfoot"><span>Preço <b class="num">${fm(b.price)}</b></span>${o ? `<span>Recompra <b class="num">${fm(takeCostC(i))}</b></span>` : ""}</div></div>`;
  } else {
    const txt = { go: `Toda volta completa vale ${fm(LAP_BONUS)} de bônus.`, var: "Puxe uma carta do VAR: pode ser pênalti a favor, gol anulado, cartão vermelho ou até uma disputa de pênaltis contra outro jogador.", mkt: "Puxe uma carta do Mercado da Bola: prêmios, despesas e bilheteria.", tax: `Pague ${fm(b.amt || 0)}.${S && S.settings.bicho ? " O dinheiro vai para o bicho da Concentração." : ""}`, jail: "Quem cai aqui só está visitando. Quem é expulso fica suspenso: para sair, tire uma dupla, pague R$ 50 ou use o efeito suspensivo. Na 3ª tentativa, paga e sai.", park: S && S.settings.bicho ? `Quem cair aqui leva o bicho acumulado com impostos e multas: ${fm(S.pot || 0)}.` : "Descanso: nada acontece.", gojail: "Cartão vermelho! Vá direto para o STJD, sem passar pela Largada." }[b.k];
    body = `<div class="deed misc"><div class="dhead">${ic(sqIcon(b), "dico")}<div><h2>${esc(b.n)}</h2></div></div><p>${txt}</p></div>`;
  }
  const own = o ? `<div class="row"><span class="small muted">Dono:</span>${tag(o.pid)}${b.k === "club" ? `<span class="pill">${esc(stName(i, o.lvl))}</span>` : ""}</div>` : isBuy(i) ? `<div class="row"><span class="pill">Sem dono</span></div>` : "";
  const ca = o && o.pid === MYPID && S.phase === "game" ? clubActs(i, true) : "", acts = ca ? `<div class="cacts">${ca}<span class="small muted">O banco paga metade do que foi investido.</span></div>` : "";
  return `<div class="modal" data-a="sqclose"><div class="mbox" data-stop="1"><button class="btn sm ghost mx" data-a="sqclose">${ic("x")}</button>${body}${own}${acts}</div></div>`;
}

/* ---------- moldura ---------- */
function render() {
  if (holdRender(render)) return;
  const ae = document.activeElement, keep = ae && ae.id ? { id: ae.id, s: ae.selectionStart, v: ae.value } : null;
  const key = S ? S.phase : "home"; const changed = key !== render.key, sy = changed ? 0 : window.scrollY; render.key = key;
  const ch = document.querySelector(".chat .msgs"), atBottom = !ch || ch.scrollHeight - ch.scrollTop - ch.clientHeight < 40;
  const tl = document.getElementById("toks"); if (tl) tl.remove();
  setApp(topBar() + `<main class="wrap ${changed ? "enter" : ""} ${S && S.phase === "game" ? "gamew" : ""}">${S ? room() : homeView()}</main>` + (UI.rules ? rulesModal() : "") + (S && S.phase === "game" ? deedModal() + penModal() : "") + (UI.qr ? qrModal() : ""));
  if (UI.qr) drawQR();
  if (keep) { const el = document.getElementById(keep.id); if (el) { if (keep.v != null && el.value !== keep.v && el.type !== "number") el.value = keep.v; el.focus(); if (keep.s != null && el.setSelectionRange) try { el.setSelectionRange(keep.s, keep.s); } catch (e) { } } }
  window.scrollTo(0, sy);
  const ch2 = document.querySelector(".chat .msgs"); if (ch2 && atBottom) ch2.scrollTop = ch2.scrollHeight;
  placeTokens(); clocks(); floats();
}
function topBar() {
  const mob = isMobile();
  const code = S ? `<span class="chip">${mob ? "" : "Sala "}<b>${codeTxt(S.code)}</b><button class="btn sm ghost icb" data-a="copy" title="Copiar o link da sala">${ic("link")}${mob ? "" : " Link"}</button></span>` : "";
  const my = me(), money = S && S.phase === "game" && my && !my.out ? `<span class="chip mym" style="--c:${my.color}">${ic("coin")}<b class="num ${my.money < 0 ? "bad" : ""}">${fm(my.money)}</b></span>` : "";
  return `<header class="top"><div class="wrap"><div class="brand" data-a="home">${LOGO}${S && mob ? "" : `<span>Brasileirão <b>Imobiliário</b></span>`}</div>${code}${money}<span class="spacer"></span>
    ${S && mob ? "" : `<button class="btn sm ghost icb ${UI.streamer ? "on" : ""}" data-a="streamer" title="Modo streamer (esconde o código da sala)">${ico(UI.streamer ? "olhox" : "olho")}</button><button class="btn sm ghost icb" data-a="mute" title="Som">${ic(UI.mute ? "mute" : "sound")}</button>`}<button class="btn sm ghost icb" data-a="rules" title="Regras">${ic("help")}${mob ? "" : " Regras"}</button>
    ${S ? `<button class="btn sm ${UI.leaveAsk ? "red" : "ghost"} icb" data-a="leave" title="Sair da sala">${ic("exit")}${UI.leaveAsk ? " Sair mesmo?" : mob ? "" : " Sair"}</button>` : ""}</div></header>`;
}
function room() {
  const spect = !me() ? `<div class="flash" style="margin-top:14px">👀 ${S.phase === "lobby" ? (S.players.length >= 8 ? "Sala cheia (8 jogadores). Você está assistindo." : "Entrando na sala...") : "A partida já começou: você está assistindo."}</div>` : "";
  if (S.phase === "lobby") return spect + lobbyView();
  if (S.phase === "final") return spect + finalView();
  if (isMobile()) {
    const tabs = [["mesa", "Mesa", "users"], ["clubes", "Clubes", "build"], ["neg", "Negociar", "swap"], ["lances", "Lances", "chat"]].filter(x => x[0] !== "neg" || S.settings.troca);
    const inc = S.trades.filter(x => x.to === MYPID).length;
    const body = UI.mtab === "clubes" ? clubsPanel(UI.who) : UI.mtab === "neg" ? tradePanel() : UI.mtab === "lances" ? logPanel() + chatBox() : playersPanel(true) + `<div class="row"><button class="btn sm ghost icb" data-a="mute">${ic(UI.mute ? "mute" : "sound")} Som ${UI.mute ? "desligado" : "ligado"}</button><button class="btn sm ghost icb" data-a="copy">${ic("link")} Link da sala</button></div>`;
    return spect + boardHTML() + `<nav class="mtabs bnav">${tabs.map(([k, l, i]) => `<button class="${UI.mtab === k ? "on" : ""}" data-a="mtab" data-k="${k}">${ic(i)}<span>${l}${k === "neg" && inc ? ` <em class="nbadge">${inc}</em>` : ""}</span></button>`).join("")}</nav><div class="card col mpanel">${body}</div>`;
  }
  return spect + `<div class="gamegrid"><div class="bcol">${boardHTML()}</div><aside class="col">${playersPanel()}${tabsPanel()}</aside></div>`;
}

/* ---------- início ---------- */
function inviteView() {
  return `<section class="invwrap"><div class="card col play invcard" id="jogar"><span class="kick">Você foi convidado</span><h2>Sala <b class="num">${codeTxt(UI.invite)}</b></h2><label class="f" for="nm">Seu nome<input type="text" id="nm" maxlength="16" value="${esc(UI.name)}" placeholder="Ex.: Igão" autocomplete="off" enterkeyhint="go"></label><div class="f">Sua camisa${kitPicker(store("bi_av"), UI.name)}</div><input type="hidden" id="code" value="${esc(UI.invite)}"><button class="btn gold big" data-a="join">Entrar na sala</button><div class="err">${esc(UI.err)}</div><button class="btn sm ghost" data-a="noinv">Ver o jogo ou criar outra sala</button></div></section>`;
}
function homeView() {
  if (UI.invite && !NET.code) return inviteView();
  const preview = [0, 1, 3, 5, 6, 9, 10, 37, 39];
  return `<section class="hero3"><div class="hcol">
    <div class="hbrand">${LOGO}<span>Brasileirão <b>Imobiliário</b></span></div>
    <h1>O Banco Imobiliário<br>que <em>tem torcida.</em></h1>
    <p>Aqui o terreno é clube e o hotel é estádio. Você compra o Sport, sobe o campinho até virar a Ilha do Retiro e cobra ingresso de quem passar por lá. E se o seu amigo pegou o time que você queria, dá pra <b>tomar dele</b> no meio da partida. Cada um joga no próprio celular.</p>
    <div class="row hcta"><a class="btn gold big" href="#jogar">Jogar agora</a><button class="btn big" data-a="rules">Como funciona</button></div>
    <div class="hstats"><div><b class="num">22</b><span>clubes</span></div><div><b class="num">8</b><span>estados</span></div><div><b class="num">4</b><span>clubes do Litoral</span></div><div><b class="num">8</b><span>jogadores por sala</span></div></div></div>
    <div class="hboard" aria-hidden="true"><div class="tilt">${miniBoard()}</div></div></section>
  <div class="sec"><h2>Tem mais de um jeito de fechar o jogo</h2></div>
  <div class="wins">
    <div class="win w1">${ic("stadium")}<b>Os 4 do Litoral</b><span>Santos, Sport, Vitória e Ceará. Fechou os quatro, ganhou na hora.</span></div>
    <div class="win w2">${ic("map")}<b>Uma linha inteira</b><span>Todas as propriedades de um dos 4 lados do tabuleiro.</span></div>
    <div class="win w3">${ic("build")}<b>3 estados</b><span>Complete três estados inteiros, como o monopólio do jogo original.</span></div>
    <div class="win w4">${ic("clock")}<b>Por tempo</b><span>Se ninguém fechar antes, quando o tempo acaba vence quem tem mais dinheiro (ou maior patrimônio).</span></div></div>
  <div class="sec"><h2>Do campinho ao estádio do clube</h2></div>
  <div class="levels">${[1, 2, 3, 4].map(l => `<div class="lvc l${l}"><div class="lvart">${stadium(l, ["#c8102e", "#006437", "#0d80bf", "#006437"][l - 1], ["#151515", "#ffffff", "#151515", "#ffffff"][l - 1], "", l === 4 ? "r" : "")}</div><span class="kick">Nível ${l}</span><b>${l === 4 ? "Estádio do clube" : LEVELS[l]}</b><span>${["Quem compra o clube começa aqui.", "Caiu de novo na sua casa? Sobe um nível.", "O ingresso fica bem mais caro.", "O estádio de verdade do clube (Allianz Parque, Maracanã, Mineirão...). Ninguém consegue mais recomprar."][l - 1]}</span></div>`).join("")}</div>
  <div class="sec"><h2>O que muda do tabuleiro de sempre</h2></div>
  <div class="feats">
    <div>${ic("var")}<b>VAR</b><span>Cartas de sorte e revés: pênalti a favor, gol anulado, cartão vermelho.</span></div>
    <div>${ic("ball")}<b>Disputa de pênaltis</b><span>Escolha um adversário: um bate, o outro pula, e o vencedor leva o dinheiro.</span></div>
    <div>${ico("predio")}<b>Leilão ao vivo</b><span>Ninguém quis comprar? A sala inteira dá lance na hora.</span></div>
    <div>${ico("setas")}<b>Recompra</b><span>Caiu no clube de alguém? Paga o ingresso e pode tomar o clube pagando 1,5× o que foi investido (menos os do Litoral).</span></div>
    <div>${ic("gavel")}<b>STJD</b><span>Expulso? Fica suspenso até tirar uma dupla, pagar a multa ou usar o efeito suspensivo.</span></div>
    <div>${ico("moeda")}<b>Bicho da Concentração</b><span>Impostos e multas se acumulam. Quem cair na Concentração leva tudo.</span></div>
    <div>${ico("bandeira")}<b>Bônus de volta</b><span>Toda volta completa no tabuleiro rende ${fm(LAP_BONUS)}.</span></div>
    <div>${ico("estrela")}<b>Estado completo</b><span>Fechou um estado? O ingresso de todos os clubes dele dobra.</span></div>
    <div>${ic("swap")}<b>Negociações (opcional)</b><span>Se a sala ligar, dá para trocar clubes e dinheiro. Troca que dá a vitória na hora não vale.</span></div></div>
  ${UI.invite ? `<div class="flash invite" style="margin-top:18px">${ico("casa")} Você foi convidado para a sala <b>${codeTxt(UI.invite)}</b>. Coloque seu nome e clique em <b>Entrar</b>.</div>` : ""}
  <div class="card col play" id="jogar" style="margin-top:22px">
    <div class="row"><span class="pi">${ico("grupo")}</span><div><h3>Jogar online</h3><span class="muted small">Crie uma sala e mande o link. De 2 a 8 jogadores, cada um no seu celular.</span></div></div>
    <div class="grid2"><label class="f" for="nm">Seu nome<input type="text" id="nm" maxlength="16" value="${esc(UI.name)}" placeholder="Ex.: Igão" autocomplete="off"></label>
    <div class="f">Sua camisa${kitPicker(store("bi_av"), UI.name)}</div></div>
    ${window.CG_SERVER ? `<div class="row"><button class="btn gold big" data-a="create">Criar sala</button><span class="muted small">ou</span><input type="${UI.streamer ? "password" : "text"}" id="code" maxlength="4" placeholder="Código" value="${esc(UI.invite)}" style="max-width:130px;text-transform:uppercase" autocomplete="off"><button class="btn big" data-a="join">Entrar</button></div>
    ${rooms().length ? `<div class="row"><span class="small muted">Voltar para:</span>${rooms().slice(0, 3).map(r => `<button class="btn sm" data-a="rejoin" data-k="${esc(r.code)}">Sala ${codeTxt(r.code)}</button>`).join("")}</div>` : ""}`
    : `<div class="warn">O servidor das salas ainda não foi configurado nesta versão (arquivo <b>config.js</b>).</div>`}
    <div class="err">${esc(UI.err)}</div></div>
  <div class="sec"><h2>Os 8 estados e o Litoral</h2></div>
  <div class="states">${GROUPS.map(g => `<div class="st2" style="--g:${g.color}"><b>${esc(g.name)}</b><div>${gIdx(g.id).map(i => `<span>${crest(BOARD[i], "xs")}${esc(BOARD[i].n)}</span>`).join("")}</div></div>`).join("")}<div class="st2 lit2" style="--g:#22b8cf"><b>Litoral</b><div>${BOARD.map((b, i) => b.k === "lit" ? i : -1).filter(i => i >= 0).map(i => `<span>${crest(BOARD[i], "xs")}${esc(BOARD[i].n)}</span>`).join("")}</div><small>Os 4 juntos dão a vitória na hora.</small></div></div>`;
}
function miniBoard() {
  const cells = BOARD.map((b, i) => { const [r, c] = rc(i); return `<i class="mb k-${b.k}" style="grid-row:${r};grid-column:${c};${b.k === "club" ? `--g:${GROUPS[b.g].color}` : ""}"></i>`; }).join("");
  return `<div class="minib">${cells}<div class="mc">${LOGO}</div><span class="mst2 a">${stadium(4, "#c8102e", "#151515")}</span><span class="mst2 b">${stadium(3, "#006437", "#ffffff")}</span><span class="mst2 c">${stadium(2, "#0d80bf", "#151515")}</span><span class="mt t1" style="--c:#f7c948">😎</span><span class="mt t2" style="--c:#3fa9f5">🦊</span><span class="mt t3" style="--c:#ff4d61">🐐</span><div class="mdice"><b>⚄</b><b>⚂</b></div></div>`;
}

/* ---------- sala de espera ---------- */
function lobbyView() {
  const st = S.settings, h = isHost(), dis = !h;
  return `<section class="banner"><div><span class="kick">Sala de espera</span><h2>Sala ${codeTxt(S.code)}</h2><p>Manda o link pros amigos: quem abrir entra direto na sala.</p></div><div class="row bx"><button class="btn sm gold icb" data-a="copy">${ic("link")} ${isMobile() ? "Enviar link" : "Copiar link da sala"}</button><button class="btn sm icb" data-a="qr">${ic("qr")} QR code</button><span class="pill">${S.players.length}/8 jogadores</span></div></section>${dicaBox()}
  <div class="side"><div class="col">
    <div class="card col"><div class="row"><h3>Regras da partida</h3>${h ? "" : `<span class="muted small">(o anfitrião escolhe)</span>`}</div>
      <div class="grid2">
        <label class="f">Dinheiro inicial${seg("cash", st.cash, [[1500, fm(1500)], [2000, fm(2000)], [2500, fm(2500)]], dis)}</label>
        <label class="f">Vitória na hora (Litoral, linha ou 3 estados)${seg("inst", st.inst, [[1, "Sim"], [0, "Não"]], dis)}</label>
        <label class="f">Duração da partida${seg("mins", st.mins, [[30, "30 min"], [45, "45 min"], [60, "1 h"], [90, "1h30"], [120, "2 h"], [0, "Sem limite"]], dis)}</label>
        ${st.mins ? `<label class="f">Quando o tempo acabar, vence quem tem${seg("crit", st.crit, [["dinheiro", "Mais dinheiro"], ["patrimonio", "Maior patrimônio"]], dis)}</label>` : ""}
        <label class="f">Tempo por jogada${seg("tTurn", st.tTurn, [[30, "30s"], [60, "60s"], [90, "90s"], [0, "Livre"]], dis)}</label>
        <label class="f">Bicho na Concentração${seg("bicho", st.bicho, [[1, "Sim"], [0, "Não"]], dis)}</label>
        <label class="f">Leilão quando ninguém compra${seg("leilao", st.leilao, [[1, "Sim"], [0, "Não"]], dis)}</label>
        <label class="f">Negociações entre jogadores${seg("troca", st.troca, [[0, "Não"], [1, "Sim"]], dis)}<span class="small muted">Se ligar, troca que daria a vitória na hora não vale.</span></label>
      </div>
      <div class="howwin"><b>Como ganhar nesta sala:</b> ${[st.inst ? "fechar os 4 clubes do Litoral, uma linha inteira do tabuleiro ou 3 estados" : "", st.mins ? `ter ${st.crit === "patrimonio" ? "o maior patrimônio" : "mais dinheiro"} quando acabar o tempo (${st.mins >= 60 ? (st.mins / 60).toString().replace(".", ",") + " h" : st.mins + " min"})` : "", "ser o último que não faliu"].filter(Boolean).join("; ou ")}.</div></div>
    <div class="card col"><h3>Os estados</h3><div class="states sm">${GROUPS.map(g => `<div class="st2" style="--g:${g.color}"><b>${esc(g.name)}</b><div>${gIdx(g.id).map(i => `<span>${crest(BOARD[i], "xs")}${esc(BOARD[i].n)}</span>`).join("")}</div></div>`).join("")}</div></div>
  </div><div class="col">
    <div class="card col"><div class="row"><h3>Jogadores</h3><span class="pill">${S.players.length}/8</span></div>
      <div class="people">${S.players.map(p => `<div class="${online(p.pid) ? "" : "off"}"><span class="pawn" style="--c:${p.color}">${AV(p)}</span><b>${esc(p.name)}</b>${p.pid === S.hostPid ? " 👑" : ""}${p.pid === MYPID ? `<span class="pill you">você</span>` : ""}<span class="spacer"></span>${h && p.pid !== MYPID ? `<button class="btn sm ghost" data-a="kick" data-k="${p.pid}" title="Tirar da sala">✕</button>` : ""}</div>`).join("")}</div>
      ${me() ? `<div class="f">Cor do seu peão<div class="colors">${PAWN_COLORS.map(c => { const taken = S.players.some(p => p.color === c && p.pid !== MYPID); return `<button style="--c:${c}" class="${me().color === c ? "on" : ""}" data-a="color" data-k="${c}" ${taken ? "disabled" : ""}></button>`; }).join("")}</div></div>
      <div class="row"><input type="text" id="rn" maxlength="16" value="${esc(me().name)}" style="flex:1" autocomplete="off"><button class="btn sm" data-a="rename">Trocar nome</button></div>` : ""}
      ${h ? `<button class="btn gold big" data-a="start" ${S.players.length < 2 ? "disabled" : ""}>${S.players.length < 2 ? "Precisa de pelo menos 2 jogadores" : "Começar partida"}</button>` : `<div class="flash small">Esperando o anfitrião começar a partida.</div>`}</div>
    <div class="card col"><h3>Resenha</h3>${chatBox()}</div></div></div>`;
}

/* ---------- fim de jogo ---------- */
function finalView() {
  const w = S.win, wp = pl(w.pid);
  return `<section class="champ2"><div class="trophy2">${ic("trophy")}</div><span class="kick">Fim de jogo</span><h1 style="--c:${wp.color}">${AV(wp)} ${esc(wp.name)}</h1><p>${esc(w.reason)}</p></section>
  <div class="card col"><h3>Classificação final</h3><table class="tbl rank"><tr><th>#</th><th>Jogador</th><th>Dinheiro</th><th>Patrimônio</th><th>Propriedades</th></tr>
    ${w.rank.map((r, k) => `<tr class="${r.pid === MYPID ? "hum" : ""}"><td class="num">${k + 1}</td><td>${tag(r.pid)}${r.out ? ` <span class="pill bad">faliu</span>` : ""}</td><td class="num">${fm(r.money)}</td><td class="num">${fm(r.pat)}</td><td class="num">${myProps(r.pid).length}</td></tr>`).join("")}</table>
    ${isHost() ? `<button class="btn gold big" data-a="again">Jogar de novo</button>` : `<span class="muted small">O anfitrião pode começar outra partida.</span>`}</div>
  <div class="card col"><h3>Últimos lances</h3>${logPanel()}</div>`;
}

/* ---------- regras ---------- */
function rulesModal() {
  return `<div class="modal" data-a="rulesclose"><div class="mbox rules" data-stop="1"><button class="btn sm ghost mx" data-a="rulesclose">${ic("x")}</button><span class="kick">Regras</span><h2>Brasileirão Imobiliário</h2>
    <h4>Na sua vez</h4><p>Role os dados e ande. Tirou dupla? Joga de novo (três duplas seguidas é expulsão). Toda volta completa no tabuleiro vale <b>${fm(LAP_BONUS)}</b> de bônus.</p>
    <h4>Comprar</h4><p>Caiu num clube, estádio ou patrocínio sem dono? Pode comprar. Se não quiser, vai a leilão para a sala toda. Cada clube tem o seu preço, e os clubes grandes (★) cobram 25% a mais de ingresso.</p>
    <h4>Construir</h4><p>Todo clube comprado começa no <b>Campinho</b>. Para subir de nível você precisa <b>cair de novo na sua casa</b>: Campinho → Estádio de Bairro → Estádio → <b>o estádio de verdade do clube</b> (Allianz Parque, Maracanã, Arena MRV...). Cada nível aumenta muito o ingresso.</p>
    <h4>Recompra</h4><p>Caiu no clube de outro jogador? Paga o ingresso e, se quiser, pode <b>recomprar</b> o clube pagando 1,5× tudo o que foi investido nele. O dinheiro vai para o dono e o estádio continua no mesmo nível. No último nível ninguém recompra mais, e os 4 clubes do Litoral também não podem ser recomprados. Depois da sua jogada, a vez passa sozinha.</p>
    <h4>Estado completo</h4><p>Quem tiver todos os clubes de um estado cobra o <b>dobro de ingresso</b> em todos eles.</p>
    <h4>Litoral e patrocínios</h4><p>Os 4 clubes do Litoral (Santos, Sport, Vitória e Ceará) não têm obra: o ingresso sobe conforme quantos deles o dono tem. Os patrocínios cobram 4× os dados (ou 10× com os dois).</p>
    <h4>VAR e Mercado da Bola</h4><p>Cartas de sorte e revés. A carta <b>Disputa de pênaltis</b> te deixa escolher um adversário: cada um bate 3 pênaltis, escolhendo o canto em segredo, e quem vencer leva o dinheiro do outro.</p>
    <h4>STJD</h4><p>Cair em "Expulso!" ou tirar cartão vermelho manda você para o STJD. Para sair: tirar uma dupla, pagar R$ 50 ou usar o efeito suspensivo. Na terceira tentativa, você paga e sai.</p>
    <h4>Dinheiro apertado</h4><p>Você pode vender propriedades para o banco por metade do que foi investido, ou negociar com os outros (se a sala ligou as negociações). Se a dívida não fechar, é falência: tudo vai para quem você devia.</p>
    <h4>Como ganhar</h4><p>Vence na hora quem fechar <b>os 4 clubes do Litoral</b>, <b>uma linha inteira</b> do tabuleiro ou <b>3 estados</b>. Se ninguém fechar até o fim do tempo, vence quem tiver mais dinheiro (ou maior patrimônio, se o anfitrião escolher). E quem sobrar sozinho, com todo mundo falido, também ganha.</p></div></div>`;
}
function qrModal() { return `<div class="modal" data-a="qrclose"><div class="mbox qrbox" data-stop="1"><button class="btn sm ghost mx" data-a="qrclose">${ic("x")}</button><h3>Aponte a câmera</h3><div id="qrc" class="qrc"><span class="muted">Gerando…</span></div><b class="qrcode num">${codeTxt(S.code)}</b><span class="muted small">${esc(roomLink(S.code))}</span></div></div>`; }
function drawQR() {
  const go = () => { const el = $("#qrc"); if (!el || !window.qrcode) return; const q = qrcode(0, "M"); q.addData(roomLink(S.code)); q.make(); el.innerHTML = q.createSvgTag({ cellSize: 8, margin: 2, scalable: true }); };
  if (window.qrcode) return go();
  if (!drawQR.l) { drawQR.l = 1; const sc = document.createElement("script"); sc.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"; sc.onload = go; sc.onerror = () => { const el = $("#qrc"); if (el) el.innerHTML = '<span class="muted">Não deu para gerar o QR agora. Use o link.</span>'; }; document.head.appendChild(sc); }
}

/* ---------- relógios, sons, efeitos ---------- */
function clocks() {
  document.querySelectorAll("[data-dl]").forEach(el => { const s = Math.max(0, Math.ceil((+el.dataset.dl - now()) / 1000)); el.textContent = s; el.classList.toggle("hot", s <= 5); });
  document.querySelectorAll("[data-end]").forEach(el => { const s = Math.max(0, Math.floor((+el.dataset.end - now()) / 1000)); el.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); el.closest(".pill").classList.toggle("hot", s < 300); });
}
setInterval(clocks, 250);
setInterval(() => { // reabre telas com animação que dependem do tempo (cartas, pênaltis)
  if (!S || S.phase !== "game") return; const th = T();
  if (th && th.penLast && now() - th.penLast.t > 3500 && document.querySelector(".penm.fade")) render();
  if (th && th.rollT && now() - th.rollT > 900 && document.querySelector(".die.roll")) render();
}, 300);
function tone(f, d, type, vol, when) { try { if (UI.mute) return; const A = UI.ac || (UI.ac = new (window.AudioContext || window.webkitAudioContext)()); const o = A.createOscillator(), g = A.createGain(), t = A.currentTime + (when || 0); o.type = type || "sine"; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(A.destination); o.start(t); o.stop(t + d + 0.05); } catch (e) { } }
const SFX = {
  dice: () => { for (let k = 0; k < 6; k++) tone(300 + Math.random() * 500, 0.05, "square", 0.04, k * 0.07); },
  step: () => tone(620, 0.05, "triangle", 0.05),
  land: () => tone(330, 0.15, "triangle", 0.1),
  cash: () => { tone(1318, 0.12, "triangle", 0.08); tone(1760, 0.2, "triangle", 0.08, 0.08); },
  pay: () => { tone(400, 0.12, "sawtooth", 0.05); tone(300, 0.2, "sawtooth", 0.05, 0.1); },
  card: () => { tone(500, 0.1, "triangle", 0.08); tone(750, 0.18, "triangle", 0.08, 0.08); },
  whistle: () => { tone(2200, 0.2, "sine", 0.1); tone(2400, 0.35, "sine", 0.1, 0.22); },
  goal: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, "triangle", 0.12, i * 0.09)),
  bad: () => { tone(160, 0.35, "sawtooth", 0.1); tone(110, 0.45, "sawtooth", 0.1, 0.12); },
  turn: () => { tone(660, 0.12, "sine", 0.09); tone(990, 0.2, "sine", 0.09, 0.1); },
  build: () => { [0, 1, 2].forEach(k => tone(180 + k * 40, 0.08, "square", 0.05, k * 0.12)); [523, 784, 1047].forEach((f, i) => tone(f, 0.25, "triangle", 0.1, 0.4 + i * 0.1)); },
  take: () => { tone(220, 0.15, "sawtooth", 0.08); tone(440, 0.15, "sawtooth", 0.08, 0.12); tone(880, 0.3, "triangle", 0.1, 0.24); }
};
function confetti(n) {
  const box = document.createElement("div"); box.className = "confetti"; const cols = ["#f7c948", "#19c37d", "#3fa9f5", "#ff4d61", "#ffffff", "#ffd42a"];
  box.innerHTML = Array.from({ length: n || 90 }, () => `<i style="left:${Math.random() * 100}%;background:${cols[Math.floor(Math.random() * cols.length)]};--x:${(Math.random() - .5) * 200}px;--r:${Math.random() * 720}deg;animation-delay:${Math.random() * .5}s;animation-duration:${1.8 + Math.random() * 1.4}s"></i>`).join("");
  document.body.appendChild(box); setTimeout(() => box.remove(), 4000);
}
function floats() { // +R$ / −R$ voando perto do dinheiro
  UI.floats = UI.floats.filter(f => Date.now() - f.t < 1600);
  UI.floats.forEach(f => { const el = document.querySelector(`[data-m="${f.pid}"]`) || (f.pid === MYPID ? document.querySelector(".mym b") : null); if (!el) return; const r = el.getBoundingClientRect(); const d = document.createElement("div"); d.className = "fly " + (f.v > 0 ? "up" : "down"); d.textContent = (f.v > 0 ? "+" : "−") + fm(Math.abs(f.v)).replace("−", ""); d.style.left = (r.left + r.width / 2) + "px"; d.style.top = (r.top + window.scrollY) + "px"; d.style.animationDelay = -(Date.now() - f.t) + "ms"; document.body.appendChild(d); setTimeout(() => d.remove(), Math.max(0, 1600 - (Date.now() - f.t))); });
  UI.floats = [];
}
function effects(prev) {
  if (!S || !prev) return;
  const th = T(), pt = prev.turn;
  if (S.phase === "final" && prev.phase !== "final") { setTimeout(() => { SFX.goal(); confetti(160); }, 300); return; }
  if (S.phase !== "game") return;
  if (th && th.rollT && (!pt || pt.rollT !== th.rollT)) SFX.dice();
  if (th && th.pid === MYPID && (!pt || pt.pid !== MYPID || pt.n !== th.n)) { if (document.hidden) document.title = "🎲 Sua vez! · Brasileirão Imobiliário"; }
  if (th && th.card && (!pt || !pt.card || pt.card.t !== th.card.t)) setTimeout(SFX.card, 100);
  if (th && th.step === "pen" && (!pt || pt.step !== "pen")) SFX.whistle();
  if (th && th.pen && th.pen.showT && (!pt || !pt.pen || pt.pen.showT !== th.pen.showT)) { const k = th.pen.kicks[th.pen.kicks.length - 1]; setTimeout(() => k.g ? SFX.goal() : SFX.bad(), 450); }
  S.players.forEach(p => { const q = prev.players.find(x => x.pid === p.pid); if (q && q.money !== p.money) { UI.floats.push({ pid: p.pid, v: p.money - q.money, t: Date.now() }); if (p.pid === MYPID) (p.money > q.money ? SFX.cash : SFX.pay)(); } });
  (S.fxl || []).filter(f => f.id > (prev.fxN || 0) && ["buy", "take", "up"].includes(f.k)).forEach(f => { const el = document.querySelector(`.sq[data-i="${f.i}"]`); if (el) el.classList.add("bought"); });
  floats();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) document.title = "Brasileirão Imobiliário"; });

/* ---------- cliques ---------- */
document.addEventListener("click", e => {
  const stop = e.target.closest("[data-stop]"), el = e.target.closest("[data-a]");
  if (!el) return; if (stop && !stop.contains(el)) return;
  const a = el.dataset.a, k = el.dataset.k;
  if (el.classList.contains("modal") && e.target !== el) return;
  if (a !== "leave") UI.leaveAsk = false; if (a !== "bankrupt") UI.bkAsk = false; if (a !== "sellbank") UI.sellAsk = null;
  const r = () => render();
  switch (a) {
    case "home": if (!S) { window.scrollTo(0, 0); } return;
    case "rules": UI.rules = true; return r();
    case "rulesclose": UI.rules = false; return r();
    case "qr": UI.qr = true; return r();
    case "qrclose": UI.qr = false; return r();
    case "streamer": UI.streamer = !UI.streamer; store("bi_streamer", UI.streamer ? "1" : null); toast(UI.streamer ? "Modo streamer ligado: o código da sala fica escondido." : "Modo streamer desligado."); render(); break;
    case "mute": UI.mute = !UI.mute; store("bi_mute", UI.mute ? "1" : null); return r();
    case "copy": return copyLink();
    case "noinv": UI.invite = ""; UI.err = ""; history.replaceState(null, "", location.pathname); return render();
    case "av": store("bi_av", k); if (S && me()) act({ t: "avatar", av: k }); return r();
    case "create": case "join": case "rejoin": {
      const n = ($("#nm") && $("#nm").value.trim()) || UI.name; if (!n) { UI.err = "Coloque seu nome."; return r(); }
      UI.name = n.slice(0, 16); store("bi_name", UI.name); UI.err = "";
      const code = a === "create" ? newCode() : a === "rejoin" ? k : ($("#code").value || "").trim().toUpperCase();
      if (!/^[A-Z]{4}$/.test(code)) { UI.err = "O código da sala tem 4 letras."; return r(); }
      history.replaceState(null, "", "?sala=" + code); srvConnect(code, a === "create"); return;
    }
    case "leave": if (!UI.leaveAsk && S && S.phase === "game" && me()) { UI.leaveAsk = true; return r(); } UI.leaveAsk = false; return leaveRoom();
    case "set": return act({ t: "set", k, v: el.dataset.v });
    case "kick": return act({ t: "kick", pid: k });
    case "color": return act({ t: "color", c: k });
    case "rename": { const v = $("#rn").value.trim(); if (v) { UI.name = v; store("bi_name", v); act({ t: "rename", name: v }); } return; }
    case "start": return act({ t: "start" });
    case "again": return act({ t: "again" });
    case "chat": { const i = $("#chatin"); if (i && i.value.trim()) { act({ t: "chat", txt: i.value }); i.value = ""; } return; }
    case "roll": case "jailpay": case "jailcard": case "buy": case "pass": case "end": return act({ t: a });
    case "bankrupt": if (!UI.bkAsk) { UI.bkAsk = true; return r(); } UI.bkAsk = false; return act({ t: "bankrupt" });
    case "penpick": return act({ t: "penpick", pid: k });
    case "pen": return act({ t: "pen", v: +el.dataset.v });
    case "bid": return act({ t: "bid", v: +el.dataset.v });
    case "bidc": { const v = +($("#bidv") && $("#bidv").value); if (v) act({ t: "bid", v }); return; }
    case "sq": UI.sq = +el.dataset.i; return r();
    case "sqclose": UI.sq = null; return r();
    case "sellbank": if (UI.sellAsk !== +el.dataset.i) { UI.sellAsk = +el.dataset.i; el.textContent = "Confirmar venda?"; return; } UI.sellAsk = null; return act({ t: "sellbank", i: +el.dataset.i });
    case "takeover": case "upgrade": case "skip": return act({ t: a });
    case "tab": UI.tab = k; UI.mtab = k; if (k === "clubes") UI.who = null; UI.sq = null; return r();
    case "mtab": UI.mtab = k; if (k === "clubes") UI.who = null; return r();
    case "who": UI.who = k === MYPID ? null : k; UI.tab = "clubes"; UI.mtab = "clubes"; return r();
    case "trnew": UI.tr = { to: k, give: [], get: [], gm: 0, tm: 0 }; return r();
    case "trclose": UI.tr = null; return r();
    case "trpick": { const i = +el.dataset.i, L = UI.tr[k]; const j = L.indexOf(i); if (j >= 0) L.splice(j, 1); else L.push(i); readTr(); return r(); }
    case "trsend": { readTr(); const x = UI.tr; if (!x.give.length && !x.get.length && !x.gm && !x.tm) { toast("Escolha alguma coisa para trocar."); return; } act({ t: "offer", to: x.to, give: x.give, get: x.get, gm: x.gm, tm: x.tm }); UI.tr = null; toast("Proposta enviada!"); return r(); }
    case "tacc": case "trej": case "tcan": return act({ t: a, id: +k });
  }
});
function readTr() { if (!UI.tr) return; const g = $("#trgm"), t = $("#trtm"); if (g) UI.tr.gm = Math.max(0, Math.floor(+g.value || 0)); if (t) UI.tr.tm = Math.max(0, Math.floor(+t.value || 0)); }
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "chatin") { e.preventDefault(); const b = document.querySelector('[data-a="chat"]'); if (b) b.click(); }
  if (e.key === "Enter" && e.target.id === "bidv") { e.preventDefault(); const b = document.querySelector('[data-a="bidc"]'); if (b) b.click(); }
  if (e.key === "Escape") { UI.sq = null; UI.rules = false; UI.qr = false; render(); }
});
document.addEventListener("input", e => { if (e.target.id === "trgm" || e.target.id === "trtm") readTr(); if (e.target.id === "nm") UI.name = e.target.value; });
let rsz = 0; window.addEventListener("resize", () => { clearTimeout(rsz); rsz = setTimeout(() => { const m = isMobile(); if (m !== rsz.m) { rsz.m = m; render(); } else placeTokens(); }, 150); });

/* ---------- início ---------- */
(function boot() {
  if (!/^k\d+$/.test(store("bi_av") || "")) store("bi_av", "k" + Math.floor(Math.random() * AVKITS.length));
  const q = new URLSearchParams(location.search).get("sala");
  if (q && /^[A-Za-z]{4}$/.test(q)) { UI.invite = q.toUpperCase(); if (UI.name) srvConnect(UI.invite, false); }
  render();
  if (UI.invite && !NET.code) setTimeout(() => { const el = $("#jogar"); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); }, 200);
})();

document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target && e.target.id === "nm" && !S) { e.preventDefault(); const b = document.querySelector(UI.invite ? '[data-a="join"]' : '[data-a="create"]'); if (b) b.click(); } });
document.addEventListener("input", e => { if (e.target && e.target.id === "nm") document.querySelectorAll(".kits text").forEach(x => { x.textContent = kitIni(e.target.value || "?"); }); });

/* ---------- sons de estádio (ruído filtrado: torcida, apito de verdade, rede, dado) ---------- */
const SOM = {
  ctx() { if (UI.mute) return null; try { const A = UI.ac || (UI.ac = new (window.AudioContext || window.webkitAudioContext)()); if (A.state === "suspended") A.resume(); return A; } catch (e) { return null; } },
  buf(A) { if (SOM._b && SOM._b.sampleRate === A.sampleRate) return SOM._b; const n = A.sampleRate * 2, b = A.createBuffer(1, n, A.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return SOM._b = b; },
  noise(dur, freq, vol, when, q, type, sweep) {
    const A = SOM.ctx(); if (!A) return; const t = A.currentTime + (when || 0);
    const s = A.createBufferSource(); s.buffer = SOM.buf(A); s.loop = true;
    const f = A.createBiquadFilter(); f.type = type || "bandpass"; f.frequency.setValueAtTime(freq, t); if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + dur); f.Q.value = q || 1;
    const g = A.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.25, dur * 0.3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(A.destination); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  },
  trill(f0, dur, vol, when) { // apito com "pea" vibrando
    const A = SOM.ctx(); if (!A) return; const t = A.currentTime + (when || 0);
    const o = A.createOscillator(), l = A.createOscillator(), lg = A.createGain(), g = A.createGain();
    o.type = "sine"; o.frequency.value = f0; l.frequency.value = 38; lg.gain.value = f0 * 0.06; l.connect(lg); lg.connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.03); g.gain.setValueAtTime(vol, t + dur - 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(A.destination); o.start(t); l.start(t); o.stop(t + dur + 0.02); l.stop(t + dur + 0.02);
    SOM.noise(dur, f0, vol * 0.5, when, 6);
  }
};
if (typeof SFX !== "undefined") {
  const old = Object.assign({}, SFX);
  SFX.whistle = () => { SOM.trill(2650, 0.22, 0.09); SOM.trill(2650, 0.5, 0.09, 0.3); };
  SFX.goal = () => { SOM.noise(0.12, 900, 0.25, 0, 1.5, "lowpass"); SOM.noise(2.4, 700, 0.22, 0.05, 0.6); SOM.noise(2.2, 1600, 0.08, 0.15, 0.8); if (old.goal) old.goal(); };
  SFX.bad = () => { SOM.noise(1.1, 520, 0.16, 0, 1.2, "bandpass", 260); if (old.bad) old.bad(); };
  SFX.dice = () => { for (let k = 0; k < 7; k++) SOM.noise(0.045, 2200 + Math.random() * 1800, 0.22, k * 0.065 + Math.random() * 0.02, 3); };
  SFX.cash = () => { SOM.noise(0.06, 5200, 0.12, 0, 4); if (old.cash) old.cash(); };
  SFX.card = () => { SOM.noise(0.12, 3000, 0.1, 0, 0.8, "highpass", 6000); };
  SFX.turn = () => { SOM.trill(2650, 0.16, 0.06); if (old.turn) setTimeout(old.turn, 120); };
  if (old.win) SFX.win = () => { SOM.noise(3.2, 650, 0.2, 0, 0.5); SOM.trill(2650, 0.25, 0.08, 0.1); SOM.trill(2650, 0.25, 0.08, 0.45); SOM.trill(2650, 0.8, 0.08, 0.8); old.win(); };
}
/* ---------- vibração no celular (segue o botão de som) e vinheta de campeão ---------- */
function buzz(p) { try { if (!UI.mute && navigator.vibrate) navigator.vibrate(p); } catch (e) { } }
(function () {
  if (typeof SFX === "undefined") return;
  const W = { turn: [70, 50, 70], round: [60], win: [120, 60, 120, 60, 240], goal: [90, 40, 90], bad: [180], take: [60, 30, 60] };
  Object.keys(W).forEach(k => { const f = SFX[k]; if (typeof f === "function") SFX[k] = function () { buzz(W[k]); return f.apply(this, arguments); }; });
})();
const VIN = { seen: null };
function vinheta() {
  if (typeof S === "undefined" || !S || S.phase !== "final" || !S.win) return;
  const w = S.win, key = (S.code || "") + ":" + (w.t || w.reason || "");
  if (VIN.seen === key) return; VIN.seen = key;
  if (w.t && Date.now() - w.t > 20000) return; // quem chegou depois não vê a vinheta
  const p = w.pid && S.players ? S.players.find(x => x.pid === w.pid) : null;
  const team = w.team != null && typeof TEAM !== "undefined" ? TEAM[w.team] : null;
  const mine = (p && p.pid === MYPID) || (team && S.players && S.players.some(x => x.pid === MYPID && x.team === w.team));
  const name = p ? p.name : team ? "Time " + team.n : "Fim de jogo";
  const cols = ["var(--acc)", "var(--acc2)", "#ffffff", "var(--acc)"];
  let conf = ""; for (let i = 0; i < 70; i++) conf += `<i style="left:${Math.random() * 100}%;background:${cols[i % 4]};animation-delay:${(Math.random() * 1.2).toFixed(2)}s;animation-duration:${(2.2 + Math.random() * 1.6).toFixed(2)}s;--r:${Math.round(Math.random() * 720 - 360)}deg;width:${6 + Math.round(Math.random() * 6)}px"></i>`;
  const el = document.createElement("div"); el.className = "vinheta";
  el.innerHTML = `<div class="vin-conf">${conf}</div><div class="vin-in"><span class="vin-k">${mine ? "Você é o campeão!" : "Fim de jogo"}</span><div class="vin-kit">${p && typeof AV === "function" ? AV(p) : "🏆"}</div><b class="vin-n">${esc(name)}</b><span class="vin-r">${esc(w.reason || "")}</span><span class="vin-tap">toque para ver o resultado</span></div>`;
  document.body.appendChild(el);
  buzz([120, 60, 120, 60, 300]);
  const close = () => { el.classList.add("out"); setTimeout(() => el.remove(), 500); };
  el.onclick = close; setTimeout(close, 4200);
}
setInterval(vinheta, 400);

/* tarja de TV: "sua vez", "começou" */
function tarja(txt, sub) {
  const el = document.createElement("div"); el.className = "tarja";
  el.innerHTML = `<b>${esc(txt)}</b>${sub ? `<span>${esc(sub)}</span>` : ""}`;
  document.body.appendChild(el); setTimeout(() => el.classList.add("out"), 1700); setTimeout(() => el.remove(), 2200);
}
(function () { if (typeof SFX === "undefined" || typeof SFX.turn !== "function") return; const f = SFX.turn; SFX.turn = function () { tarja("Sua vez!", "o jogo está esperando você"); return f.apply(this, arguments); }; })();
const PHW = { last: null };
setInterval(() => { if (typeof S === "undefined" || !S) { PHW.last = null; return; } if (PHW.last === "lobby" && S.phase !== "lobby" && S.phase !== "final") tarja("Bola rolando!", "a partida começou"); PHW.last = S.phase; }, 300);

/* ---------- dicas na sala de espera ---------- */
const DICAS = ["Os 4 clubes do Litoral não podem ser recomprados. Quem fecha os quatro ganha na hora.", "Cair de novo no próprio clube sobe o estádio um nível.", "Recompra custa 1,5× o que o dono investiu. Às vezes vale esperar ele construir.", "Impostos e multas vão pro bicho da Concentração. Quem cair lá leva tudo.", "Expulso? Tirar dupla no dado também tira você do STJD."];
function dicaTxt() { return DICAS[Math.floor(Date.now() / 7000) % DICAS.length]; }
function dicaBox() { return `<div class="dica" aria-live="polite"><span class="ld"><i></i><i></i><i></i></span><b>Enquanto a galera chega</b><span class="tx">${dicaTxt()}</span></div>`; }
setInterval(() => { const t = document.querySelector(".dica .tx"); if (t && t.textContent !== dicaTxt()) { t.textContent = dicaTxt(); t.classList.remove("in"); void t.offsetWidth; t.classList.add("in"); } }, 1000);
