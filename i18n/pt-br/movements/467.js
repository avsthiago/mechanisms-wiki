M507.tr(467, {
  title: "Macaco hidráulico",
  lede: "Um macaco para levantar cargas pesadas com água. O êmbolo do meio fica parado, e o cilindro desliza para cima sobre ele, levando uma garra. Uma pequena bomba manual empurra água para dentro do cilindro, acima do êmbolo, e um parafuso a deixa sair de novo.",
  alt: "Um macaco cortado ao meio. Uma base oca em forma de caixa guarda água. Um êmbolo grosso fica sobre ela, e sobre o êmbolo desliza um cilindro com um copo em cima e uma garra em gancho na lateral. À esquerda, uma pequena alavanca manual move uma bomba pequena na base.",
  parts: {
    pump: { name: "Alavanca e êmbolo da bomba", note: "Balançar a alavanca move um êmbolo pequeno para cima e para baixo. Cada empurrão para baixo manda um pouco de água para dentro do macaco." },
    cyl: { name: "Cilindro e garra", note: "Desliza para cima sobre o êmbolo. A carga fica no copo de cima ou na garra da lateral." },
    ram: { name: "Êmbolo e base", note: "O êmbolo fica parado sobre a base oca. Um cano sobe pelo meio dele para levar a água ao espaço acima." },
    screw: { name: "Parafuso de descida", note: "Um parafuso embaixo, com cabeça de asas. Observe-o girar quando a carga é descida: ele abre um furo para a água voltar à base." }
  },
  speed: { label: "Bombeando", unit: " golpes/min" },
  controls: { vo: { label: "Parafuso de descida aberto", presets: { "1": "Uma fresta", "2": "Um pouco", "5": "Bem aberto" } } },
  closed: "Macaco",
  readouts: { lf: "Elevação", nk: "Golpes" },
  how: [
    "Observe a alavanca da esquerda balançar para cima e para baixo. O êmbolo dela puxa água da base e a empurra pelo cano no meio do êmbolo grande. A água enche o espaço entre o topo do êmbolo grande e o topo do cilindro, e empurra o cilindro para cima.",
    "O êmbolo da bomba é fino e o êmbolo grande é grosso, então cada golpe levanta o cilindro só um pouquinho. É isso que o torna forte. O empurrão pequeno no êmbolo da bomba se espalha pelo topo muito maior do êmbolo grande, então o cilindro é empurrado para cima com muito mais força.",
    "Quando o cilindro está no alto, gira-se o parafuso embaixo e a água volta para a base. Experimente Uma fresta, depois Bem aberto, e compare com que suavidade a carga desce. Escolha Fechado para ver o macaco como ele é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Ele é cortado ao meio e a água é mostrada em azul claro, com pontos em movimento onde ela flui. O modo como a bomba se encaixa na base, o suporte da alavanca e os canos dentro da base foram inventados. O desenho de Brown também mostra uma alça comprida na lateral do cilindro; aqui ela é tomada como uma alça para carregar o macaco. As válvulas da bomba foram deixadas de fora. Todos os tamanhos foram inventados, e o cilindro sobe pelo volume de água empurrado para dentro, sem vazamentos.",
  values: { " cm": " cm", "Letting down": "Descendo" },
  text: "Macaco hidráulico de Robertson. Nele o êmbolo fica parado sobre uma base oca, e o cilindro, com uma garra presa, desliza sobre ele. A bomba tira a água da base oca e a força por um cano no êmbolo até o cilindro, e assim levanta este. Na parte de baixo do cano há uma válvula acionada por um parafuso de borboleta para deixar a água voltar e descer a carga tão gradualmente quanto se queira."
});
