M507.tr(466, {
  title: "Prensa hidráulica",
  lede: "Uma pequena bomba manual empurra água sob um êmbolo largo e pesado, chamado cilindro de prensa. Ele sobe e espreme um fardo contra o topo da armação. Um empurrão leve na alavanca da bomba vira um empurrão enorme no fardo.",
  alt: "Uma prensa cortada ao meio. À esquerda, um êmbolo largo fica num cilindro grosso cheio de água e levanta uma placa que espreme um fardo sob uma pesada viga de cima. À direita, uma bomba manual fica num tanque de água, com um cano que vai até o fundo do cilindro da prensa.",
  parts: {
    pump: { name: "Alavanca e êmbolo da bomba", note: "A alavanca move um êmbolo fino para cima e para baixo na bomba. Cada empurrão para baixo manda um pouco de água para a prensa." },
    ram: { name: "Êmbolo e placa", note: "Um êmbolo largo e maciço com uma placa em cima. A água o empurra por baixo, e ele levanta o fardo." },
    valve: { name: "Válvulas", note: "Duas pequenas bolas que deixam a água passar só num sentido. Veja-as levantar em turnos: a de baixo quando o êmbolo sobe, a do cano quando ele desce." },
    frame: { name: "Cilindros e armação", note: "O cilindro da prensa, as colunas e a viga de cima, e o corpo da bomba. Ficam parados e aguentam o empurrão." },
    bale: { name: "Fardo", note: "Pano ou algodão sendo espremido entre a placa e a viga de cima." }
  },
  controls: { rd: { label: "Largura do êmbolo", presets: { "24": "Pequena", "36": "Como no desenho", "60": "Grande" } } },
  closed: "Cilindros",
  readouts: { gn: "Empurrão feito", nk: "Golpes", up: "Êmbolo levantado" },
  how: [
    "Observe a bomba. Quando o êmbolo sobe, a bola de baixo levanta e a água sobe do tanque. Quando ele desce, essa bola fecha, a bola do cano levanta e a água é empurrada pelo cano até debaixo do êmbolo grande.",
    "A água não se deixa comprimir em menos espaço, e empurra com a mesma força cada pedaço de superfície que toca. O êmbolo grande tem muito mais superfície que o êmbolo da bomba, então recebe um empurrão muito maior. O exemplo de Brown: um êmbolo 30 vezes mais largo que o da bomba tem 900 vezes a área e empurra 900 vezes mais forte. O preço é a distância. O êmbolo grande sobe só um pouquinho a cada golpe.",
    "Experimente um êmbolo pequeno, depois um grande. Veja quanto mais forte o grande empurra, e quantos golpes a mais ele precisa para subir a mesma distância. Escolha Fechados para ver a prensa como ela é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A prensa e a bomba são cortadas ao meio. A água é mostrada em azul claro, e os pontos em movimento mostram o seu fluxo. A guia do topo do êmbolo da bomba foi deixada de fora. Quando o fardo está totalmente espremido, uma torneira no cano abre e deixa a água voltar ao tanque para o êmbolo afundar; Brown não mostra essa torneira. Todos os tamanhos foram inventados, e o empurrão é calculado só pelas áreas, sem atrito nas peças.",
  values: { "Letting down": "Descendo", " cm": " cm" },
  text: "Prensa hidráulica. A água, forçada pela bomba através do cano pequeno até o cilindro do êmbolo e sob o êmbolo maciço, empurra o êmbolo para cima. A quantidade de força obtida é proporcional às áreas relativas, ou aos quadrados dos diâmetros, do êmbolo da bomba e do êmbolo da prensa. Suponha, por exemplo, que o êmbolo da bomba tenha uma polegada de diâmetro e o da prensa trinta polegadas; a pressão para cima recebida pelo êmbolo da prensa seria 900 vezes a pressão para baixo do êmbolo da bomba."
});
