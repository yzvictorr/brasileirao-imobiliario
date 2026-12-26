// node tests/test_game.js : simula centenas de partidas com robôs fazendo jogadas aleatórias
const D = require("../src/dados.js"); Object.assign(global, D);
const E = require("../src/engine.js");
const ok = (c, m) => { if (!c) { console.error("FALHOU:", m); process.exit(1); } };

// pênaltis: fim antecipado
ok(E.penOver({ a: "a", b: "b", kicks: [{ k: "a", g: 1 }, { k: "b", g: 0 }] }) === false, "1x0 ainda não acabou");
ok(E.penOver({ a: "a", b: "b", kicks: [{ k: "a", g: 1 }, { k: "b", g: 0 }, { k: "a", g: 1 }, { k: "b", g: 0 }] }) === true, "2x0 faltando 1 pra cada acabou");
ok(E.penOver({ a: "a", b: "b", kicks: [{ k: "a", g: 1 }, { k: "b", g: 1 }, { k: "a", g: 1 }, { k: "b", g: 1 }, { k: "a", g: 1 }, { k: "b", g: 1 }] }) === false, "3x3 vai pras alternadas");
ok(E.penOver({ a: "a", b: "b", kicks: [{ k: "a", g: 1 }, { k: "b", g: 1 }, { k: "a", g: 1 }, { k: "b", g: 1 }, { k: "a", g: 1 }, { k: "b", g: 1 }, { k: "a", g: 1 }, { k: "b", g: 0 }] }) === true, "alternadas decidem");
ok(E.penOver({ a: "a", b: "b", kicks: [{ k: "a", g: 1 }, { k: "b", g: 1 }, { k: "a", g: 0 }, { k: "b", g: 1 }, { k: "a", g: 0 }] }) === true, "1x3 faltando 1: acabou");
ok(D.BOARD.length === 40, "40 casas");
{ // carta espera o botão; dívida: vende várias de uma vez e a vez segue
  let t = 1e12; const S = E.newGame("ABCD", "p0", "Ana"); E.applyAction(S, { t: "join", name: "B" }, "p1", t); E.applyAction(S, { t: "start" }, "p0", t); S.on = { p0: 1, p1: 1 };
  const c = S.turn.pid, p = E.P(S, c), o = c === "p0" ? "p1" : "p0"; S.turn.card = { kind: "mkt", id: D.MKT_CARDS.findIndex(x => x.f.in), t }; S.turn.step = "card"; S.turn.dl = t + 15000;
  ok(!E.applyAction(S, { t: "cardok" }, c, t + 100), "carta não passa no susto"); ok(!E.applyAction(S, { t: "cardok" }, o, t + 3000), "só quem tirou passa a carta");
  E.gameTick(S, t + 5000); ok(S.turn.step === "card", "carta fica na tela"); ok(E.applyAction(S, { t: "cardok" }, c, t + 5000) && S.turn.step === "end", "Continuar aplica a carta");
  const L = [1, 3, 6].filter(i => D.BOARD[i].price); L.forEach(i => S.own[i] = { pid: c, lvl: 1, inv: 100 }); S.own[39] = { pid: o, lvl: 1, inv: 100 }; p.money = -80; S.turn.dl = t + 60000;
  ok(!E.applyAction(S, { t: "sellbank", l: [L[0], 39] }, c, t + 6000) && S.own[L[0]], "não vende o que é dos outros"); ok(!E.applyAction(S, { t: "end" }, c, t + 6000), "devendo não passa a vez");
  ok(E.applyAction(S, { t: "sellbank", l: L.slice(0, 2) }, c, t + 6000) && p.money === 20 && !S.own[L[0]] && S.turn.dl < t + 12000, "vende duas juntas e a vez anda");
}
ok(D.BOARD.filter(b => b.k === "club").length === 22, "22 clubes");

{ // níveis por volta, viagem e Copa
  let t = 1e12; const S = E.newGame("NIVE", "p0", "Ana"); E.applyAction(S, { t: "join", name: "B" }, "p1", t); E.applyAction(S, { t: "start" }, "p0", t); S.on = { p0: 1, p1: 1 };
  const c = S.turn.pid, o = c === "p0" ? "p1" : "p0", p = E.P(S, c), h = (a, q) => E.applyAction(S, a, q || c, t), vez = (pos, step) => { p.pos = pos; S.turn.pid = c; S.turn.step = step; S.turn.dl = t + 60000; };
  p.money = 9000; vez(6, "buy"); ok(!h({ t: "buy", lvl: 3 }) && !h({ t: "buy", lvl: 1.5 }), "1ª volta não passa do nível 2");
  const m = p.money; ok(h({ t: "buy", lvl: 2 }) && S.own[6].lvl === 2 && p.money === m - 100 - E.upCost(6, 2) && S.own[6].inv === m - p.money, "compra direto no nível 2");
  vez(6, "upgrade"); ok(!h({ t: "upgrade", lvl: 3 }), "nível 3 só depois da 1ª volta"); p.laps = 1; ok(h({ t: "upgrade", lvl: 3 }) && S.own[6].lvl === 3, "2ª volta libera o 3"); vez(6, "upgrade"); ok(!h({ t: "upgrade" }), "o 4 ainda não"); p.laps = 2;
  vez(8, "buy"); ok(!h({ t: "buy", lvl: 4 }), "não compra direto no 4"); vez(6, "upgrade"); ok(h({ t: "upgrade", lvl: 4 }) && S.own[6].lvl === 4, "3ª volta libera o 4");
  vez(20, "roll"); ok(!h({ t: "fly", i: 3 }), "sem passagem não viaja"); p.pos = 30; p.fly = 1; { const m0 = p.money; p.money = D.FLY_FEE - 1; ok(!h({ t: "fly", i: 3 }), "sem dinheiro da passagem não viaja"); p.money = m0; } ok(!h({ t: "fly", i: 38 }) && !h({ t: "fly", i: 30 }) && !h({ t: "fly", i: 99 }) && !h({ t: "fly", i: 3 }, o), "destinos que não valem");
  const l = p.laps, g = p.money; ok(h({ t: "fly", i: 3 }) && !p.fly && p.pos === 3 && p.laps === l + 1 && p.money === g + D.LAP_BONUS - D.FLY_FEE, "paga a passagem, viaja e ganha a volta"); t += 9000; E.gameTick(S, t); ok(S.turn.step === "buy", "chega e pode comprar");
  const r = E.rentOf(S, 6, 7), cup = n => { S.turn.pid = c; p.pos = 7; S.turn.card = { kind: "var", id: D.VAR_CARDS.findIndex(x => x.f.mv === 20), t: t - 5000 }; S.turn.step = "card"; S.turn.dl = t + 9000; ok(h({ t: "cardok" }) && p.pos === 20, "a carta leva até a Copa"); t += 9000; E.gameTick(S, t); ok(S.turn.step === "pickcup", "Copa pede a sede"); ok(!h({ t: "cup", i: 8 }), "só propriedade sua"); ok(h({ t: "cup", i: 6 }) && S.cup.n === n && E.rentOf(S, 6, 7) === r * n, "Copa ×" + n); };
  cup(2); cup(4); cup(8);
  { // ataques e a Copa dobrando para outra pessoa
    const q = E.P(S, o); q.money = 9000; S.own[8] = { pid: o, lvl: 4, inv: 900 }; S.own[9] = { pid: o, lvl: 1, inv: 120 };
    const carta = k => { S.turn.pid = c; S.turn.hit = null; p.pos = 7; S.turn.card = { kind: "mkt", id: D.MKT_CARDS.findIndex(x => x.f.hit === k), t: t - 5000 }; S.turn.step = "card"; S.turn.dl = t + 9000; ok(h({ t: "cardok" }) && S.turn.step === "pickhit", "carta de ataque pede o alvo"); };
    carta("demo"); ok(!h({ t: "hit", i: 9 }) && !h({ t: "hit", i: 6 }) && !h({ t: "hit", i: 8 }, o), "alvos que não valem"); ok(h({ t: "hit", i: 8 }) && S.own[8].lvl === 3 && S.own[8].inv < 900 && E.takeCost(S, 8) > 0, "nível 4 cai para o 3");
    carta("luz"); ok(h({ t: "hit", i: 8 }) && E.rentOf(S, 8, 7) === 0, "sem luz não cobra"); const m0 = p.money; vez(6, "roll"); S.turn.mv = null; p.pos = 8; S.turn.step = "moving"; S.turn.dl = t - 1; E.gameTick(S, t); ok(p.money === m0, "quem cai não paga");
    for (let k = 0; k < 3; k++) { ok(S.own[8].luz === 3 - k, "conta as rodadas sem luz"); let g2 = 0; do { S.turn.step = "end"; ok(E.applyAction(S, { t: "end" }, S.turn.pid, t), "passa a vez"); } while (S.turn.pid !== o && g2++ < 5); }
    ok(!S.own[8].luz && E.rentOf(S, 8, 7) > 0, "a luz volta"); S.turn.pid = o; S.turn.step = "pickcup"; ok(h({ t: "cup", i: 8 }, o) && S.cup.n === 16, "a Copa dobra mesmo sendo de outra pessoa"); S.turn.pid = c;
  }
  S.cup = { i: 6, n: 8 }; h({ t: "sellbank", i: 6 }); ok(!S.cup, "vendeu a sede, acabou a Copa"); ok(D.reais(420) === "R$ 4,2 mi" && D.reais(60) === "R$ 600 mil" && D.reais(2500) === "R$ 25 mi", "dinheiro em milhões");
}

const R = n => Math.floor(Math.random() * n);
const stats = { fim: {}, turnos: 0, pen: 0, auc: 0, trade: 0, out: 0 };
function game(n, settings) {
  let t = 1e12;
  const S = E.newGame("ABCD", "p0", "Ana"); global.__S = S; for (let i = 1; i < n; i++) E.applyAction(S, { t: "join", name: "J" + i }, "p" + i, t);
  const h = (a, pid) => E.applyAction(S, a, pid, t);
  Object.entries(settings || {}).forEach(([k, v]) => h({ t: "set", k, v }, "p0"));
  ok(h({ t: "start" }, "p0"), "start");
  let guard = 0;
  while (S.phase === "game" && guard++ < 40000) {
    t += 300 + R(900);
    const T = S.turn, cur = T.pid, p = E.P(S, cur);
    // robôs mexem no patrimônio
    S.players.forEach(q => {
      if (q.out) return;
      if (q.money < 0) { const props = E.propsOf(S, q.pid); if (props.length && R(2)) h({ t: "sellbank", i: props[0] }, q.pid); else h({ t: "bankrupt" }, q.pid); }
      if (R(40) === 0) { const o = S.players.filter(x => !x.out && x.pid !== q.pid); if (o.length) { const to = o[R(o.length)]; const tp = E.propsOf(S, to.pid); h({ t: "offer", to: to.pid, give: E.propsOf(S, q.pid).slice(0, 1), get: tp.slice(0, 1), gm: R(100), tm: 0 }, q.pid); } }
    });
    S.trades.slice().forEach(x => { if (R(3) === 0) { if (h({ t: "tacc", id: x.id }, x.to)) stats.trade++; } });
    if (S.phase !== "game" || S.turn !== T || T.pid !== cur) { E.gameTick(S, t); continue; }
    if (T.step === "roll" && p.fly && R(2) && p.money >= 0) { stats.fly = (stats.fly || 0) + 1; h({ t: "fly", i: R(global.BOARD.length) }, cur); }
    else if (T.step === "pickcup") { stats.cup = (stats.cup || 0) + 1; const L = E.cupOpts(S, cur); ok(h({ t: "cup", i: L[R(L.length)] }, cur), "sede da Copa"); }
    else if (T.step === "pickhit") { stats[T.hit] = (stats[T.hit] || 0) + 1; const L = E.hitOpts(S, cur, T.hit); ok(L.length && h({ t: "hit", i: L[R(L.length)] }, cur), "ataque"); }
    else if (T.step === "roll") { if (p.jail && R(2) && p.money > 100) h({ t: "jailpay" }, cur); h({ t: "roll" }, cur); }
    else if (T.step === "buy") { const l = 1 + R(E.buyCap(p.pos, p)); if (R(10) < 7) { h({ t: "buy", lvl: l }, cur) || h({ t: "buy" }, cur); } else h({ t: "pass" }, cur); }
    else if (T.step === "takeover") { stats.take = (stats.take || 0) + 1; const i = p.pos, o = S.own[i]; const valid = o && o.pid !== cur && o.lvl < 4 && p.money >= E.takeCost(S, i); if (o) ok(o.lvl < 4, "recompra no nível máximo"); if (R(2) && valid) { const lv = o.lvl, old = E.P(S, o.pid), om = old.money, c = E.takeCost(S, i); h({ t: "takeover" }, cur); ok(S.own[i].pid === cur && S.own[i].lvl === lv && old.money === om + c, "recompra falhou"); } else h({ t: "skip" }, cur); }
    else if (T.step === "upgrade") { stats.up = (stats.up || 0) + 1; const i = p.pos; if (!S.own[i] || S.own[i].pid !== cur) { h({ t: "skip" }, cur); } else { const lv = S.own[i].lvl; if (R(10) < 8 && p.money >= E.upCost(i, lv + 1)) { h({ t: "upgrade" }, cur); ok(S.own[i].lvl === lv + 1 || S.phase !== "game", "não subiu de nível"); } else h({ t: "skip" }, cur); } }
    else if (T.step === "auction") { stats.auc += T.auc.bid === 0 ? 1 : 0; const q = S.players.filter(x => !x.out)[R(n)]; if (q && R(2)) h({ t: "bid", v: T.auc.bid + 10 + R(40) }, q.pid); }
    else if (T.step === "pickpen") { const o = S.players.filter(x => !x.out && x.pid !== cur); h({ t: "penpick", pid: o[R(o.length)].pid }, cur); }
    else if (T.step === "pen") {
      const pen = T.pen; stats.pen++;
      if (!pen.showT) {
        const v = E.view(S, pen.keeper); ok(!v.turn.pen.ch[pen.kicker] || pen.kicker === pen.keeper, "escolha do batedor vazou");
        h({ t: "pen", v: R(3) }, pen.kicker); h({ t: "pen", v: R(3) }, pen.keeper);
      }
    }
    else if (T.step === "end") { if (p.money >= 0) h({ t: "end" }, cur); }
    E.gameTick(S, t);
    S.players.forEach(q => ok(q.out || q.pos >= 0 && q.pos < global.BOARD.length, "posição inválida"));
    Object.keys(S.own).forEach(i => { ok(global.BOARD[i].price, "dono em casa que não é propriedade"); ok(S.own[i].lvl >= 1 && S.own[i].lvl <= (global.BOARD[i].k === "club" ? 4 : 1), "nível inválido"); });
  }
  if (S.phase !== "final" && !S.settings.mins) { stats.fim["sem tempo, sem vencedor ainda"] = (stats.fim["sem tempo, sem vencedor ainda"] || 0) + 1; return S; }
  if (S.phase !== "final") { console.error("não acabou", S.turn, S.players.map(p => p.money)); process.exit(1); }
  stats.turnos += S.turn ? S.turn.n : 0; stats.out += S.players.filter(p => p.out).length;
  const why = S.win.reason.split(":")[0]; stats.fim[why] = (stats.fim[why] || 0) + 1;
  ok(S.win.rank[0].pid === S.win.pid, "vencedor primeiro no ranking");
  return S;
}
for (let k = 0; k < 150; k++) game(2 + (k % 7), { mins: [30, 45, 60, 0][k % 4] || 0, inst: k % 4 === 3 ? 1 : k % 2, crit: k % 3 ? "dinheiro" : "patrimonio", tTurn: 30 });
console.log("ok: 150 partidas", JSON.stringify(stats));

// tabuleiro grande: 12 jogadores, 52 casas
{ const keep = stats.fim; stats.fim = {}; for (let i = 0; i < 80; i++) game(12, { tab: 52 }); console.log("ok 52 casas:", 80, "partidas", JSON.stringify(stats.fim)); stats.fim = keep;
  const S = E.newGame("WXYZ", "p0", "Ana"); for (let i = 1; i < 10; i++) E.applyAction(S, { t: "join", name: "J" + i }, "p" + i, 1e12); E.applyAction(S, { t: "start" }, "p0", 1e12); ok(S.big === 1 && E.view(S, "p0") && global.BOARD.length === 52, "auto: 10 jogadores = 52 casas");
  const S2 = E.newGame("WXYQ", "p0", "Ana"); for (let i = 1; i < 6; i++) E.applyAction(S2, { t: "join", name: "J" + i }, "p" + i, 1e12); E.applyAction(S2, { t: "start" }, "p0", 1e12); E.view(S2, "p0"); ok(!S2.big && global.BOARD.length === 40, "auto: 6 jogadores = 40 casas"); }

// duplas: parceiros somam estados, não pagam ingresso entre si e vencem juntos
{ const t0 = 1e12, S = E.newGame("DUPL", "p0", "Ana"), h = (a, p) => E.applyAction(S, a, p || "p0", t0);
  for (let i = 1; i < 5; i++) h({ t: "join", name: "J" + i }, "p" + i);
  ok(h({ t: "set", k: "duo", v: 1 }), "liga duplas"); ok(!h({ t: "start" }), "5 jogadores não fecham duplas");
  h({ t: "leave" }, "p4"); const old = E.P(S, "p0").team; ok(h({ t: "duoswap", pid: "p2" }), "trocar de dupla"); ok(E.same(S, "p0", "p2") && !E.same(S, "p0", "p1") && E.same(S, "p1", "p3"), "duplas depois da troca");
  ok(h({ t: "start" }), "4 jogadores começam"); ok(!E.same(S, S.order[0], S.order[1]) && E.same(S, S.order[0], S.order[2]), "ordem alternada");
  const g = E.groupIdx(0); g.forEach((i, k) => { S.own[i] = { pid: k ? "p2" : "p0", lvl: 1, inv: 100 }; }); ok(E.ownsGroup(S, "p0", 0) && E.ownsGroup(S, "p2", 0) && !E.ownsGroup(S, "p1", 0), "estado soma a dupla");
  const a = E.P(S, "p0"), b = E.P(S, "p2"); ok(h({ t: "pix", v: 100 }) && a.money === 2400 && b.money === 2600 && !h({ t: "pix", v: 99999 }), "pix"); }
{ const keep = stats.fim; stats.fim = {}; for (let i = 0; i < 120; i++) { const S = game([4, 6, 8, 12][i % 4], { duo: 1, mins: i % 2 ? 60 : 30, inst: i % 3 ? 1 : 0 }); ok(S.win.pids.length === 2 && E.same(S, S.win.pids[0], S.win.pids[1]), "dupla vence junta"); } console.log("ok duplas: 120 partidas", JSON.stringify(stats.fim)); stats.fim = keep; }
