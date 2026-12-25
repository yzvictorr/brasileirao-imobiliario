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
ok(D.BOARD.filter(b => b.k === "club").length === 22, "22 clubes");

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
    if (T.step === "roll") { if (p.jail && R(2) && p.money > 100) h({ t: "jailpay" }, cur); h({ t: "roll" }, cur); }
    else if (T.step === "buy") { if (R(10) < 7) h({ t: "buy" }, cur); else h({ t: "pass" }, cur); }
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
  const a = E.P(S, "p0"), b = E.P(S, "p2"); ok(h({ t: "pix", v: 100 }) && a.money === 1400 && b.money === 1600 && !h({ t: "pix", v: 99999 }), "pix"); }
{ const keep = stats.fim; stats.fim = {}; for (let i = 0; i < 120; i++) { const S = game([4, 6, 8, 12][i % 4], { duo: 1, mins: i % 2 ? 60 : 30, inst: i % 3 ? 1 : 0 }); ok(S.win.pids.length === 2 && E.same(S, S.win.pids[0], S.win.pids[1]), "dupla vence junta"); } console.log("ok duplas: 120 partidas", JSON.stringify(stats.fim)); stats.fim = keep; }
