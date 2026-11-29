M507.tr(310, {
  title: "Escape de gravidade de três pernas",
  lede: "Um peso tenta girar uma roda com três pernas finas. Duas armações penduradas, chamadas palhetas, se revezam para parar uma perna. A roda levanta cada palheta um pouco, e a palheta empurra o pêndulo com o próprio peso quando cai de volta. A roda nunca toca o pêndulo, então todo empurrão é igual.",
  alt: "Duas armações compridas pendem lado a lado de pinos perto do alto e se afastam mais embaixo, depois voltam a se curvar para se encontrar dos dois lados de uma haste de pêndulo. Entre elas, mais ou menos a dois terços da altura, há uma rodinha com três pernas finas e três pinos em volta do centro. Cada armação tem um pequeno bloco escuro onde uma perna descansa e um braço curto que alcança os pinos. Uma lâmina comprida e chata, o ventilador, gira atrás da roda.",
  parts: {
    wheel: { name: "Roda de escape", note: "Três pernas finas num eixo. Um peso, que não aparece, tenta girá-la no sentido horário. As duas palhetas se revezam para parar uma perna. Observe a perna vermelha." },
    pins: { name: "Pinos de levantar", note: "Três pinos perto do meio da roda. Quando a roda gira, um pino empurra uma palheta um pouco para fora e depois a mantém ali." },
    pallets: { name: "Palhetas", note: "Duas armações que pendem de pinos perto do alto. Cada uma tem uma trava escura para as pernas, um braço para os pinos de levantar e um pino embaixo que empurra o pêndulo." },
    pend: { name: "Pêndulo", note: "Balança entre os pinos de baixo das duas palhetas. Ele empurra cada palheta para fora da perna e é empurrado de volta pelo peso da palheta." },
    fly: { name: "Ventilador", note: "Uma lâmina chata no eixo da roda. Ela precisa vencer o ar ao girar, então a roda não consegue saltar rápido demais e bater nas travas." }
  },
  controls: { drive: { label: "Força do peso na roda", presets: { "0.5": "Fraca", "1": "Média", "2": "Forte" } } },
  readouts: { beat: "Batidas", swing: "Balanço", jump: "Tempo do passo" },
  how: [
    "Comece pela palheta cuja trava tem uma perna apoiada. A roda não consegue girar. Um pino verde perto do meio mantém essa palheta empurrada um pouco para fora.",
    "O pêndulo balança para fora e encontra o pino de baixo dessa palheta. Ele leva a palheta mais para fora, e a trava escorrega para fora da perna. A roda dá um salto. Enquanto gira, outro pino verde empurra a outra palheta para fora, e a perna seguinte cai na trava dessa palheta. Então o pêndulo balança de volta e a primeira palheta cai com ele. O pino que a levantava já saiu de perto, então ela cai mais do que foi levantada. Essa queda extra é o empurrão que mantém o pêndulo balançando.",
    "O empurrão vem do peso da palheta, não da roda. Experimente Fraca, depois Forte. A roda salta mais rápido, mas o pêndulo balança tão longe quanto antes. Um relógio assim marca bem o tempo mesmo quando a força na roda muda."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os pinos de levantar são maiores e ficam mais longe do meio do que Brown mostra, para você ver como funcionam. A roda fica na linha do meio, onde Brown a desenha um pouco para o lado. O pêndulo pende na frente, onde Brown o mostra atrás. O ventilador é mais curto do que no desenho e está preso à roda. As pontas das pernas, a placa de trás, os pinos de apoio, o peso, a base e todas as medidas foram inventados. O peso que gira a roda foi deixado de fora. Nada sofre atrito neste modelo. Só o ar freia o pêndulo e o ventilador.",
  values: { " a min": " por min" },
  text: "Escape de gravidade de três pernas. O levantamento das palhetas, A e B, é feito pelos três pinos perto do centro da roda de escape, e as palhetas oscilam a partir de dois centros perto do ponto de suspensão do pêndulo. A roda de escape é travada por meio de paradas, D e E, nas palhetas."
});
