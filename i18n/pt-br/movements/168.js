M507.tr(168, {
  title: "Manivela com ranhura e biela",
  lede: "Uma barra comprida, a biela, liga uma haste que empurra e puxa a uma manivela que tem uma ranhura. O pino da barra desliza para dentro e para fora da ranhura quando a manivela gira. Então o pino não anda num círculo, mas num oval, e a manivela ganha uma alavanca mais longa justo quando o empurrão é melhor.",
  alt: "Uma manivela com uma ranhura comprida num eixo, à esquerda. Uma barra chata e comprida, a biela, vai de um pino nessa ranhura até a direita. No meio do caminho, uma manivela curta no seu próprio eixo está ligada à barra. A ponta da direita da barra está ligada a uma haste em pé que desliza para cima e para baixo entre duas guias. Uma linha fina oval mostra o caminho do pino na ranhura.",
  parts: {
    crank: { name: "Manivela com ranhura", note: "Uma manivela no eixo de acionamento, com uma ranhura comprida cortada ao longo dela. Ela dá uma volta para cada volta da manivela curta." },
    pin: { name: "Pino na ranhura", note: "O pino na ponta da esquerda da biela. Ele desliza pela ranhura quando a manivela gira. Observe como ele traça um oval." },
    pitman: { name: "Biela", note: "Uma barra comprida e chata. Uma ponta segura o pino na ranhura. A outra ponta está ligada à haste em pé. A manivela curta está ligada a ela entre as duas." },
    crank2: { name: "Manivela curta", note: "Uma manivela de comprimento fixo no seu próprio eixo. Ela leva o meio da biela num círculo. É isso que faz o pino andar num oval." },
    rod: { name: "Haste em pé", note: "A haste que empurra e puxa. Ela desliza para cima e para baixo entre duas guias e está ligada à ponta da direita da biela." }
  },
  controls: { r: { label: "Comprimento da manivela curta", presets: { 35: "Curta", 50: "Como no desenho", 55: "Longa" } } },
  readouts: { d: "Pino ao eixo", w: "Manivela com ranhura", x: "Haste" },
  how: [
    "A manivela curta gira com velocidade constante. Ela leva o meio da biela num círculo. A ponta da direita da biela é segurada pela haste, que só pode deslizar para cima e para baixo. Essas duas juntas decidem para onde vai a ponta da esquerda.",
    "A ponta da esquerda leva um pino, e o pino fica na ranhura da manivela grande. Então a manivela grande precisa acompanhar o pino. O pino não fica sempre à mesma distância do eixo. Ele desliza pela ranhura, perto de um lado e longe do outro. O caminho dele é um oval, desenhado com a linha fina.",
    "Uma manivela curta mais longa faz um oval mais gordo, e o pino desliza mais longe na ranhura. Experimente Curta, depois Longa, e observe a primeira leitura e o oval mudarem."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não mostra armação, guias nem medidas. A placa de trás, os mancais, a haste em pé e suas duas guias foram inventados. A biela é desenhada como uma barra reta, e os eixos e as juntas ficam em lugares tais que as manivelas nunca se tocam. A manivela curta fica atrás da biela, e a biela passa na frente do eixo de acionamento. As manivelas curtas mais curtas e mais longas foram acrescentadas para comparação.",
  values: {},
  text: "A manivela com ranhura, à esquerda da figura, está no eixo principal de uma máquina, e a biela que a liga à força motriz de movimento alternado tem um pino que trabalha na ranhura da manivela. Entre a primeira manivela e a força motriz há um eixo que leva uma segunda manivela, de raio invariável, ligada à mesma biela. Enquanto a primeira manivela se move numa órbita circular, o pino na ponta da biela é obrigado a se mover numa órbita elíptica, aumentando assim a alavanca da manivela principal nos pontos mais favoráveis à transmissão de força."
});
