# Brasileirão Imobiliário 🏟️

O clássico jogo de tabuleiro de comprar e construir, com a cara do futebol brasileiro. Online, com os amigos, cada um no próprio celular. De 2 a 16 jogadores por sala.

🌐 **Jogar:** https://brasileirao-imobiliario.vercel.app

🧱 **Todos os jogos da turma:** https://central-da-resenha.vercel.app (o botão no topo da página inicial leva até lá)

## Como funciona
- Na sua vez, você rola os dados e anda pelo tabuleiro de 40 casas. Toda **volta completa** vale R$ 3 mi de bônus.
- Caiu num clube, estádio ou patrocínio sem dono? Pode comprar e já escolher o nível do estádio. Se não quiser, ele vai a **leilão ao vivo** para a sala toda.
- Caiu na propriedade de alguém? Paga o **ingresso** e pode **recomprar** a propriedade por 1,5× o que foi investido nela. O dinheiro vai para o dono.
- Caiu de novo na sua própria casa? Pode **subir o estádio**, até mais de um nível de uma vez.
- Tirou dupla? Joga de novo. Três duplas seguidas é expulsão.
- Depois da sua jogada, a vez passa sozinha.

## Do campinho ao estádio do clube
O estádio tem quatro níveis: **Campinho (N1) → Estádio de Bairro (N2) → Estádio (N3) → o estádio de verdade do clube (N4)**, como Allianz Parque, Maracanã e Mineirão. Quanto mais alto, maior o ingresso, e no N4 ninguém consegue mais recomprar.

O nível liberado depende de quantas voltas a pessoa já completou:

| Volta | Vai até | Como |
|---|---|---|
| 1ª | N2 | na compra ou caindo de novo no clube |
| 2ª | N3 | na compra ou caindo de novo no clube |
| 3ª em diante | N4 | só caindo de novo no clube |

O estádio aparece em 3D dentro da casa, com as cores do clube e o nível. Os N4 são desenhos simplificados inspirados nos estádios reais (formato, cobertura, cores das cadeiras e fachada); a ficha de cada um fica em `STADIUMS`, em `src/dados.js`.

Os **clubes grandes (★)** cobram 25% a mais de ingresso.

## Os 8 estados
| Estado | Clubes |
|---|---|
| Goiás | Atlético-GO, Goiás |
| Nordeste | Náutico, Bahia, Fortaleza |
| Paraná | Operário-PR, Coritiba, Athletico-PR |
| Rio Grande do Sul | Juventude, Grêmio, Internacional |
| Minas Gerais | América-MG, Cruzeiro, Atlético-MG |
| Rio de Janeiro | Vasco, Botafogo, Fluminense |
| São Paulo | Bragantino, São Paulo, Corinthians |
| Os Gigantes | Palmeiras, Flamengo |

Cada estado tem a sua cor e a sigla escrita na faixa da casa (GO, NE, PR, RS, MG, RJ, SP). Os Gigantes levam ★★, o Litoral uma faixa listrada (MAR) e, no tabuleiro de 52 casas, os clubes de fora usam EXT.

Quem completa um estado cobra o **dobro de ingresso** em todos os clubes dele.

Além dos clubes:
- **Litoral**: Santos, Sport, Vitória e Ceará. Não têm obra e **não podem ser recomprados**: o ingresso sobe conforme quantos deles o dono tem.
- **Patrocínios**: Patrocínio Master e Material Esportivo. Cobram 4× os dados, ou 10× com os dois.

## Casas especiais
- **Largada**: R$ 3 mi de bônus a cada volta completa.
- As cartas ficam na tela até a pessoa da vez tocar em **Continuar** (ou por 15 segundos).
- **VAR**: cartas de sorte e revés, como pênalti a favor, gol anulado, cartão vermelho e **disputa de pênaltis**.
- **Mercado da Bola**: prêmios, despesas e bilheteria.
- **STJD**: quem é expulso fica suspenso. Para sair: tirar uma dupla, pagar R$ 500 mil ou usar o efeito suspensivo. Na 3ª tentativa, paga e sai.
- **Viagem** (canto do tabuleiro): quem cai aqui escolhe, na próxima jogada, qualquer casa para onde voar (menos "Expulso!"), direto no tabuleiro. A passagem custa **R$ 2 mi** fixos. Se passar pela Largada, ganha o bônus. Com o bicho ligado, impostos e multas se acumulam aqui e quem cair leva tudo.
- **Copa do Mundo** (canto do tabuleiro): quem cai aqui escolhe um clube seu para ser a sede. O ingresso da sede vale 2× na primeira Copa e **dobra a cada nova Copa, seja de quem for**: 4×, 8×, 16×. O teto padrão é 16×, e na sala dá para baixar para 8× ou tirar o teto. A carta **Classificado para a Copa!**, do VAR e do Mercado, leva direto para esta casa.
- **Cartas de ataque**, no VAR e no Mercado: **Estádio interditado!** demole um nível de um estádio adversário (é o jeito de derrubar um nível 4), e **Apagão no estádio!** corta a luz de um estádio adversário por 3 rodadas do dono, sem cobrar ingresso. Quem tira a carta escolhe o alvo no tabuleiro.
- **Fair Play Financeiro**: imposto.
- **Expulso!**: fica na lateral do tabuleiro e manda para o STJD.

## Disputa de pênaltis
Quem tira a carta escolhe um adversário. Os dois alternam: um escolhe em segredo o canto da cobrança (esquerda, meio ou direita) e o outro escolhe para onde o goleiro pula. São 3 cobranças para cada e, se empatar, alternadas. Quem vencer leva o dinheiro do outro.

## Dinheiro apertado
Quando o dinheiro não cobre a conta, abre uma tela com o que você deve, o que tem no caixa e quanto falta. As suas propriedades aparecem numa lista com o valor de venda de cada uma (metade do que foi investido) e a venda mais barata que resolve já vem marcada: é só trocar o que quiser e confirmar tudo de uma vez. Dá para espiar o tabuleiro antes de decidir. Se a dívida não fechar, é falência: tudo vai para quem você devia.

## Negociações (opcional)
Se a sala ligar as negociações, dá para propor trocas de clubes e dinheiro com outro jogador. Troca que daria a vitória na hora para alguém não vale.

## Duplas (opcional)
De 4 a 16 jogadores, em número par. Cada um tem o seu dinheiro e os seus clubes, mas estados, Litoral, patrocínios e linhas contam somando os dois. Parceiro não paga ingresso para parceiro, pode pagar a obra no clube dele e mandar dinheiro. No fim do tempo vale a soma da dupla.

## Como ganhar
- **Vitória na hora**: fechar os **4 clubes do Litoral**, **uma linha inteira** do tabuleiro ou **3 estados** completos.
- **Por tempo**: se ninguém fechar antes, quando o tempo acabar vence quem tem **mais dinheiro** (ou maior patrimônio, se o anfitrião escolher).
- **Último que sobrou**: todos os outros faliram.

## Opções da sala
Dinheiro inicial, vitória na hora (sim/não), duração da partida (30 min a 2 h, ou sem limite), critério do fim do tempo, tempo por jogada, bicho acumulado, leilão e negociações.

## Fim da partida
Quando alguém fica sem dinheiro, a falência ganha uma cena de tela cheia, com a camisa rasgando ao meio. O campeão também tem a sua: troféu 3D, confete e fanfarra. Um toque pula a cena.

No fim da partida, o botão **Mandar o resultado no WhatsApp** gera uma imagem com a classificação e as propriedades de quem venceu. Na primeira partida, dicas curtas aparecem na hora certa (dá para desligar).

## Modo claro e escuro
Modo claro e modo escuro: o botão fica no topo, também no celular e durante a partida. A escolha fica guardada no aparelho.

## Como jogar e novidades 📖
O botão de regras abre o guia do jogo: a partida passo a passo, um exemplo, dicas e as regras completas. O megafone no topo da página inicial mostra o que mudou em cada atualização, com um ponto vermelho enquanto houver novidade não vista.
- `src/guia-texto.js`: os textos do guia deste jogo.
- `src/novidades.json`: a lista de atualizações, da mais nova para a mais antiga. **Toda publicação ganha uma entrada aqui**: `d` é a data, `t` o título e `i` os itens. O `build.py` copia para `docs/novidades.json`, que a Central da Resenha lê.
- `src/guia.js`: a janela, igual nos 9 jogos. Mudou num, copie para os outros.

## Conta e ranking da resenha 🏅
O login (Discord ou Google) é feito uma vez na Central e vale aqui. Quando a partida acaba, o servidor da sala manda o resultado para o servidor de contas, que fica no Prancheta, e a tela mostra os pontos. Sem conta dá para jogar igual, só não pontua.
- Em dupla, os dois ficam com a mesma colocação.
- `src/placar.js`: diz quem ganhou neste jogo. `src/conta-sala.js` (servidor) e `src/conta.js` (site) são iguais nos jogos com conta: mudou num, copie para os outros.
- A ligação com o Prancheta é interna do Cloudflare (`services`, no `wrangler.jsonc`), sem endereço na internet. **O servidor do Prancheta precisa ser publicado antes**, senão a publicação deste falha.
- As regras dos pontos estão no README do Prancheta. Teste: `node tests/test_contas.js`, lá.

## Logo
O estádio com refletores sobre as cores das casas do tabuleiro. O desenho fica em `src/app.js` (`MARCA` e `LOGO`) e os ícones em `src/icons/` e `docs/`.

## Visual, sala de espera e modo streamer 🎨
- O visual novo fica em `src/pele.css` e `src/pele.js`, por cima do estilo de base. O outro modo de luz mantém o visual antigo.
- **Personagem:** montado na página inicial (`src/personagem.js`). Na sala de espera, cada pessoa tem uma loja na rua do comércio (`src/espera.js`).
- A sala de espera não repete a lista de nomes: coroa, clube e o botão de tirar ficam junto de cada pessoa.
- **Modo streamer:** esconde o código da sala. O jogo não tem informação secreta na tela.

## Leveza no celular 📱
- `temhas.py` troca, na hora do build, cada regra `:has()` do CSS por uma classe posta por um script pequeno. Com `:has()`, até o relógio andando fazia o celular recalcular a página inteira.
- A largura da tela fica guardada em `LARG` e só muda no `resize`. Não leia `innerWidth` dentro de timer.
- Brilhos e barras que se repetem animam com `translate` e `scale`, nunca com `left` ou `width`.
- Mensagens acumuladas da sala viram um desenho só (`chegaS`), e as caixas com rolagem própria ficam onde estavam (`setApp`, em `src/app.js`).
