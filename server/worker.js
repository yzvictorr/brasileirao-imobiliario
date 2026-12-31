// GERADO pelo build.py a partir de src/. Não edite aqui.
/* ===== Brasileirão Imobiliário: tabuleiro e cartas =====
   40 casas, no sentido do jogo (0 = Largada). Para trocar um clube, mude só o nome, a sigla e as cores. */

// grupos (os "estados"): quem completa um grupo pode construir
const GROUPS = [
  { id: 0, name: "Goiás", uf: "GO", color: "#8a5529" },
  { id: 1, name: "Nordeste", uf: "NE", color: "#35c4f2" },
  { id: 2, name: "Paraná", uf: "PR", color: "#ff6fb8" },
  { id: 3, name: "Rio Grande do Sul", uf: "RS", color: "#ff8412" },
  { id: 4, name: "Minas Gerais", uf: "MG", color: "#d3122a" },
  { id: 5, name: "Rio de Janeiro", uf: "RJ", color: "#ffd800" },
  { id: 6, name: "São Paulo", uf: "SP", color: "#0f9d4b" },
  { id: 7, name: "Os Gigantes", uf: "★★", color: "#1c3fb8" },
  { id: 8, name: "Os Gringos", uf: "EXT", color: "#7b2cbf", big: 1 }
];
// cada clube tem o seu preço. big = clube grande (⭐): ingresso 25% mais caro
// st = estádio do clube (é o nome do nível máximo). r = arena retangular (senão, estádio oval)
function club(n, s, a, b, g, price, big, st, r) { return { k: "club", n, s, a, b, g, price, big: big ? 1 : 0, st, shape: r ? "r" : "o" }; }
// Litoral: 4 clubes do litoral. Não constroem; o ingresso sobe com quantos deles o dono tem. Quem tiver os 4 vence.
function lit(n, s, a, b, city, st) { return { k: "lit", n, s, a, b, city, st, price: 200 }; }
const BOARD_STD = [
  { k: "go", n: "Largada", s: "Cota de TV" },
  club("Atlético-GO", "ACG", "#c8102e", "#151515", 0, 60, 0, "Antônio Accioly"),
  { k: "mkt", n: "Mercado da Bola" },
  club("Goiás", "GOI", "#00703c", "#ffffff", 0, 70, 0, "Serrinha"),
  { k: "tax", n: "Fair Play Financeiro", amt: 200 },
  lit("Santos", "SAN", "#ffffff", "#151515", "Santos", "Vila Belmiro"),
  club("Náutico", "NAU", "#e30613", "#ffffff", 1, 100, 0, "Aflitos"),
  { k: "var", n: "VAR" },
  club("Bahia", "BAH", "#0055a4", "#e30613", 1, 110, 0, "Arena Fonte Nova"),
  club("Fortaleza", "FOR", "#0b3d91", "#e30613", 1, 120, 0, "Castelão"),
  { k: "jail", n: "STJD", s: "Só visitando" },
  club("Operário-PR", "OPE", "#151515", "#ffffff", 2, 130, 0, "Germano Krüger"),
  { k: "util", n: "Patrocínio Master", s: "PAT", price: 150 },
  club("Coritiba", "CFC", "#00543a", "#ffffff", 2, 140, 0, "Couto Pereira"),
  club("Athletico-PR", "CAP", "#c8102e", "#151515", 2, 160, 0, "Arena da Baixada", 1),
  lit("Sport", "SPT", "#d71920", "#151515", "Recife", "Ilha do Retiro"),
  club("Juventude", "JUV", "#00873e", "#ffffff", 3, 170, 0, "Alfredo Jaconi"),
  { k: "mkt", n: "Mercado da Bola" },
  club("Grêmio", "GRE", "#0d80bf", "#151515", 3, 200, 1, "Arena do Grêmio", 1),
  club("Internacional", "INT", "#e30613", "#ffffff", 3, 210, 1, "Beira-Rio"),
  { k: "copa", n: "Copa do Mundo", s: "Escolha a sede" },
  club("América-MG", "AME", "#00843d", "#151515", 4, 210, 0, "Independência", 1),
  { k: "var", n: "VAR" },
  club("Cruzeiro", "CRU", "#0033a0", "#ffffff", 4, 240, 1, "Mineirão"),
  club("Atlético-MG", "CAM", "#151515", "#ffffff", 4, 260, 1, "Arena MRV", 1),
  lit("Vitória", "VIT", "#d6001c", "#151515", "Salvador", "Barradão"),
  club("Vasco", "VAS", "#151515", "#d6001c", 5, 260, 1, "São Januário"),
  club("Botafogo", "BOT", "#151515", "#ffffff", 5, 280, 1, "Nilton Santos"),
  { k: "util", n: "Material Esportivo", s: "MAT", price: 150 },
  club("Fluminense", "FLU", "#8a1538", "#00613c", 5, 280, 1, "Maracanã"),
  { k: "park", n: "Viagem", s: "Escolha o destino" },
  club("Bragantino", "RBB", "#ffffff", "#d6001c", 6, 280, 0, "Nabi Abi Chedid"),
  club("São Paulo", "SAO", "#e30613", "#151515", 6, 320, 1, "Morumbis"),
  { k: "mkt", n: "Mercado da Bola" },
  club("Corinthians", "COR", "#151515", "#ffffff", 6, 340, 1, "Neo Química Arena", 1),
  lit("Ceará", "CEA", "#151515", "#ffffff", "Fortaleza", "Arena Castelão"),
  { k: "var", n: "VAR" },
  club("Palmeiras", "PAL", "#006437", "#ffffff", 7, 380, 1, "Allianz Parque", 1),
  { k: "gojail", n: "Expulso!", s: "Vá para o STJD" },
  club("Flamengo", "FLA", "#c8102e", "#151515", 7, 420, 1, "Maracanã")
];
// tabuleiro grande (52 casas) para salas com 9 jogadores ou mais: 9 clubes a mais e 3 casas especiais
const BOARD_BIG = (() => {
  const S = n => BOARD_STD.find(b => b.n === n);
  const mkt = { k: "mkt", n: "Mercado da Bola" }, vr = { k: "var", n: "VAR" };
  return [
    S("Largada"), S("Atlético-GO"), mkt, S("Goiás"), club("Vila Nova", "VIL", "#d6001c", "#ffffff", 0, 80, 0, "OBA"), S("Fair Play Financeiro"), S("Santos"),
    S("Náutico"), vr, S("Bahia"), club("Santa Cruz", "SCZ", "#151515", "#d6001c", 1, 115, 0, "Arruda"), S("Fortaleza"), Object.assign({}, mkt),
    S("STJD"), S("Operário-PR"), S("Patrocínio Master"), S("Coritiba"), club("Paraná", "PAR", "#0033a0", "#d6001c", 2, 150, 0, "Vila Capanema"), S("Athletico-PR"), S("Sport"),
    S("Juventude"), Object.assign({}, mkt), club("Caxias", "CAX", "#8a1538", "#ffffff", 3, 190, 0, "Centenário"), S("Grêmio"), S("Internacional"), Object.assign({}, vr),
    S("Copa do Mundo"), S("América-MG"), Object.assign({}, vr), S("Cruzeiro"), S("Atlético-MG"), S("Vitória"), S("Vasco"), S("Botafogo"), S("Material Esportivo"),
    S("Fluminense"), club("Benfica", "BEN", "#e30613", "#ffffff", 8, 300, 1, "Estádio da Luz"), Object.assign({}, mkt), club("Porto", "POR", "#0055a4", "#ffffff", 8, 310, 1, "Estádio do Dragão"),
    S("Viagem"), S("Bragantino"), club("Ponte Preta", "PON", "#151515", "#ffffff", 6, 300, 0, "Moisés Lucarelli"), S("São Paulo"), Object.assign({}, mkt), S("Corinthians"), S("Ceará"),
    Object.assign({}, vr), club("Boca Juniors", "BOC", "#0033a0", "#ffd200", 8, 390, 1, "La Bombonera"), club("River Plate", "RIV", "#ffffff", "#d6001c", 8, 400, 1, "Monumental", 1), S("Palmeiras"), S("Expulso!"), S("Flamengo")
  ];
})();
// qual tabuleiro vale agora: chame useBoard(S) antes de usar BOARD (um jogo por vez em cada processo)
let BOARD = BOARD_STD, SIDE = 10, JAIL = 10, LITS = [5, 15, 25, 35], UTILS = [12, 28];
function boardOf(S) { return S && S.big ? BOARD_BIG : BOARD_STD; }
function useBoard(S) {
  BOARD = boardOf(S); SIDE = BOARD.length / 4; JAIL = SIDE;
  LITS = BOARD.map((b, i) => b.k === "lit" ? i : -1).filter(i => i >= 0); UTILS = BOARD.map((b, i) => b.k === "util" ? i : -1).filter(i => i >= 0);
  if (false) Object.assign(globalThis, { BOARD, SIDE, JAIL, LITS, UTILS });
  return BOARD;
}
// cartas que mandam "avançar até" um clube: o índice é do tabuleiro normal; aqui acha a mesma casa no tabuleiro da sala
function sqOfStd(i) { const n = BOARD_STD[i] && BOARD_STD[i].n; const k = BOARD.findIndex(b => b.n === n); return k < 0 ? i : k; }

// níveis do estádio: compra no 1; só sobe caindo de novo na própria casa; no 4 ninguém recompra
// simulação de cada estádio de verdade (nível máximo), feita a partir de pesquisa sobre cada um.
// bowl = estádio em anel (oval). Campos: open (graus abertos num dos gols), tiers (anéis), roof: membrane | petal | opaque | partial | none,
//   seats (cores das cadeiras), mosaic (cadeiras misturadas), ext (cor por fora), pillars: y | plain, ramps, glass, lake, gapBuilding
// box = estádio de arquibancadas retas, cada lado com a sua: sides.t/b/l/r = { d: tamanho 0-4, roof: coberta?, curve: em curva, c: cores }
//   corners (cantos fechados), facade: { side, kind: colonial | glass | led | stripes | screen }, arches, retract (teto retrátil), placar, cross, towers
const STADIUMS = {
  "Maracanã": { type: "bowl", tiers: 1, roof: "membrane", seats: ["#f2c400", "#1f5bd8", "#ffffff"], mosaic: 1, ext: "#d9dde3", pillars: "plain", ramps: 1 },
  "Mineirão": { type: "bowl", tiers: 2, roof: "membrane", seats: ["#cfd4dc", "#f2c400", "#ff8a1c", "#d6262b", "#7a3fb5"], sectors: 1, ext: "#c3c7cd", pillars: "y" },
  "Morumbis": { type: "bowl", tiers: 2, roof: "none", seats: ["#b9bcc2", "#d6262b", "#151515", "#ffffff"], sectors: 1, ext: "#b8bbc0", pillars: "plain", towers: 1 },
  "Beira-Rio": { type: "bowl", tiers: 1, roof: "petal", seats: ["#d6262b"], ext: "#eceff3" },
  "Castelão": { type: "bowl", tiers: 2, roof: "opaque", seats: ["#e3e6ea", "#9aa6b8"], mosaic: 1, ext: "#9fd0ea", glass: 1 },
  "Arena Castelão": { type: "bowl", tiers: 2, roof: "opaque", seats: ["#e3e6ea", "#9aa6b8"], mosaic: 1, ext: "#9fd0ea", glass: 1 },
  "Arena Fonte Nova": { type: "bowl", tiers: 2, open: 70, roof: "membrane", seats: ["#2e8b57", "#5cbf7a", "#1d6b43", "#8fd19e"], mosaic: 1, ext: "#e9edf1", lake: 1 },
  "Couto Pereira": { type: "bowl", tiers: 1, roof: "partial", seats: ["#00543a", "#ffffff"], mosaic: 1, mosaicN: 70, ext: "#cfd3d9", towers: 1, small: 1 },
  "Barradão": { type: "bowl", tiers: 1, open: 60, roof: "none", seats: ["#b9bcc2", "#d6001c", "#151515"], sectors: 1, ext: "#c2c5ca", gapBuilding: 1, towers: 1, small: 1 },
  "São Januário": { type: "box", ext: "#ece6d6", corners: 0, towers: 1, placar: "r", cross: 1, seats: ["#bdbdbd", "#151515", "#ffffff"],
    sides: { b: { d: 2, roof: 1 }, t: { d: 3 }, l: { d: 3, curve: 1 }, r: { d: 0 } }, facade: { side: "b", kind: "colonial" } },
  "Allianz Parque": { type: "box", ext: "#2b2f35", corners: 1, seats: ["#0b7a3e", "#0f5f32", "#e9ecef"],
    sides: { b: { d: 4, roof: 1 }, t: { d: 4, roof: 1 }, l: { d: 3, roof: 1 }, r: { d: 3, roof: 1 } }, facade: { side: "b", kind: "led" } },
  "Neo Química Arena": { type: "box", ext: "#e6e9ee", corners: 0, seats: ["#2a2a2a", "#e5e5e5"],
    sides: { b: { d: 4, roof: 1 }, t: { d: 4, roof: 1 }, l: { d: 2 }, r: { d: 2 } }, facade: { side: "b", kind: "screen" }, facade2: { side: "t", kind: "glass" } },
  "Arena MRV": { type: "box", ext: "#f2f2f2", corners: 1, seats: ["#151515", "#ffffff"], mosaic: 1,
    sides: { b: { d: 4, roof: 1 }, t: { d: 4, roof: 1 }, l: { d: 4, roof: 1 }, r: { d: 4, roof: 1 } }, facade: { side: "b", kind: "stripes" } },
  "Arena do Grêmio": { type: "box", ext: "#0d80bf", corners: 1, seats: ["#0d80bf", "#151515", "#ffffff"], mosaic: 1,
    sides: { b: { d: 4, roof: 1 }, t: { d: 4, roof: 1 }, l: { d: 3, roof: 1 }, r: { d: 3, roof: 1 } }, facade: { side: "b", kind: "led" } },
  "Arena da Baixada": { type: "box", ext: "#4a1518", corners: 1, retract: 1, seats: ["#c8102e", "#151515"],
    sides: { b: { d: 4, roof: 1 }, t: { d: 4, roof: 1 }, l: { d: 3, roof: 1 }, r: { d: 3, roof: 1 } } },
  "Nilton Santos": { type: "box", ext: "#d6dbe3", corners: 0, arches: 1, seats: ["#151515", "#ffffff", "#9aa3b0"], mosaic: 1,
    sides: { b: { d: 3, roof: 1 }, t: { d: 3, roof: 1 }, l: { d: 3, roof: 1 }, r: { d: 3, roof: 1 } } },
  "Independência": { type: "box", ext: "#d9dde4", corners: 1, seats: ["#00843d", "#151515", "#cfd4dc"], mosaic: 1, small: 1,
    sides: { b: { d: 3, roof: 1 }, t: { d: 3, roof: 1 }, l: { d: 2 }, r: { d: 2 } } },
  "Vila Belmiro": { type: "box", ext: "#f4f4f4", corners: 0, towers: 1, small: 1, seats: ["#ffffff", "#151515", "#cfcfcf"],
    sides: { b: { d: 2, roof: 1 }, t: { d: 2 }, l: { d: 2 }, r: { d: 2 } } },
  "Ilha do Retiro": { type: "box", ext: "#e2e2e2", corners: 0, towers: 1, placar: "r", small: 1, seats: ["#d71920", "#151515"],
    sides: { b: { d: 2, roof: 1 }, t: { d: 3 }, l: { d: 2, curve: 1 }, r: { d: 1 } } },
  "Aflitos": { type: "box", ext: "#e9e9e9", corners: 0, towers: 1, small: 1, seats: ["#e30613", "#ffffff"],
    sides: { b: { d: 2, roof: 1 }, t: { d: 2 }, l: { d: 2 }, r: { d: 1 } } },
  "Serrinha": { type: "box", ext: "#e2e6ea", corners: 0, towers: 1, small: 1, seats: ["#00703c", "#ffffff"],
    sides: { b: { d: 2, roof: 1 }, t: { d: 2 }, l: { d: 1 }, r: { d: 1 } } },
  "Antônio Accioly": { type: "box", ext: "#d8d8d8", corners: 0, towers: 1, small: 1, seats: ["#c8102e", "#151515"],
    sides: { b: { d: 2, roof: 1 }, t: { d: 2 }, l: { d: 1 }, r: { d: 0 } } },
  "Germano Krüger": { type: "box", ext: "#d4d7dc", corners: 0, towers: 1, small: 1, seats: ["#151515", "#ffffff"],
    sides: { b: { d: 2, roof: 1 }, t: { d: 2 }, l: { d: 1 }, r: { d: 1 } } },
  "Alfredo Jaconi": { type: "box", ext: "#d9dde2", corners: 0, towers: 1, small: 1, seats: ["#00873e", "#ffffff"],
    sides: { b: { d: 2, roof: 1 }, t: { d: 2 }, l: { d: 2 }, r: { d: 1 } } },
  "Nabi Abi Chedid": { type: "box", ext: "#e6e6e6", corners: 0, towers: 1, small: 1, seats: ["#ffffff", "#d6001c"],
    sides: { b: { d: 2, roof: 1 }, t: { d: 2 }, l: { d: 1 }, r: { d: 1 } } },
  // tabuleiro grande (a partir de fotos): arcC = cor dos arcos, teto = cor da cobertura
  "Estádio da Luz": { type: "bowl", tiers: 2, roof: "membrane", seats: ["#d6262b", "#b91c22"], ext: "#8f1a20", pillars: "plain", arches: 1, arcC: "#e0262e" },
  "Estádio do Dragão": { type: "bowl", tiers: 2, roof: "partial", seats: ["#1f49b6", "#17388f"], ext: "#eef1f6", glass: 1 },
  "La Bombonera": { type: "box", ext: "#0b3a8f", corners: 1, seats: ["#f7c600", "#0b3a8f"],
    sides: { b: { d: 1 }, t: { d: 4 }, l: { d: 4 }, r: { d: 4 } }, facade: { side: "b", kind: "boca" } },
  "Monumental": { type: "bowl", tiers: 2, roof: "none", seats: ["#f4f4f2", "#d6262b", "#f4f4f2"], sectors: 1, ext: "#e4e0d8", pillars: "plain", red: 1 },
  "Arruda": { type: "bowl", tiers: 2, roof: "none", seats: ["#c9ccd1", "#c81d25", "#1a1a1a", "#ffffff"], sectors: 1, ext: "#c4c6ca", pillars: "y", towers: 1 },
  "Moisés Lucarelli": { type: "box", ext: "#f5f5f3", corners: 1, small: 1, towers: 1, seats: ["#c9ccd1", "#1a1a1a"],
    sides: { b: { d: 3 }, t: { d: 2, roof: 1 }, l: { d: 2 }, r: { d: 2 } }, facade: { side: "b", kind: "vigia" } },
  "Vila Capanema": { type: "box", ext: "#e8edf3", corners: 0, small: 1, towers: 1, seats: ["#1d4fa8", "#d6001c"],
    sides: { b: { d: 2, roof: 1 }, t: { d: 3, roof: 1 }, l: { d: 2 }, r: { d: 0 } }, facade: { side: "b", kind: "glass" } },
  "Centenário": { type: "box", ext: "#d8dadd", corners: 1, small: 1, towers: 1, seats: ["#2b86bd", "#8a1538"], sectors: 1,
    sides: { b: { d: 2, roof: 1 }, t: { d: 3 }, l: { d: 2 }, r: { d: 2 } } },
  "OBA": { type: "box", ext: "#c81d25", corners: 0, small: 1, towers: 1, seats: ["#d6001c", "#ffffff"],
    sides: { b: { d: 1 }, t: { d: 2, roof: 1 }, l: { d: 1 }, r: { d: 1 } } }
};
// escudos: mesmo esquema do Prancheta FC (imagem do Transfermarkt pelo ID do clube)
const TM = {"BEN": 294, "POR": 720, "BOC": 189, "RIV": 209, "ACG": 15172, "GOI": 3197, "SAN": 221, "NAU": 2646, "BAH": 10010, "FOR": 10870, "OPE": 27214, "CFC": 776, "CAP": 679, "SPT": 8718, "JUV": 10492, "GRE": 210, "INT": 6600, "AME": 2863, "CRU": 609, "CAM": 330, "VIT": 2125, "VAS": 978, "BOT": 537, "FLU": 2462, "RBB": 8793, "SAO": 585, "COR": 199, "CEA": 2029, "PAL": 1023, "FLA": 614};
const LEVELS = ["", "Campinho", "Estádio de Bairro", "Estádio", "Arena Monumental"];
// dinheiro: cada unidade do motor vale R$ 10 mil (100 = R$ 1 mi)
const UNID = 10;
function reais(n) { const v = Math.abs(Math.round(n)); return "R$ " + (v < 100 ? v * UNID + (v ? " mil" : "") : String(v / 100).replace(".", ",") + " mi"); }
const RENT_MULT = [0, 0.15, 0.45, 1, 2];      // ingresso = preço × isso (×1,25 clube grande, ×2 estado completo)
const UP_MULT = [0, 0, 0.6, 0.9, 1.2];        // custo para subir para o nível (× preço)
const TAKEOVER = 1.5;                         // recompra = 1,5 × tudo o que foi investido na casa
const FLY_FEE = 200, LUZ_N = 3; // passagem da Viagem e rodadas sem luz
const LAP_BONUS = 300;                        // bônus por volta completa
const LIT_RENT = [30, 70, 150, 300];

/* cartas: f = efeito (o motor sabe ler)
   mv: avança até a casa | back: volta n casas | jail: vai pro STJD | free: efeito suspensivo
   in/out: recebe/paga do banco | each: recebe de cada (negativo = paga a cada) | rep: reforma (por estrutura, por arena) | hit: ataque a um estádio (demo = perde um nível, luz = sem ingresso por LUZ_N rodadas)
   nlit / nutil: avança até o Litoral / Patrocínio mais próximo | pen: disputa de pênaltis */
const CUP_CARD = { t: "Classificado para a Copa!", d: "Avance até a casa Copa do Mundo e escolha a sede. Se passar pela Largada, receba o bônus da volta.", f: { mv: 20 } };
const LUZ_CARD = { t: "Apagão no estádio!", d: "Corte a luz de um estádio adversário. Ele não cobra ingresso por 3 rodadas.", f: { hit: "luz" } };
const DEMO_CARD = { t: "Estádio interditado!", d: "Escolha um estádio adversário para demolir um nível. Vale até contra o nível 4.", f: { hit: "demo" } };
const VAR_CARDS = [
  { t: "Contra-ataque fulminante!", d: "Avance até a Largada e receba o bônus da volta.", f: { mv: 0 } },
  { t: "Jogo na Vila", d: "Avance até o Santos. Se passar pela Largada, receba o bônus da volta.", f: { mv: 5 } },
  { t: "Jogo na praia", d: "Avance até o clube do Litoral mais próximo. Se tiver dono, pague o dobro do ingresso.", f: { nlit: 1 } },
  { t: "Ação de marketing", d: "Avance até o patrocínio mais próximo. Se tiver dono, pague 10× o valor dos dados.", f: { nutil: 1 } },
  { t: "Gol anulado pelo VAR", d: "Volte 3 casas.", f: { back: 3 } },
  { t: "Cartão vermelho direto!", d: "Vá direto para o STJD, sem passar pela Largada.", f: { jail: 1 } },
  { t: "Efeito suspensivo", d: "Guarde esta carta: ela tira você do STJD de graça.", f: { free: 1 } },
  { t: "Pênalti a favor!", d: "Receba R$ 2 mi.", f: { in: 200 } },
  { t: "Melhor em campo", d: "Receba R$ 1 mi de prêmio.", f: { in: 100 } },
  { t: "Reforma dos estádios", d: "Pague R$ 300 mil por nível de estádio acima do Campinho e R$ 1 mi por estádio nível 4.", f: { rep: [30, 100] } },
  { t: "Atraso pra entrar em campo", d: "Multa de R$ 300 mil.", f: { out: 30 } },
  { t: "Eleito capitão do time", d: "Pague R$ 300 mil a cada jogador.", f: { each: -30 } },
  { t: "Disputa de pênaltis!", d: "Escolha um adversário. Quem vencer leva R$ 2 mi do outro.", f: { pen: 200 } },
  { t: "Final no Allianz", d: "Avance até o Palmeiras.", f: { mv: 37 } },
  { t: "Clássico no Beira-Rio", d: "Avance até o Internacional. Se passar pela Largada, receba o bônus da volta.", f: { mv: 19 } },
  { t: "Disputa de pênaltis!", d: "Escolha um adversário. Quem vencer leva R$ 2 mi do outro.", f: { pen: 200 } },
  CUP_CARD, DEMO_CARD, LUZ_CARD
];
const MKT_CARDS = [
  { t: "Bicho pela vitória", d: "Avance até a Largada e receba o bônus da volta.", f: { mv: 0 } },
  { t: "Erro na folha a seu favor", d: "Receba R$ 3 mi.", f: { in: 300 } },
  { t: "Departamento médico", d: "Pague R$ 1 mi.", f: { out: 100 } },
  { t: "Venda de camisas", d: "Receba R$ 1 mi.", f: { in: 100 } },
  { t: "Efeito suspensivo", d: "Guarde esta carta: ela tira você do STJD de graça.", f: { free: 1 } },
  { t: "Briga no vestiário", d: "Vá direto para o STJD, sem passar pela Largada.", f: { jail: 1 } },
  { t: "Bilheteria do clássico", d: "Receba R$ 500 mil de cada jogador.", f: { each: 50 } },
  { t: "Meta batida", d: "Receba R$ 1,5 mi de bônus.", f: { in: 150 } },
  { t: "Restituição de imposto", d: "Receba R$ 500 mil.", f: { in: 50 } },
  { t: "Aniversário no vestiário", d: "Receba R$ 200 mil de cada jogador.", f: { each: 20 } },
  { t: "Seguro dos jogadores", d: "Receba R$ 1,5 mi.", f: { in: 150 } },
  { t: "Lesão grave no elenco", d: "Pague R$ 1,5 mi de tratamento.", f: { out: 150 } },
  { t: "Escolinha de futebol", d: "Pague R$ 500 mil de mensalidade.", f: { out: 50 } },
  { t: "Consultoria de scout", d: "Receba R$ 500 mil.", f: { in: 50 } },
  { t: "Vistoria dos bombeiros", d: "Pague R$ 400 mil por nível de estádio acima do Campinho e R$ 1,2 mi por estádio nível 4.", f: { rep: [40, 120] } },
  { t: "Prêmio da Copa do Brasil", d: "Receba R$ 2 mi.", f: { in: 200 } },
  CUP_CARD, DEMO_CARD, LUZ_CARD
];

if (false) module.exports = { GROUPS, BOARD, BOARD_STD, BOARD_BIG, SIDE, JAIL, LITS, UTILS, useBoard, boardOf, sqOfStd, LEVELS, LIT_RENT, reais, RENT_MULT, UP_MULT, TAKEOVER, LAP_BONUS, FLY_FEE, LUZ_N, VAR_CARDS, MKT_CARDS };

/* ===== Brasileirão Imobiliário: regras do jogo =====
   Roda no servidor da sala (Cloudflare) e nos testes. O estado S fica só no servidor;
   cada jogador recebe view(S, pid). Precisa de dados.js carregado antes. */

const COLORS = ["#f7c948", "#3fa9f5", "#ff4d61", "#19c37d", "#a98bff", "#ff8a3d", "#2fe0c0", "#ff9ecb", "#ffffff", "#8d99ae", "#1e6bd6", "#9be15d", "#e056fd", "#ffd6a5", "#b5651d", "#00bbf9"];
const MAX_PLAYERS = 16;
const DEF = { tab: 0, cash: 2500, inst: 1, mins: 60, crit: "dinheiro", tTurn: 60, bicho: 1, leilao: 1, troca: 0, ev: 1, duo: 0, cupmax: 16 };
const END_MS = 4000; // depois da jogada, a vez passa sozinha
const JAIL_FEE = 50;
const STEP_MS = 230, FLY_MS = 2600, CARD_MS = 15000, CARD_MIN = 900, DEBT_MS = 90000, PEN_SHOW = 2300, OFF_MS = 3500;

function tlSnap(S, box, f) { box.tl = box.tl || []; const v = {}; S.players.forEach(p => { v[p.pid] = Math.round(f(p)); }); box.tl.push(v); if (box.tl.length > 90) box.tl = box.tl.filter((_, i) => i % 2 === 0 || i === box.tl.length - 1); } // linha do tempo para o gráfico do fim
function rnd(n) { return Math.floor(Math.random() * n); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function cleanTxt(s, n) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n); }
function money(n) { return reais(n); }
function buyable(i) { const k = BOARD[i].k; return k === "club" || k === "lit" || k === "util"; }
function priceOf(i) { return BOARD[i].price; }
function groupIdx(g) { return BOARD.map((b, i) => b.k === "club" && b.g === g ? i : -1).filter(i => i >= 0); }

function newGame(code, pid, name) {
  const S = { code, owner: pid, hostPid: pid, phase: "lobby", settings: Object.assign({}, DEF), players: [], own: {}, turn: null, order: [], pot: 0, decks: { var: [], mkt: [] }, trades: [], chat: [], log: [], on: {}, rev: 0, seqs: {}, uid: code + ":" + Date.now(), tid: 0, fx: null };
  addPlayer(S, pid, name);
  return S;
}
function addPlayer(S, pid, name) {
  if (S.players.some(p => p.pid === pid) || S.players.length >= MAX_PLAYERS) return false;
  const used = new Set(S.players.map(p => p.color));
  const color = COLORS.find(c => !used.has(c)) || COLORS[S.players.length % COLORS.length];
  S.players.push({ pid, name: cleanTxt(name, 16) || "Jogador", color, av: "", money: 0, pos: 0, jail: false, jt: 0, free: 0, out: false, debtTo: null });
  if (S.settings.duo) fixDuos(S);
  return true;
}
function P(S, pid) { return S.players.find(p => p.pid === pid); }
function isOn(S, pid) { return !S.on || S.on[pid] !== 0; }
function alive(S) { return S.players.filter(p => !p.out); }
function addLog(S, txt, k, t) { S.log.push({ txt, k: k || "", t: t || 0 }); if (S.log.length > 80) S.log.splice(0, S.log.length - 80); }
/* ---------- duplas ----------
   Cada um tem o seu dinheiro e os seus clubes, mas estados, Litoral e linhas contam somando os dois.
   Parceiro não paga ingresso para parceiro e pode construir no clube dele. */
function same(S, a, b) { if (a === b) return !!a; if (!S.settings.duo || !a || !b) return false; const x = P(S, a), y = P(S, b); return !!x && !!y && x.team != null && x.team === y.team; }
function mate(S, pid) { return S.settings.duo ? S.players.find(p => p.pid !== pid && same(S, p.pid, pid)) || null : null; }
function teamPids(S, pid) { return S.players.filter(p => same(S, p.pid, pid)).map(p => p.pid); }
function fixDuos(S) { // completa as duplas na ordem de chegada, sem desfazer as que já existem
  const n = Math.ceil(S.players.length / 2), cnt = Array(n).fill(0);
  S.players.forEach(p => { if (p.team != null && p.team < n && cnt[p.team] < 2) cnt[p.team]++; else p.team = null; });
  S.players.forEach(p => { if (p.team == null) { let k = cnt.findIndex(c => c === 1); if (k < 0) k = cnt.findIndex(c => c < 2); p.team = k; cnt[k]++; } });
}
function duosOk(S) { return S.players.length >= 4 && S.players.length % 2 === 0; }
function nm(S, pid) { const p = P(S, pid); return p ? p.name : "?"; }
function fx(S, o, t) { S.fxN = (S.fxN || 0) + 1; S.fxl = (S.fxl || []).concat([Object.assign({ id: S.fxN, t }, o)]).slice(-10); } // eventos para as animações dos clientes

/* ---------- posse e valores ---------- */
function ownerOf(S, i) { const o = S.own[i]; return o ? o.pid : null; }
function ownsGroup(S, pid, g) { const l = groupIdx(g); return l.length > 0 && l.every(i => same(S, ownerOf(S, i), pid)); }
function groupClean(S, g) { return groupIdx(g).every(i => !S.own[i] || !S.own[i].lvl); }
function countKind(S, pid, list) { return list.filter(i => same(S, ownerOf(S, i), pid)).length; }
function propsOf(S, pid) { return Object.keys(S.own).map(Number).filter(i => S.own[i].pid === pid).sort((a, b) => a - b); }
function r5(x) { return Math.round(x / 5) * 5; }
function patrimonio(S, p) { return p.money + propsOf(S, p.pid).reduce((s, i) => s + (S.own[i].inv || priceOf(i)), 0); }
function clubRent(b, lvl, full) { return r5(b.price * RENT_MULT[lvl] * (b.big ? 1.25 : 1) * (full ? 2 : 1)); }
/* ---------- eventos de rodada: mudam o ingresso até a próxima rodada ---------- */
const EVENTS = [
  { k: "classico", n: "Rodada de clássico", d: g => `Ingresso em dobro em ${GROUPS[g].name} nesta rodada.`, grp: 1 },
  { k: "copa", n: "Copa do Brasil", d: g => `Time de ${GROUPS[g].name} poupando titular: ingresso pela metade lá nesta rodada.`, grp: 1 },
  { k: "fifa", n: "Data FIFA", d: () => "Sem os craques: todos os ingressos pela metade nesta rodada." },
  { k: "festa", n: "Festa da torcida", d: () => "Estádios do clube (nível 4) cobram 50% a mais nesta rodada." },
  { k: "verao", n: "Alta temporada", d: () => "Praia lotada: ingresso do Litoral em dobro nesta rodada." },
  { k: "chuva", n: "Temporal", d: () => "Chuva forte esvaziou os campinhos: clubes de nível 1 e 2 cobram metade." }
];
function evMult(S, i) {
  const e = S.ev; if (!e) return 1; const b = BOARD[i], o = S.own[i];
  if (e.k === "classico") return b.k === "club" && b.g === e.g ? 2 : 1;
  if (e.k === "copa") return b.k === "club" && b.g === e.g ? 0.5 : 1;
  if (e.k === "fifa") return 0.5;
  if (e.k === "festa") return b.k === "club" && o && (o.lvl || 1) === 4 ? 1.5 : 1;
  if (e.k === "verao") return b.k === "lit" ? 2 : 1;
  if (e.k === "chuva") return b.k === "club" && o && (o.lvl || 1) <= 2 ? 0.5 : 1;
  return 1;
}
function roundOf(S) { return Math.max(1, Math.ceil(((S.turn && S.turn.n) || 1) / Math.max(1, S.players.filter(p => !p.out).length))); }
function rollEvent(S, t) {
  if (!S.settings.ev) { S.ev = null; return; }
  const r = roundOf(S); if (S.evR === r) return; S.evR = r;
  if (r < 2 || Math.random() > 0.5) { S.ev = null; return; } // metade das rodadas tem evento, nunca na primeira
  const E = EVENTS[Math.floor(Math.random() * EVENTS.length)], g = E.grp ? Math.floor(Math.random() * GROUPS.length) : null;
  S.ev = { k: E.k, n: E.n, d: E.d(g), g, r };
  fx(S, { k: "ev", n: E.n, d: S.ev.d }, t); addLog(S, `📣 ${E.n}: ${S.ev.d}`, "ev", t);
}
function cupMult(S, i) { return S.cup && S.cup.i === i && S.own[i] ? S.cup.n : 1; } // sede da Copa: dobra a cada Copa
function rentOf(S, i, diceSum, opt) { const v = rentBase(S, i, diceSum, opt); return v ? r5(v * evMult(S, i) * cupMult(S, i)) || 5 : 0; }
function rentBase(S, i, diceSum, opt) {
  const b = BOARD[i], o = S.own[i]; opt = opt || {};
  if (!o || o.luz) return 0;
  if (b.k === "club") return clubRent(b, o.lvl || 1, ownsGroup(S, o.pid, b.g));
  if (b.k === "lit") return LIT_RENT[countKind(S, o.pid, LITS) - 1] * (opt.x2 ? 2 : 1);
  if (b.k === "util") return diceSum * (opt.u10 || countKind(S, o.pid, UTILS) === 2 ? 10 : 4);
  return 0;
}
function maxLvl(i) { return BOARD[i].k === "club" ? 4 : 1; }
function upCost(i, lvl) { return r5(priceOf(i) * UP_MULT[lvl]); }           // custo para chegar no nível lvl
function costTo(i, from, to) { let c = 0; for (let l = from + 1; l <= to; l++) c += upCost(i, l); return c; }   // sobe vários níveis de uma vez
function lapCap(p) { return Math.min(4, 2 + (p.laps || 0)); }                // 1ª volta: até o 2 · 2ª volta: até o 3 · da 3ª em diante: até o 4
function buyCap(i, p) { return Math.min(3, maxLvl(i), lapCap(p)); }          // o nível 4 só sai caindo de novo no próprio clube
function takeCost(S, i) { return r5((S.own[i].inv || priceOf(i)) * TAKEOVER); }
function canTake(S, i) { const o = S.own[i]; return !!o && BOARD[i].k !== "lit" && (o.lvl || 1) < 4; } // Litoral não se recompra
function sellVal(S, i) { return Math.floor((S.own[i].inv || priceOf(i)) / 2); }
function giveProp(S, i, pid, t) { // muda o dono e avisa se completou um estado
  const b = BOARD[i]; S.own[i].pid = pid;
  if (b.k === "club" && ownsGroup(S, pid, b.g)) { fx(S, { k: "state", pid, g: b.g }, t); addLog(S, `${nm(S, pid)} completou ${GROUPS[b.g].name}! Ingresso em dobro em todos os clubes do estado`, "state", t); }
}

/* ---------- dinheiro ---------- */
function pay(S, from, toPid, amt, t) { // from: jogador; toPid: pid, "bank" ou "pot"
  if (amt <= 0) return;
  from.money -= amt;
  if (toPid === "pot") S.pot += amt;
  else if (toPid && toPid !== "bank") { const to = P(S, toPid); if (to) to.money += amt; }
  if (from.money < 0) from.debtTo = toPid === "pot" ? "bank" : toPid;
}
function gain(S, p, amt, t) { p.money += amt; if (p.money >= 0) p.debtTo = null; }
function taxTo(S) { return S.settings.bicho ? "pot" : "bank"; }

/* ---------- vitória ---------- */
function sideSquares(s) { const r = []; for (let i = s * SIDE + 1; i < s * SIDE + SIDE; i++) if (buyable(i)) r.push(i); return r; }
function instantWin(S, pid) {
  if (countKind(S, pid, LITS) === 4) return "Fechou os 4 clubes do Litoral";
  for (let s = 0; s < 4; s++) if (sideSquares(s).every(i => same(S, ownerOf(S, i), pid))) return "Fechou uma linha inteira do tabuleiro";
  const full = GROUPS.filter(g => ownsGroup(S, pid, g.id)).length;
  if (full >= 3) return "Fechou 3 estados";
  return null;
}
function ranking(S) {
  const key = p => S.settings.crit === "patrimonio" ? patrimonio(S, p) : p.money;
  if (S.settings.duo) { // a dupla vale pela soma; só cai quando os dois faliram
    const L = S.players.map(p => { const m = mate(S, p.pid), T = m ? [p, m] : [p]; return { p, sum: T.reduce((s, x) => s + (x.out ? 0 : key(x)), 0), out: T.every(x => x.out), outT: Math.max(...T.map(x => x.outT || 0)) }; });
    return L.sort((a, b) => (a.out - b.out) || (b.out ? b.outT - a.outT : b.sum - a.sum) || a.p.team - b.p.team || (a.p.out - b.p.out) || key(b.p) - key(a.p)).map(x => ({ pid: x.p.pid, money: x.p.money, pat: patrimonio(S, x.p), out: x.p.out, team: x.p.team, sum: x.sum }));
  }
  return S.players.slice().sort((a, b) => (a.out - b.out) || (b.out ? (b.outT || 0) - (a.outT || 0) : key(b) - key(a))).map(p => ({ pid: p.pid, money: p.money, pat: patrimonio(S, p), out: p.out }));
}
function finish(S, pid, reason, t) {
  tlSnap(S, S, p => p.out ? 0 : patrimonio(S, p));
  S.phase = "final"; S.win = { pid, reason, rank: ranking(S), t };
  const wt = pid ? [pid].concat(teamPids(S, pid).filter(x => x !== pid)) : []; // a dupla toda vence, mesmo com um falido
  if (pid) { S.win.pids = wt; S.win.rank = wt.map(x => S.win.rank.find(r => r.pid === x)).concat(S.win.rank.filter(r => !wt.includes(r.pid))); }
  S.turn = null; S.trades = []; addLog(S, (pid ? wt.map(x => nm(S, x)).join(" e ") + (wt.length > 1 ? " venceram! " : " venceu! ") : "") + reason, "win", t);
}
function checkWin(S, t) {
  if (S.phase !== "game") return false;
  const live = alive(S);
  if (live.length && live.every(p => same(S, p.pid, live[0].pid))) { finish(S, live[0].pid, S.settings.duo ? "Última dupla que sobrou: todas as outras faliram" : "Último que sobrou: todos os outros faliram", t); return true; }
  if (!S.settings.inst) return false;
  for (const p of live) { const r = instantWin(S, p.pid); if (r) { finish(S, p.pid, r, t); return true; } }
  return false;
}
function timeUp(S, t) {
  const r = ranking(S).filter(x => !x.out);
  finish(S, r[0].pid, "Acabou o tempo: " + (S.settings.crit === "patrimonio" ? "maior patrimônio" : "mais dinheiro em caixa") + (S.settings.duo ? " somando a dupla" : ""), t);
}

/* ---------- turnos ---------- */
function dlFor(S, t, sec) { const s = sec != null ? sec : S.settings.tTurn; return s ? t + s * 1000 : 0; }
function cur(S) { return S.turn && P(S, S.turn.pid); }
function startTurn(S, pid, t) {
  S.turn = { pid, step: "roll", dice: S.turn ? S.turn.dice : null, dbl: 0, rolled: false, dl: dlFor(S, t), n: (S.turn ? S.turn.n : 0) + 1 };
  propsOf(S, pid).forEach(i => { const o = S.own[i]; if (o.luz) { o.luz--; if (!o.luz) { delete o.luz; addLog(S, `A luz voltou no ${BOARD[i].n}`, "ev", t); } } });
  rollEvent(S, t);
}
function nextTurn(S, t) {
  if (S.settings.mins && t >= S.endAt) { timeUp(S, t); return; }
  const ids = S.order.filter(pid => !P(S, pid).out); if (!ids.length) return;
  const i = S.order.indexOf(S.turn ? S.turn.pid : null);
  let nx = null; for (let k = 1; k <= S.order.length; k++) { const c = S.order[(i + k) % S.order.length]; if (!P(S, c).out) { nx = c; break; } }
  if (S.order.indexOf(nx) <= i) tlSnap(S, S, p => p.out ? 0 : patrimonio(S, p)); // volta completa na mesa
  startTurn(S, nx, t);
}
function endDl(S, t) { // fim da jogada: passa sozinha; quem está devendo ganha tempo para vender com calma
  const p = cur(S), d = dlFor(S, t); if (p && p.money >= 0) return t + END_MS;
  return d ? Math.max(d, t + DEBT_MS) : d;
}
function setStep(S, step, t, dl) { S.turn.step = step; S.turn.dl = dl === undefined ? (step === "end" ? endDl(S, t) : dlFor(S, t)) : dl; }
function moveBy(S, p, n, t, opt) {
  opt = opt || {};
  const N = BOARD.length, from = p.pos, to = ((from + n) % N + N) % N;
  if (n > 0 && to < from || (n === N)) { p.money += LAP_BONUS; p.laps = (p.laps || 0) + 1; p.debtTo = p.money >= 0 ? null : p.debtTo; fx(S, { k: "lap", pid: p.pid, n: p.laps }, t); addLog(S, `${nm(S, p.pid)} completou a ${p.laps}ª volta: +${money(LAP_BONUS)} de bônus`, "go", t); }
  p.pos = to;
  S.turn.mv = { from, n, t }; if (opt.fly) S.turn.mv.fly = 1; S.turn.x2 = !!opt.x2; S.turn.u10 = !!opt.u10;
  setStep(S, "moving", t, t + (opt.fly ? FLY_MS : 350 + Math.abs(n) * STEP_MS));
}
function sendJail(S, p, t, why) {
  const from = p.pos; p.pos = JAIL; p.jail = true; p.jt = 0; p.fly = 0; S.turn.dbl = 0;
  S.turn.mv = { from, n: 0, t, jump: 1 };
  addLog(S, nm(S, p.pid) + " foi suspenso pelo STJD" + (why ? " (" + why + ")" : ""), "jail", t);
  setStep(S, "end", t);
}
function draw(S, kind) {
  const deck = S.decks[kind], src = kind === "var" ? VAR_CARDS : MKT_CARDS;
  if (!deck.length) S.decks[kind] = shuffle(src.map((c, i) => i));
  return S.decks[kind].shift();
}
function land(S, t) {
  const p = cur(S), i = p.pos, b = BOARD[i];
  if (buyable(i)) {
    const o = S.own[i];
    if (!o) { setStep(S, "buy", t); return; }
    if (!same(S, o.pid, p.pid)) {
      const r = rentOf(S, i, S.turn.dice && !S.turn.flew ? S.turn.dice[0] + S.turn.dice[1] : 7, S.turn);
      if (o.luz) addLog(S, `${b.n} está sem luz: ${p.name} não paga ingresso`, "ev", t); else {
      pay(S, p, o.pid, r, t); fx(S, { k: "rent", pid: p.pid, to: o.pid, amt: r, i }, t);
      addLog(S, `${p.name} pagou ${money(r)} de ${b.k === "util" ? "patrocínio" : "ingresso"} para ${nm(S, o.pid)} (${b.n})`, "rent", t); }
      if (canTake(S, i) && p.money >= takeCost(S, i)) { setStep(S, "takeover", t); return; }
      return afterLand(S, t);
    }
    if (o.lvl < Math.min(maxLvl(i), lapCap(p)) && p.money >= upCost(i, o.lvl + 1)) { setStep(S, "upgrade", t); return; }
    return afterLand(S, t);
  }
  if (b.k === "tax") { pay(S, p, taxTo(S), b.amt, t); addLog(S, `${p.name} pagou ${money(b.amt)} de ${b.n}`, "tax", t); return afterLand(S, t); }
  if (b.k === "var" || b.k === "mkt") { S.turn.card = { kind: b.k, id: draw(S, b.k), t }; setStep(S, "card", t, t + CARD_MS); return; }
  if (b.k === "gojail") { sendJail(S, p, t, "expulso"); return; }
  if (b.k === "copa") return cupStart(S, p, t);
  if (b.k === "park" && S.settings.bicho && S.pot > 0) { const v = S.pot; S.pot = 0; gain(S, p, v, t); addLog(S, `${p.name} ganhou o bicho acumulado: ${money(v)}`, "gain", t); }
  if (b.k === "park") { p.fly = 1; addLog(S, `${p.name} chegou ao aeroporto: na próxima jogada pode viajar por ${money(FLY_FEE)}`, "go", t); }
  return afterLand(S, t);
}
function afterLand(S, t) {
  const p = cur(S); if (!p || S.phase !== "game") return;
  if (checkWin(S, t)) return;
  if (!p.jail && S.turn.dbl > 0 && S.turn.dbl < 3 && S.turn.lastDbl) { setStep(S, "roll", t); S.turn.again = 1; return; }
  setStep(S, "end", t);
}
function canFly(S, p, i) { return !!p.fly && !p.jail && p.money >= FLY_FEE && Number.isInteger(i) && i >= 0 && i < BOARD.length && i !== p.pos && !["gojail", "park"].includes(BOARD[i].k); }
function fly(S, p, i, t) {
  p.fly = 0; S.turn.rolled = true; S.turn.lastDbl = false; S.turn.dbl = 0; S.turn.again = 0; S.turn.card = null; S.turn.flew = 1; pay(S, p, "bank", FLY_FEE, t);
  addLog(S, `${p.name} pagou ${money(FLY_FEE)} e pegou o avião para ${BOARD[i].n}`, "go", t); fx(S, { k: "fly", pid: p.pid, i }, t);
  moveBy(S, p, (i - p.pos + BOARD.length) % BOARD.length, t, { fly: 1 });
}
function roll(S, p, t) {
  p.fly = 0; S.turn.flew = 0;
  const d = [1 + rnd(6), 1 + rnd(6)], dbl = d[0] === d[1];
  S.turn.dice = d; S.turn.rollT = t; S.turn.rolled = true; S.turn.lastDbl = dbl; S.turn.again = 0; S.turn.card = null;
  if (p.jail) {
    p.jt++;
    if (dbl) { p.jail = false; p.jt = 0; S.turn.lastDbl = false; addLog(S, `${p.name} tirou dupla (${d[0]}+${d[1]}) e saiu do STJD`, "jail", t); moveBy(S, p, d[0] + d[1], t); return; }
    if (p.jt >= 3) { pay(S, p, "bank", JAIL_FEE, t); p.jail = false; p.jt = 0; addLog(S, `${p.name} cumpriu a suspensão e pagou ${money(JAIL_FEE)}`, "jail", t); moveBy(S, p, d[0] + d[1], t); return; }
    addLog(S, `${p.name} não tirou dupla (${d[0]}+${d[1]}) e segue suspenso`, "jail", t); setStep(S, "end", t); return;
  }
  if (dbl) { S.turn.dbl++; if (S.turn.dbl >= 3) { sendJail(S, p, t, "3 duplas seguidas"); return; } }
  addLog(S, `${p.name} tirou ${d[0]} + ${d[1]}${dbl ? " (dupla!)" : ""}`, "dice", t);
  moveBy(S, p, d[0] + d[1], t);
}

/* ---------- cartas ---------- */
function applyCard(S, t) {
  const p = cur(S), c = S.turn.card, card = (c.kind === "var" ? VAR_CARDS : MKT_CARDS)[c.id], f = card.f;
  c.done = 1;
  addLog(S, `${p.name} · ${c.kind === "var" ? "VAR" : "Mercado da Bola"}: ${card.t}`, "card", t);
  if (f.mv != null) { const n = (sqOfStd(f.mv) - p.pos + BOARD.length) % BOARD.length; if (n === 0) return land(S, t); return moveBy(S, p, n, t); }
  if (f.nlit) { const tgt = LITS.find(i => i > p.pos) != null ? LITS.find(i => i > p.pos) : LITS[0]; return moveBy(S, p, (tgt - p.pos + BOARD.length) % BOARD.length, t, { x2: 1 }); }
  if (f.nutil) { const tgt = UTILS.find(i => i > p.pos) != null ? UTILS.find(i => i > p.pos) : UTILS[0]; return moveBy(S, p, (tgt - p.pos + BOARD.length) % BOARD.length, t, { u10: 1 }); }
  if (f.back) return moveBy(S, p, -f.back, t);
  if (f.jail) return sendJail(S, p, t);
  if (f.free) { p.free++; return afterLand(S, t); }
  if (f.in) { gain(S, p, f.in, t); return afterLand(S, t); }
  if (f.out) { pay(S, p, taxTo(S), f.out, t); return afterLand(S, t); }
  if (f.each) {
    alive(S).forEach(o => { if (same(S, o.pid, p.pid)) return; if (f.each > 0) pay(S, o, p.pid, f.each, t); else pay(S, p, o.pid, -f.each, t); });
    return afterLand(S, t);
  }
  if (f.rep) {
    let h = 0, a = 0; propsOf(S, p.pid).forEach(i => { if (BOARD[i].k !== "club") return; const l = S.own[i].lvl || 1; if (l === 4) a++; else h += l - 1; });
    const v = h * f.rep[0] + a * f.rep[1]; if (v) pay(S, p, taxTo(S), v, t);
    addLog(S, `${p.name} pagou ${money(v)} de reforma`, "tax", t);
    return afterLand(S, t);
  }
  if (f.hit) {
    if (!hitOpts(S, p.pid, f.hit).length) { gain(S, p, 100, t); addLog(S, `Nenhum estádio adversário para atingir: ${p.name} ficou com ${money(100)}`, "gain", t); return afterLand(S, t); }
    S.turn.hit = f.hit; setStep(S, "pickhit", t, t + 30000); return;
  }
  if (f.pen) {
    const opp = alive(S).filter(o => !same(S, o.pid, p.pid));
    if (!opp.length) return afterLand(S, t);
    S.turn.pen = { prize: f.pen, a: p.pid, b: null };
    setStep(S, "pickpen", t, t + 25000); return;
  }
  return afterLand(S, t);
}

/* ---------- Copa do Mundo: uma sede por vez ---------- */
function cupOpts(S, pid) { return Object.keys(S.own).map(Number).filter(i => same(S, S.own[i].pid, pid) && BOARD[i].k !== "util"); }
function cupStart(S, p, t) {
  if (!cupOpts(S, p.pid).length) { gain(S, p, 100, t); addLog(S, `${p.name} não tem onde sediar a Copa e ficou com ${money(100)} de cota`, "gain", t); return afterLand(S, t); }
  setStep(S, "pickcup", t, t + 30000);
}
function cupNext(S) { const n = (S.cupN || 1) * 2, mx = S.settings.cupmax; return mx ? Math.min(mx, n) : n; } // dobra a cada Copa, seja de quem for a sede
function setCup(S, i, t) {
  const p = cur(S); S.cupN = cupNext(S); S.cup = { i, n: S.cupN };
  fx(S, { k: "cup", pid: p.pid, i, n: S.cup.n }, t); addLog(S, `A Copa do Mundo é no ${BOARD[i].n}! Ingresso ×${S.cup.n}`, "ev", t); afterLand(S, t);
}
/* ---------- ataques: demolir um nível ou cortar a luz ---------- */
function hitOpts(S, pid, kind) { return Object.keys(S.own).map(Number).filter(i => BOARD[i].k === "club" && !same(S, S.own[i].pid, pid) && (kind === "demo" ? S.own[i].lvl > 1 : !S.own[i].luz)); }
function hit(S, i, t) {
  const p = cur(S), o = S.own[i], kind = S.turn.hit, dono = nm(S, o.pid); S.turn.hit = null;
  if (kind === "demo") { o.inv = Math.max(priceOf(i), (o.inv || priceOf(i)) - upCost(i, o.lvl)); o.lvl--; addLog(S, `${p.name} interditou o ${BOARD[i].n}, de ${dono}: caiu para o nível ${o.lvl}`, "take", t); }
  else { o.luz = LUZ_N; addLog(S, `${p.name} cortou a luz do ${BOARD[i].n}, de ${dono}: ${LUZ_N} rodadas sem ingresso`, "take", t); }
  fx(S, { k: kind, pid: p.pid, to: o.pid, i, lvl: o.lvl }, t); afterLand(S, t);
}

/* ---------- disputa de pênaltis ---------- */
function penStart(S, b, t) {
  const pen = S.turn.pen; pen.b = b; pen.kicks = []; pen.ch = {}; pen.showT = 0;
  addLog(S, `Disputa de pênaltis: ${nm(S, pen.a)} × ${nm(S, b)}`, "pen", t);
  penNext(S, t); setStep(S, "pen", t, 0);
}
function penKicker(pen) { const n = pen.kicks.length; return n % 2 === 0 ? pen.a : pen.b; }
function penScore(pen, pid) { return pen.kicks.filter(k => k.k === pid && k.g).length; }
function penNext(S, t) { const pen = S.turn.pen; pen.kicker = penKicker(pen); pen.keeper = pen.kicker === pen.a ? pen.b : pen.a; pen.ch = {}; pen.dl = t + 14000; pen.showT = 0; }
function penOver(pen) {
  const n = pen.kicks.length, A = penScore(pen, pen.a), B = penScore(pen, pen.b);
  const ka = Math.ceil(n / 2), kb = Math.floor(n / 2);
  if (n <= 6) { const ra = 3 - ka, rb = 3 - kb; if (A + ra < B || B + rb < A) return true; if (n === 6) return A !== B; return false; }
  if (n % 2 === 0) return A !== B || n >= 16;
  return false;
}
function penResolve(S, t) {
  const pen = S.turn.pen, k = pen.ch[pen.kicker], s = pen.ch[pen.keeper];
  const kc = k != null ? k : rnd(3), sv = s != null ? s : rnd(3);
  const goal = kc !== sv;
  pen.kicks.push({ k: pen.kicker, kc, sv, g: goal }); pen.showT = t; pen.dl = 0;
}
function penFinish(S, t) {
  const pen = S.turn.pen, A = penScore(pen, pen.a), B = penScore(pen, pen.b);
  pen.done = 1;
  if (A === B) addLog(S, `Pênaltis terminaram empatados (${A} × ${B}). Ninguém paga.`, "pen", t);
  else {
    const w = A > B ? pen.a : pen.b, l = w === pen.a ? pen.b : pen.a;
    pay(S, P(S, l), w, pen.prize, t);
    addLog(S, `${nm(S, w)} venceu nos pênaltis (${Math.max(A, B)} × ${Math.min(A, B)}) e levou ${money(pen.prize)} de ${nm(S, l)}`, "pen", t);
  }
  S.turn.penLast = { a: pen.a, b: pen.b, A, B, t };
  S.turn.pen = null; afterLand(S, t);
}

/* ---------- leilão ---------- */
function startAuction(S, t) {
  const i = cur(S).pos;
  S.turn.auc = { i, bid: 0, by: null, dl: t + 15000, t };
  addLog(S, `Leilão do ${BOARD[i].n}!`, "auc", t);
  setStep(S, "auction", t, 0);
}
function closeAuction(S, t) {
  const a = S.turn.auc; S.turn.auc = null; S.turn.aucLast = { i: a.i, by: a.by, bid: a.bid, t };
  if (a.by) { const p = P(S, a.by); pay(S, p, "bank", a.bid, t); S.own[a.i] = { pid: null, lvl: 1, inv: priceOf(a.i) }; fx(S, { k: "buy", i: a.i, pid: a.by, auc: 1 }, t); giveProp(S, a.i, a.by, t); addLog(S, `${p.name} arrematou o ${BOARD[a.i].n} por ${money(a.bid)}`, "buy", t); }
  else addLog(S, `Ninguém deu lance no ${BOARD[a.i].n}`, "auc", t);
  afterLand(S, t);
}

/* ---------- falência ---------- */
function bankrupt(S, p, t) {
  const to = p.debtTo && p.debtTo !== "bank" ? P(S, p.debtTo) : null;
  propsOf(S, p.pid).forEach(i => {
    const o = S.own[i];
    if (to && !to.out) giveProp(S, i, to.pid, t);
    else { delete S.own[i]; if (S.cup && S.cup.i === i) S.cup = null; }
  });
  p.out = true; p.outT = t; p.money = 0; p.free = 0; p.jail = false;
  S.trades = S.trades.filter(x => x.from !== p.pid && x.to !== p.pid);
  addLog(S, `${p.name} faliu${to ? " e entregou tudo para " + to.name : ""}`, "out", t);
  if (checkWin(S, t)) return;
  if (S.turn && S.turn.pid === p.pid) nextTurn(S, t);
  else if (S.turn && S.turn.pen && (S.turn.pen.a === p.pid || S.turn.pen.b === p.pid)) { S.turn.pen = null; afterLand(S, t); }
}
function sellBank(S, p, i, t) { const v = sellVal(S, i); delete S.own[i]; if (S.cup && S.cup.i === i) S.cup = null; p.money += v; if (p.money >= 0) p.debtTo = null; addLog(S, `${p.name} vendeu o ${BOARD[i].n} para o banco por ${money(v)}`, "sell", t); }
function liquidate(S, p, t) { // tempo esgotado com dívida: vende as propriedades mais baratas sozinho
  let guard = 0;
  while (p.money < 0 && guard++ < 60) {
    const L = propsOf(S, p.pid).sort((a, b) => sellVal(S, a) - sellVal(S, b)); if (!L.length) break;
    sellBank(S, p, L.find(i => sellVal(S, i) >= -p.money) != null ? L.find(i => sellVal(S, i) >= -p.money) : L[L.length - 1], t);
  }
  if (p.money < 0) bankrupt(S, p, t);
}

/* ---------- negociações ---------- */
function tradeWins(S, x) { // a troca daria a vitória na hora para alguém?
  const bk = {}; [...x.give, ...x.get].forEach(i => { bk[i] = S.own[i].pid; }); x.give.forEach(i => { S.own[i].pid = x.to; }); x.get.forEach(i => { S.own[i].pid = x.from; });
  const w = instantWin(S, x.from) || instantWin(S, x.to); Object.keys(bk).forEach(i => { S.own[i].pid = bk[i]; }); return !!w;
}
function tradeOk(S, x) {
  if (!S.settings.troca) return false;
  const A = P(S, x.from), B = P(S, x.to); if (!A || !B || A.out || B.out) return false;
  if (x.give.some(i => ownerOf(S, i) !== A.pid) || x.get.some(i => ownerOf(S, i) !== B.pid)) return false;
  if (x.gm > Math.max(0, A.money) || x.tm > Math.max(0, B.money)) return false;
  if (x.give.length + x.get.length + x.gm + x.tm <= 0) return false;
  return !tradeWins(S, x);
}

/* ---------- ações ---------- */
function applyAction(S, a, pid, t) { useBoard(S);
  // revanche: mesma sala, mesmos jogadores e configurações, começa direto
  if (a && a.t === "rematch") { if (!applyAction(S, { t: "again" }, pid, t)) return false; applyAction(S, { t: "start" }, pid, t); return true; }
  if (!a || typeof a !== "object") return false;
  const p = P(S, pid);
  if (a.t === "join") { if (S.phase !== "lobby") return false; return addPlayer(S, pid, a.name); }
  if (a.t === "chat") { const txt = cleanTxt(a.txt, 200); if (!txt) return false; const n = p ? p.name : "Visitante"; S.chat.push({ n, c: p ? p.color : "#8d9bb4", txt, t }); if (S.chat.length > 60) S.chat.splice(0, S.chat.length - 60); return true; }
  if (a.t === "avatar") { if (!p) return false; p.av = cleanTxt(a.av, 7); return true; }
  if (!p) return false;
  const host = pid === S.hostPid;

  if (S.phase === "lobby") {
    if (a.t === "leave") { S.players = S.players.filter(x => x.pid !== pid); if (S.settings.duo) fixDuos(S); return true; }
    if (a.t === "rename") { const n = cleanTxt(a.name, 16); if (!n) return false; p.name = n; return true; }
    if (a.t === "kick") { if (!host || a.pid === pid) return false; S.players = S.players.filter(x => x.pid !== a.pid); if (S.settings.duo) fixDuos(S); return true; }
    if (a.t === "duoshuf") { if (!host || !S.settings.duo) return false; shuffle(S.players.slice()).forEach((x, i) => { x.team = i >> 1; }); return true; }
    if (a.t === "duoswap") { // entra na dupla de alguém, trocando de lugar com o parceiro atual dele; o anfitrião pode mover qualquer um
      if (!S.settings.duo) return false; const w = host && a.who ? P(S, a.who) : p, to = P(S, a.pid); if (!w || !to || w === to || w.team === to.team) return false;
      const m = S.players.find(x => x !== to && x.team === to.team), old = w.team; w.team = to.team; if (m) m.team = old; return true;
    }
    if (a.t === "color") { if (!COLORS.includes(a.c) || S.players.some(x => x.color === a.c)) return false; p.color = a.c; return true; }
    if (a.t === "set") {
      if (!host) return false; const st = S.settings, v = a.v;
      const opts = { tab: [0, 40, 52], cash: [2000, 2500, 3500], inst: [0, 1], mins: [0, 30, 45, 60, 90, 120], crit: ["dinheiro", "patrimonio"], tTurn: [0, 30, 60, 90], bicho: [0, 1], leilao: [0, 1], troca: [0, 1], ev: [0, 1], duo: [0, 1], cupmax: [0, 8, 16] };
      if (!opts[a.k]) return false; const val = typeof opts[a.k][0] === "number" ? +v : String(v);
      if (!opts[a.k].includes(val)) return false;
      if (a.k === "inst" && !val && !st.mins) st.mins = 60; // precisa de algum jeito de acabar
      if (a.k === "mins" && !val && !st.inst) return false;
      st[a.k] = val; if (a.k === "duo" && val) fixDuos(S); return true;
    }
    if (a.t === "start") {
      if (!host || S.players.length < 2) return false;
      if (S.settings.duo) { fixDuos(S); if (!duosOk(S)) return false; }
      S.big = S.settings.tab === 52 || (S.settings.tab !== 40 && S.players.length >= 9) ? 1 : 0; useBoard(S);
      S.players.forEach(x => { x.money = S.settings.cash; x.pos = 0; x.laps = 0; x.jail = false; x.jt = 0; x.free = 0; x.fly = 0; x.out = false; x.debtTo = null; delete x.outT; });
      S.order = shuffle(S.players.map(x => x.pid));
      if (S.settings.duo) { const tm = {}; S.order.forEach(x => { const k = P(S, x).team; (tm[k] = tm[k] || []).push(x); }); const L = Object.values(tm); S.order = L.map(x => x[0]).concat(L.map(x => x[1])); } // parceiros nunca jogam em seguida
      S.tl = []; S.cup = null; S.cupN = 1; S.own = {}; S.pot = 0; S.trades = []; S.log = []; S.win = null; S.fxl = [];
      S.decks = { var: shuffle(VAR_CARDS.map((c, i) => i)), mkt: shuffle(MKT_CARDS.map((c, i) => i)) };
      S.phase = "game"; S.startT = t; S.endAt = S.settings.mins ? t + S.settings.mins * 60000 : 0; S.turn = null; S.ev = null; S.evR = 0;
      addLog(S, "Bola rolando! Ordem: " + S.order.map(x => nm(S, x)).join(", "), "start", t);
      startTurn(S, S.order[0], t); S.turn.n = 1; return true;
    }
    return false;
  }

  if (S.phase === "final") {
    if (a.t === "again" && host) { S.phase = "lobby"; S.turn = null; S.win = null; S.own = {}; S.log = []; S.trades = []; S.fxl = []; return true; }
    return false;
  }

  /* ---- partida ---- */
  if (p.out) return false;
  const T = S.turn, mine = T && T.pid === pid;
  // vender para o banco (para pagar dívidas) vale a qualquer hora
  if (a.t === "sellbank") {
    const L = [...new Set((Array.isArray(a.l) ? a.l : [a.i]).map(Number))].slice(0, 40); // uma ou várias de uma vez
    if (!L.length || !L.every(i => S.own[i] && S.own[i].pid === pid)) return false;
    const owed = p.money < 0; L.forEach(i => sellBank(S, p, i, t));
    S.trades = S.trades.filter(x => tradeOk(S, x));
    if (owed && p.money >= 0) { fx(S, { k: "paid", pid }, t); if (mine && T.step === "end") T.dl = t + END_MS; }
    return true;
  }
  if (a.t === "offer") {
    const to = P(S, a.to); if (!to || to.out || to.pid === pid) return false;
    const ints = l => Array.isArray(l) ? [...new Set(l.map(Number).filter(i => i >= 0 && i < BOARD.length))].slice(0, 28) : [];
    const x = { id: ++S.tid, from: pid, to: to.pid, give: ints(a.give), get: ints(a.get), gm: Math.max(0, Math.floor(+a.gm || 0)), tm: Math.max(0, Math.floor(+a.tm || 0)), t };
    if (!tradeOk(S, x)) return false;
    S.trades = S.trades.filter(y => y.from !== pid); S.trades.push(x);
    addLog(S, `${p.name} fez uma proposta para ${to.name}`, "trade", t); return true;
  }
  if (a.t === "tcan" || a.t === "trej" || a.t === "tacc") {
    const x = S.trades.find(y => y.id === +a.id); if (!x) return false;
    if (a.t === "tcan" && x.from !== pid) return false;
    if ((a.t === "trej" || a.t === "tacc") && x.to !== pid) return false;
    S.trades = S.trades.filter(y => y !== x);
    if (a.t === "trej") { addLog(S, `${p.name} recusou a proposta de ${nm(S, x.from)}`, "trade", t); return true; }
    if (a.t === "tcan") return true;
    if (!tradeOk(S, x)) { addLog(S, "A proposta não vale mais (alguma coisa mudou)", "trade", t); return true; }
    const A = P(S, x.from), B = P(S, x.to);
    x.give.forEach(i => giveProp(S, i, B.pid, t)); x.get.forEach(i => giveProp(S, i, A.pid, t));
    A.money += x.tm - x.gm; B.money += x.gm - x.tm;
    [A, B].forEach(z => { if (z.money >= 0) z.debtTo = null; });
    S.trades = S.trades.filter(y => tradeOk(S, y));
    addLog(S, `Negócio fechado entre ${A.name} e ${B.name}!`, "trade", t);
    checkWin(S, t);
    return true;
  }
  if (a.t === "pix") { // manda dinheiro para o parceiro
    const m = mate(S, pid), v = Math.floor(+a.v || 0); if (!m || m.out || v < 1 || v > p.money) return false;
    p.money -= v; gain(S, m, v, t); fx(S, { k: "pix", pid, to: m.pid, amt: v }, t); addLog(S, `${p.name} mandou ${money(v)} para ${m.name}`, "gain", t); return true;
  }
  if (a.t === "bankrupt") { if (p.money >= 0) return false; bankrupt(S, p, t); return true; }
  if (a.t === "bid") {
    if (!T || T.step !== "auction") return false; const A = T.auc;
    const v = Math.floor(+a.v || 0); if (v <= A.bid || v > p.money || v < 1) return false;
    A.bid = v; A.by = pid; A.dl = Math.max(A.dl, t + 6000); return true;
  }
  if (a.t === "pen") {
    if (!T || T.step !== "pen" || !T.pen || T.pen.showT) return false; const pen = T.pen;
    if (pid !== pen.kicker && pid !== pen.keeper) return false; const v = +a.v; if (![0, 1, 2].includes(v) || pen.ch[pid] != null) return false;
    pen.ch[pid] = v; if (pen.ch[pen.kicker] != null && pen.ch[pen.keeper] != null) penResolve(S, t); return true;
  }
  if (!mine) return false;
  if (a.t === "roll") { if (T.step !== "roll" || p.money < 0) return false; roll(S, p, t); return true; }
  if (a.t === "fly") { if (T.step !== "roll" || p.money < 0 || !canFly(S, p, a.i)) return false; fly(S, p, a.i, t); return true; }
  if (a.t === "cup") { if (T.step !== "pickcup" || !cupOpts(S, pid).includes(a.i)) return false; setCup(S, a.i, t); return true; }
  if (a.t === "hit") { if (T.step !== "pickhit" || !hitOpts(S, pid, T.hit).includes(a.i)) return false; hit(S, a.i, t); return true; }
  if (a.t === "jailpay") { if (T.step !== "roll" || !p.jail || p.money < JAIL_FEE) return false; pay(S, p, "bank", JAIL_FEE, t); p.jail = false; p.jt = 0; addLog(S, `${p.name} pagou a multa e saiu do STJD`, "jail", t); return true; }
  if (a.t === "jailcard") { if (T.step !== "roll" || !p.jail || !p.free) return false; p.free--; p.jail = false; p.jt = 0; addLog(S, `${p.name} usou o efeito suspensivo e saiu do STJD`, "jail", t); return true; }
  if (a.t === "buy") {
    if (T.step !== "buy") return false; const i = p.pos, l = a.lvl == null ? 1 : +a.lvl; if (!Number.isInteger(l) || l < 1 || l > buyCap(i, p)) return false;
    const c = priceOf(i) + costTo(i, 1, l); if (p.money < c) return false;
    pay(S, p, "bank", c, t); S.own[i] = { pid: null, lvl: l, inv: c };
    fx(S, { k: "buy", i, pid, lvl: l }, t); giveProp(S, i, pid, t); addLog(S, `${p.name} comprou o ${BOARD[i].n}${l > 1 ? " já com " + LEVELS[l] : ""} por ${money(c)}`, "buy", t);
    afterLand(S, t); return true;
  }
  if (a.t === "takeover") {
    if (T.step !== "takeover") return false; const i = p.pos, o = S.own[i]; if (!o || !canTake(S, i) || same(S, o.pid, pid)) return false;
    const c = takeCost(S, i); if (p.money < c) return false; const old = o.pid;
    pay(S, p, old, c, t); fx(S, { k: "take", i, pid, from: old, amt: c }, t); giveProp(S, i, pid, t); addLog(S, `${p.name} RECOMPROU o ${BOARD[i].n} de ${nm(S, old)} por ${money(c)}!`, "take", t);
    afterLand(S, t); return true;
  }
  if (a.t === "upgrade") {
    if (T.step !== "upgrade") return false; const i = p.pos, o = S.own[i]; if (!o || !same(S, o.pid, pid) || o.lvl >= maxLvl(i)) return false;
    const l = a.lvl == null ? o.lvl + 1 : +a.lvl; if (!Number.isInteger(l) || l <= o.lvl || l > Math.min(maxLvl(i), lapCap(p))) return false;
    const c = costTo(i, o.lvl, l); if (p.money < c) return false;
    pay(S, p, "bank", c, t); o.lvl = l; o.inv = (o.inv || priceOf(i)) + c;
    fx(S, { k: "up", i, pid, lvl: o.lvl }, t); addLog(S, `${p.name} construiu ${o.lvl === 4 && BOARD[i].st ? "o " + BOARD[i].st : LEVELS[o.lvl]} no ${BOARD[i].n}${o.lvl === 4 ? " (agora ninguém recompra!)" : ""}`, "build", t);
    afterLand(S, t); return true;
  }
  if (a.t === "cardok") { if (T.step !== "card" || !T.card || t - T.card.t < CARD_MIN) return false; applyCard(S, t); return true; }
  if (a.t === "skip") { if (T.step !== "takeover" && T.step !== "upgrade") return false; afterLand(S, t); return true; }
  if (a.t === "pass") { if (T.step !== "buy") return false; if (S.settings.leilao && alive(S).length > 1) startAuction(S, t); else afterLand(S, t); return true; }
  if (a.t === "penpick") {
    if (T.step !== "pickpen") return false; const o = P(S, a.pid); if (!o || o.out || same(S, o.pid, pid)) return false;
    penStart(S, o.pid, t); return true;
  }
  if (a.t === "end") { if (T.step !== "end" || p.money < 0) return false; nextTurn(S, t); return true; }
  return false;
}

/* ---------- relógio do servidor ---------- */
function gameTick(S, t) { useBoard(S);
  if (S.phase !== "game" || !S.turn) return false;
  const T = S.turn, p = cur(S); let ch = false;
  S.trades = S.trades.filter(x => { if (t - x.t > 180000) { ch = true; return false; } return true; });
  // jogador da vez caiu: decide rápido por ele
  if (p && !isOn(S, p.pid) && ["roll", "buy", "end", "card", "pickpen", "pickcup", "pickhit", "takeover", "upgrade"].includes(T.step) && (!T.dl || T.dl - t > OFF_MS)) { T.dl = t + OFF_MS; ch = true; }
  if (S.settings.mins && t >= S.endAt && ["roll", "end"].includes(T.step)) { timeUp(S, t); return true; }
  if (T.step === "moving" && t >= T.dl) { land(S, t); return true; }
  if (T.step === "card" && t >= T.dl) { applyCard(S, t); return true; }
  if (T.step === "auction") { if (t >= T.auc.dl) { closeAuction(S, t); return true; } return ch; }
  if (T.step === "pen") {
    const pen = T.pen;
    if (pen.showT) { if (t - pen.showT >= PEN_SHOW) { if (penOver(pen)) penFinish(S, t); else penNext(S, t); return true; } return ch; }
    [pen.kicker, pen.keeper].forEach(x => { if (!isOn(S, x) && pen.ch[x] == null && pen.dl - t > OFF_MS) { pen.dl = t + OFF_MS; ch = true; } });
    if (t >= pen.dl) { penResolve(S, t); return true; }
    return ch;
  }
  if (!T.dl || t < T.dl) return ch;
  // tempo esgotado
  if (p.money < 0 && ["roll", "end"].includes(T.step)) { liquidate(S, p, t); if (S.phase === "game" && S.turn === T) T.dl = dlFor(S, t); return true; }
  if (T.step === "roll") { if (p.jail && p.free) { p.free--; p.jail = false; p.jt = 0; addLog(S, `${p.name} usou o efeito suspensivo`, "jail", t); } roll(S, p, t); return true; }
  if (T.step === "buy") { applyAction(S, { t: "pass" }, p.pid, t); return true; }
  if (T.step === "takeover" || T.step === "upgrade") { afterLand(S, t); return true; }
  if (T.step === "pickpen") { const o = alive(S).filter(x => !same(S, x.pid, p.pid)); penStart(S, o[rnd(o.length)].pid, t); return true; }
  if (T.step === "pickhit") { const L = hitOpts(S, p.pid, T.hit).sort((x, y) => rentOf(S, y, 7) - rentOf(S, x, 7)); if (L.length) hit(S, L[0], t); else afterLand(S, t); return true; }
  if (T.step === "pickcup") { const L = cupOpts(S, p.pid).sort((x, y) => rentOf(S, y, 7) - rentOf(S, x, 7)); if (L.length) setCup(S, L[0], t); else afterLand(S, t); return true; }
  if (T.step === "end") { nextTurn(S, t); return true; }
  return ch;
}

/* ---------- o que cada jogador recebe ---------- */
function view(S, pid) { useBoard(S);
  const V = JSON.parse(JSON.stringify(S));
  delete V.decks; delete V.seqs; V.seq = (S.seqs || {})[pid] || 0;
  if (V.turn && V.turn.pen && V.turn.pen.ch && !V.turn.pen.showT) { const ch = V.turn.pen.ch; V.turn.pen.chosen = Object.keys(ch); V.turn.pen.ch = ch[pid] != null ? { [pid]: ch[pid] } : {}; }
  if (V.turn && V.turn.card) { const c = V.turn.card; c.card = (c.kind === "var" ? VAR_CARDS : MKT_CARDS)[c.id]; }
  return V;
}

if (false) module.exports = { DEF, newGame, applyAction, gameTick, view, P, patrimonio, rentOf, instantWin, ranking, propsOf, ownsGroup, groupIdx, penOver, sideSquares, takeCost, upCost, costTo, lapCap, buyCap, cupOpts, hitOpts, cupNext, clubRent, same, mate };

// quem ganhou, para o ranking da resenha: null enquanto não acabou. Em dupla, os dois têm a mesma colocação
const JOGO_CONTA = "bi";
function resultado(S) {
  if (S.phase !== "final" || !S.win) return null; if (!S.win.pid) return [];
  const ch = r => S.settings.duo ? "t" + r.team : r.pid, ordem = [...new Set(S.win.rank.map(ch))];
  return S.win.rank.map(r => ({ pid: r.pid, nome: (P(S, r.pid) || {}).name, pos: ordem.indexOf(ch(r)) + 1 }));
}

/* ==== conta da resenha na sala (arquivo igual nos jogos com conta; o placar.js de cada um diz quem ganhou) ====
   Quem entra logado manda o login; o servidor de contas (Worker do Prancheta) confere por uma ligação interna.
   No fim, a sala manda o resultado e recebe os pontos de cada um, que aparecem na tela em S.ctP.p. */
function contaUids(sala) { return sala.ctU = sala.ctU || sala.state.storage.get("uids").then(u => { sala.uids = u || {}; }, () => { sala.uids = {}; }); }
async function contaLiga(sala, pid, tok) {
  if (!tok || typeof tok !== "string" || tok.length > 300 || !sala.env.CONTAS) return;
  try { const q = await sala.env.CONTAS.quem(tok); if (!q) return; await contaUids(sala); if (sala.uids[pid] === q.uid) return; sala.uids[pid] = q.uid; await sala.state.storage.put("uids", sala.uids); } catch (e) { }
}
function contaFim(sala) {
  const S = sala.S, R = resultado(S), t = Date.now();
  if (!R) { if (S.ctP) { delete S.ctP; delete S.ct0; sala.commit(); } if (S.phase === "lobby") delete S.ct0; else if (!S.ct0) S.ct0 = t; return; }
  if (!sala.env.CONTAS || S.ctP && (S.ctP.p || sala.ctI || t - (sala.ctT || 0) < 8000)) return;
  if (!S.ctP) { S.ctP = { id: S.code + "-" + t.toString(36) + Math.random().toString(36).slice(2, 8), n: 0 }; sala.commit(); }
  if (!R.length || S.ct0 && t - S.ct0 < 120000 || S.ctP.n >= 5) { S.ctP.p = {}; sala.commit(); return; } // acabou sem vencedor, em menos de 2 minutos ou sem resposta: não conta
  S.ctP.n++; sala.ctT = t; sala.ctI = 1; const alvo = S.ctP;
  (async () => { await contaUids(sala); if (!R.some(p => sala.uids[p.pid])) return {}; const r = await sala.env.CONTAS.soma({ id: alvo.id, jogo: JOGO_CONTA, pl: R.map(p => Object.assign({}, p, { uid: sala.uids[p.pid] })) }); return r && r.ok ? r.p : null; })()
    .then(p => { sala.ctI = 0; if (p && sala.S && sala.S.ctP === alvo) { alvo.p = p; sala.commit(); } }, () => { sala.ctI = 0; });
}

/* ===== Brasileirão Imobiliário: servidor das salas (Cloudflare Worker + Durable Object) =====
   Cada sala é um "Room": o jogo roda AQUI (dados, cartas, leilões, pênaltis). Os jogadores mandam
   ações e recebem pelo WebSocket o estado da partida (sem a ordem das cartas nem as escolhas secretas dos pênaltis).
   O build.py junta este arquivo com dados.js + engine.js em server/worker.js. */

const AWAY_GRACE = 12000, SILENT_MS = 45000;

const HB = '{"t":"hb"}', PARADA_MS = 180000; // depois de 3 min sem ninguém mexer e sem cronômetro, a sala dorme
export class Room {
  constructor(state, env) {
    this.state = state; this.env = env; this.S = null;
    this.socks = new Set(); this.last = {}; this.closedAt = {}; this.bye = {};
    this.dirty = false; this.lastS = 0; this.lastSave = 0; this.saveDirty = false; this.loop = null; this.since = Date.now(); this.awayChk = 0;
    this.tentou = 0; this.recolhe();
    state.blockConcurrencyWhile(async () => { try { const j = await state.storage.get("S"); if (j) this.S = JSON.parse(j); } catch (e) { } });
  }
  async fetch(req) {
    const url = new URL(req.url);
    if (req.headers.get("Upgrade") !== "websocket") return new Response("Brasileirão Imobiliário: sala " + (this.S ? this.S.code : "vazia"), { headers: { "content-type": "text/plain; charset=utf-8" } });
    const pair = new WebSocketPair(), [client, ws] = Object.values(pair);
    this.state.acceptWebSocket(ws); ws.pid = null; this.socks.add(ws); this.mexeu = Date.now();
    this.startLoop();
    return new Response(null, { status: 101, webSocket: client });
  }
  async alarm() { if (this.socks.size) { this.startLoop(); await this.save(); await this.state.storage.setAlarm(Date.now() + 30000); } else await this.save(true); }
  send(ws, o) { try { ws.send(typeof o === "string" ? o : JSON.stringify(o)); } catch (e) { } }
  online(pid, t) {
    if (!pid) return false;
    for (const ws of this.socks) if (ws.pid === pid && t - this.visto(ws) < SILENT_MS) return true;
    if (this.bye[pid]) return false;
    const c = this.closedAt[pid]; return !!c && t - c < AWAY_GRACE;
  }
  onMsg(ws, m) {
    const t = Date.now(); if (!m || typeof m !== "object") return;
    if (m.t === "hello") {
      const pid = String(m.pid || "").slice(0, 40); if (!pid) return;
      ws.pid = pid; this.last[pid] = t; delete this.bye[pid]; delete this.closedAt[pid];
      if (m.create) {
        if (this.S && this.S.players && this.S.players.length) { if (this.S.owner === pid) return this.welcome(ws); return this.send(ws, { t: "taken" }); }
        this.S = newGame(String(m.code || "XXXX").slice(0, 4), pid, String(m.create.name || "Anfitrião").slice(0, 16));
        this.commit(); this.save(true);
      }
      if (!this.S) return this.send(ws, { t: "nf" });
      this.welcome(ws); this.awayChk = 0; contaLiga(this, pid, m.tok); return;
    }
    const pid = ws.pid; if (!pid || !this.S) return;
    this.last[pid] = t;
    if (m.t === "hb") return;
    if (m.t === "conta") { contaLiga(this, pid, m.tok); return; }
    if (m.t === "bye") { this.bye[pid] = true; this.awayChk = 0; return; }
    if (m.t === "in") this.intents(pid, Array.isArray(m.q) ? m.q : [m]);
  }
  welcome(ws) { ws.ok = true; this.marca(ws); this.sendTo(ws, Date.now()); }
  sendTo(ws, t) { this.S.now = t; this.send(ws, { t: "S", S: view(this.S, ws.pid) }); }
  sendAll(t) { this.dirty = false; this.lastS = t; this.socks.forEach(ws => { if (ws.ok) this.sendTo(ws, t); }); }
  intents(pid, q) {
    const S = this.S; S.seqs = S.seqs || {}; let changed = false;
    q.slice().sort((x, y) => x.s - y.s).forEach(it => {
      if (!it || typeof it.s !== "number" || it.s <= (S.seqs[pid] || 0)) return;
      S.seqs[pid] = it.s;
      const a = Object.assign({}, it.a || {});
      let ok = false; try { ok = applyAction(S, a, pid, Date.now()); } catch (e) { ok = false; }
      if (ok) changed = true;
    });
    this.commit(); if (!changed) this.saveDirty = true;
  }
  commit() { this.S.rev = (this.S.rev || 0) + 1; this.dirty = true; this.saveDirty = true; }
  // ---- sala parada dorme: a conexão continua aberta, mas o Cloudflare tira a sala da memória e para de cobrar.
  // Quem responde ao "estou aqui" (hb) é o próprio Cloudflare; a primeira ação de alguém acorda tudo onde estava.
  recolhe() { // conexões que já existiam antes da soneca
    try { this.state.setWebSocketAutoResponse(new WebSocketRequestResponsePair(HB, HB)); } catch (e) { }
    this.state.getWebSockets().forEach(ws => this.adota(ws));
    this.mexeu = this.socks.size ? 0 : Date.now(); if (this.socks.size) this.since = 0;
  }
  adota(ws) { if (this.socks.has(ws)) return; const a = ws.deserializeAttachment() || {}; ws.pid = a.pid || null; ws.ok = !!a.ok; this.socks.add(ws); }
  marca(ws) { try { ws.serializeAttachment({ pid: ws.pid, ok: ws.ok ? 1 : 0 }); } catch (e) { } }
  visto(ws) { const a = this.state.getWebSocketAutoResponseTimestamp(ws); return Math.max(this.last[ws.pid] || 0, a ? +a : 0); }
  webSocketMessage(ws, j) {
    this.adota(ws); let m; try { m = JSON.parse(j); } catch (e) { return; }
    if (m && m.t !== "hb") this.mexeu = Date.now();
    this.startLoop(); try { this.onMsg(ws, m); } catch (e) { }
  }
  webSocketClose(ws) { this.adota(ws); this.foi(ws); try { ws.close(1000); } catch (e) { } }
  webSocketError(ws) { this.adota(ws); this.foi(ws); }
  foi(ws) {
    if (!this.socks.has(ws)) return; if (ws.pid) { this.last[ws.pid] = this.visto(ws); this.closedAt[ws.pid] = Date.now(); }
    this.socks.delete(ws); this.awayChk = 0; this.mexeu = Date.now(); this.startLoop();
  }
  parada(t) { // nenhum cronômetro para vencer: testa numa cópia se o jogo andaria sozinho
    try { const c = JSON.parse(JSON.stringify(this.S)); return !gameTick(c, t + 600000) && !gameTick(c, t + 1200000); } catch (e) { return false; }
  }
  async dormir(t) {
    this.tentou = t; if (!this.parada(t)) return;
    clearInterval(this.loop); this.loop = null; const st = this.state.storage, nova = !!this.mexeu; this.mexeu = 0;
    try {
      await this.save(nova); if (nova) await st.put("sono", t);
      const z = nova ? t : (await st.get("sono")) || t;
      if (this.loop) return; if (this.saveDirty) return this.startLoop();
      await st.setAlarm(Date.now() + (t - z < 600000 ? 60000 : 300000)); // de vez em quando confere se alguém caiu
    } catch (e) { this.startLoop(); }
  }
  startLoop() { if (this.loop) return; this.loop = setInterval(() => this.tick(), 250); this.state.storage.setAlarm(Date.now() + 30000).catch(() => { }); }
  tick() {
    const S = this.S, t = Date.now();
    if (!this.socks.size) { if (t - Math.max(...Object.values(this.closedAt), this.since) > 15000) { clearInterval(this.loop); this.loop = null; this.save(true); } return; }
    if (!S) return;
    try { contaFim(this); } catch (e) { }
    try { if (gameTick(S, t)) { this.mexeu = t; this.commit(); } if (t - this.awayChk > 2000) { this.awayChk = t; this.awayCheck(t); } } catch (e) { }
    if (this.dirty && t - this.lastS >= 120) this.sendAll(t);
    if (this.saveDirty && t - this.lastSave > 10000) this.save();
    if (!this.dirty && t - this.mexeu > PARADA_MS && t - this.tentou > 30000) this.dormir(t);
  }
  async save(now) {
    if (!this.S || (!this.saveDirty && !now)) return;
    this.saveDirty = false; this.lastSave = Date.now();
    try { await this.state.storage.put("S", JSON.stringify(this.S)); } catch (e) { this.saveDirty = true; }
  }
  // quem está online; os controles de anfitrião passam pra outro se o criador sair
  awayCheck(t) {
    const S = this.S; let ch = false; const on = {};
    S.players.forEach(p => { on[p.pid] = this.online(p.pid, t) || t - this.since < 12000 ? 1 : 0; });
    if (JSON.stringify(on) !== JSON.stringify(S.on)) { S.on = on; ch = true; }
    const own = S.owner && S.players.some(p => p.pid === S.owner) ? S.owner : null;
    if (own && S.hostPid !== own && on[own]) { S.hostPid = own; ch = true; }
    else if (!on[S.hostPid]) { const c = S.players.find(p => on[p.pid]); if (c && c.pid !== S.hostPid) { S.hostPid = c.pid; ch = true; } }
    if (ch) this.commit();
  }
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url); const m = u.pathname.match(/^\/room\/([A-Za-z]{4})$/);
    if (m) return env.ROOMS.get(env.ROOMS.idFromName(m[1].toUpperCase())).fetch(req);
    return new Response("Brasileirão Imobiliário: servidor das salas no ar.", { headers: { "content-type": "text/plain; charset=utf-8", "access-control-allow-origin": "*" } });
  }
};
