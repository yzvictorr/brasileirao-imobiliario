// quem ganhou, para o ranking da resenha: null enquanto não acabou. Em dupla, os dois têm a mesma colocação
const JOGO_CONTA = "bi";
function resultado(S) {
  if (S.phase !== "final" || !S.win) return null; if (!S.win.pid) return [];
  const ch = r => S.settings.duo ? "t" + r.team : r.pid, ordem = [...new Set(S.win.rank.map(ch))];
  return S.win.rank.map(r => ({ pid: r.pid, nome: (P(S, r.pid) || {}).name, pos: ordem.indexOf(ch(r)) + 1 }));
}
