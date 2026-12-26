# Brasileirão Imobiliário 🏟️

O clássico jogo de tabuleiro de comprar e construir, com a cara do futebol brasileiro. Online, com os amigos, cada um no próprio celular. De 2 a 16 jogadores por sala.

🌐 **Jogar:** https://brasileirao-imobiliario.vercel.app

🧱 **Todos os jogos da turma:** https://central-da-resenha.vercel.app (o botão no topo da página inicial leva até lá)

## Como funciona
- Na sua vez, você rola os dados e anda pelo tabuleiro de 40 casas. Toda **volta completa** vale R$ 200 de bônus.
- Caiu num clube, estádio ou patrocínio sem dono? Pode comprar. Se não quiser, ele vai a **leilão ao vivo** para a sala toda.
- Caiu na propriedade de alguém? Paga o **ingresso** e pode **recomprar** a propriedade por 1,5× o que foi investido nela. O dinheiro vai para o dono.
- Caiu de novo na sua própria casa? Pode **construir o próximo nível** do estádio.
- Tirou dupla? Joga de novo. Três duplas seguidas é expulsão.
- Depois da sua jogada, a vez passa sozinha.

## Do campinho ao estádio do clube
Todo clube comprado começa no **Campinho (N1)**. Cada vez que o dono cai de novo na casa, pode subir um nível: **Campinho → Estádio de Bairro (N2) → Estádio (N3) → o estádio de verdade do clube (N4)**, como Allianz Parque, Maracanã e Mineirão. O nível aparece em cada casa do tabuleiro, e cada um cobra um ingresso bem maior. No último nível ninguém consegue mais recomprar.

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

Quem completa um estado cobra o **dobro de ingresso** em todos os clubes dele.

Além dos clubes:
- **Litoral**: Santos, Sport, Vitória e Ceará. Não têm obra e **não podem ser recomprados**: o ingresso sobe conforme quantos deles o dono tem.
- **Patrocínios**: Patrocínio Master e Material Esportivo. Cobram 4× os dados, ou 10× com os dois.

## Casas especiais
- **Largada**: R$ 200 de bônus a cada volta completa.
- **VAR**: cartas de sorte e revés, como pênalti a favor, gol anulado, cartão vermelho e **disputa de pênaltis**.
- **Mercado da Bola**: prêmios, despesas e bilheteria.
- **STJD**: quem é expulso fica suspenso. Para sair: tirar uma dupla, pagar R$ 50 ou usar o efeito suspensivo. Na 3ª tentativa, paga e sai.
- **Concentração**: com o bicho ligado, impostos e multas se acumulam aqui e quem cair leva tudo.
- **Fair Play Financeiro** e **Multa da CBF**: impostos.

## Disputa de pênaltis
Quem tira a carta escolhe um adversário. Os dois alternam: um escolhe em segredo o canto da cobrança (esquerda, meio ou direita) e o outro escolhe para onde o goleiro pula. São 3 cobranças para cada e, se empatar, alternadas. Quem vencer leva o dinheiro do outro.

## Dinheiro apertado
Quando estiver devendo, você pode vender propriedades para o banco por metade do que foi investido. Se a dívida não fechar, é falência: tudo vai para quem você devia.

## Negociações (opcional)
Se a sala ligar as negociações, dá para propor trocas de clubes e dinheiro com outro jogador. Troca que daria a vitória na hora para alguém não vale.

## Duplas (opcional)
De 4 a 16 jogadores, em número par. Cada um tem o seu dinheiro e os seus clubes, mas estados, Litoral, patrocínios e linhas contam somando os dois. Parceiro não paga ingresso para parceiro, pode pagar a obra no clube dele e mandar dinheiro. No fim do tempo vale a soma da dupla.

## Como ganhar
- **Vitória na hora**: fechar os **4 clubes do Litoral**, **uma linha inteira** do tabuleiro ou **3 estados** completos.
- **Por tempo**: se ninguém fechar antes, quando o tempo acabar vence quem tem **mais dinheiro** (ou maior patrimônio, se o anfitrião escolher).
- **Último que sobrou**: todos os outros faliram.

## Opções da sala
Dinheiro inicial, vitória na hora (sim/não), duração da partida (30 min a 2 h, ou sem limite), critério do fim do tempo, tempo por jogada, bicho na Concentração, leilão e negociações.

## Fim da partida
Quando alguém fica sem dinheiro, a falência ganha uma cena de tela cheia, com a camisa rasgando ao meio. O campeão também tem a sua: troféu 3D, confete e fanfarra. Um toque pula a cena.

No fim da partida, o botão **Mandar o resultado no WhatsApp** gera uma imagem com a classificação e as propriedades de quem venceu. Na primeira partida, dicas curtas aparecem na hora certa (dá para desligar).

## Logo
O estádio com refletores sobre as cores das casas do tabuleiro. O desenho fica em `src/app.js` (`MARCA` e `LOGO`) e os ícones em `src/icons/` e `docs/`.
