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
  if (typeof module !== "undefined") Object.assign(globalThis, { BOARD, SIDE, JAIL, LITS, UTILS });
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

if (typeof module !== "undefined") module.exports = { GROUPS, BOARD, BOARD_STD, BOARD_BIG, SIDE, JAIL, LITS, UTILS, useBoard, boardOf, sqOfStd, LEVELS, LIT_RENT, reais, RENT_MULT, UP_MULT, TAKEOVER, LAP_BONUS, FLY_FEE, LUZ_N, VAR_CARDS, MKT_CARDS };
