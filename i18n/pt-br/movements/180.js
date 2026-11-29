M507.tr(180, {
  title: "Grampo de bancada simples",
  lede: "Uma garra curva gira num parafuso ao lado de uma tira fixa. Empurre uma tábua para baixo entre elas e a tábua gira a garra ao tocá-la. A garra então prende a tábua contra a tira e a mantém parada.",
  alt: "Uma tira fixa e alta à esquerda. Ao lado dela, uma tábua em pé. À direita, uma garra curva laranja em forma de gancho, presa por um parafuso redondo e grande. A borda de dentro da garra toca a tábua.",
  parts: {
    drive: { name: "Peça lateral fixa", note: "Uma tira parafusada na bancada. Ela não se move. A tábua é pressionada contra ela." },
    driven: { name: "Garra curva", note: "Ela só pode girar no parafuso. A borda de dentro dela é curva, então chega mais perto da tira quando gira para um lado. Observe o ponto vermelho." },
    out: { name: "Tábua", note: "A madeira que é segurada. Empurrá-la para baixo gira a garra. Quando a garra trava contra ela, a tábua não vai mais longe." },
    crank: { name: "Parafuso de pivô", note: "O único ponto fixo da garra. A garra gira em volta dele, e nada mais a segura." }
  },
  controls: { wood: { label: "Tábua", options: { thin: "Fina", mid: "Média", thick: "Grossa" } } },
  readouts: { depth: "Empurrada", turn: "Giro da garra" },
  how: [
    "Empurre a tábua para baixo. O canto de baixo dela desliza pela borda curva da garra e a empurra. A garra só pode girar no parafuso, então se afasta para a tábua passar.",
    "Quando a tábua passa da parte mais estreita da curva, a garra fica girada e pressiona a tábua, ajudada por uma mola leve. Uma tábua mais grossa gira mais a garra, e a ponta de baixo da garra se fecha até a tábua não poder descer mais. Puxar a tábua para cima gira a garra de volta em direção à tira, então o aperto fica mais firme.",
    "Experimente a tábua fina, depois a grossa. Observe até onde cada uma entra antes de ficar presa e quanto a garra gira."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra a tira, a garra e o parafuso, vistos de cima. O contorno da garra é copiado do desenho. A tábua, a placa de trás, as opções de espessura e a profundidade da tábua foram inventadas. A garra tem uma mola leve para ficar encostada na tira quando está vazia. O contato é calculado com exatidão a partir do contorno da garra e das bordas da tábua.",
  values: { " deg": " graus" },
  text: "Isto só difere do 174 por ser composto de um único grampo com pivô, que opera em conjunto com uma peça lateral fixa."
});
