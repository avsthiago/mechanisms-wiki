M507.tr(327, {
  title: "Guia de roletes para haste de pistão",
  lede: "Duas rodinhas na cruzeta rolam ao longo de barras retas em vez de deslizar. Elas mantêm a haste do pistão andando reta e esfregam muito menos do que um bloco deslizante. Era usada em máquinas pequenas na França.",
  alt: "Uma biela longa desce de uma manivela até uma barra transversal com uma roda em cada ponta. As rodas rolam entre duas barras em pé. Uma haste de pistão desce da barra transversal. Um volante grande fica atrás.",
  parts: {
    crank: { name: "Volante e manivela", note: "Uma roda pesada num eixo, com um braço curto e um pino na ponta da frente. O peso da roda mantém a manivela girando por igual." },
    rod: { name: "Biela", note: "Uma haste longa do pino da manivela até a cruzeta. Ela se inclina um pouco de um lado para o outro." },
    head: { name: "Cruzeta", note: "Uma barra transversal presa à haste do pistão, com uma roda em cada ponta. Ela só pode subir e descer." },
    rollers: { name: "Roletes", note: "Duas rodas que rolam ao longo das barras-guia. A faixa escura em cada uma mostra que ela gira. Elas giram em sentidos opostos." },
    wrist: { name: "Pino da cruzeta", note: "Prende a biela à cruzeta. Observe-o subir e descer em linha reta." },
    piston: { name: "Haste do pistão e pistão", note: "Desce da cruzeta, passa pela base e entra no cilindro." }
  },
  controls: { r: { label: "Raio da manivela", presets: { "14": "Curto", "24": "Médio", "34": "Longo" } } },
  readouts: { p: "Cruzeta", n: "Roletes giraram", t: "Biela inclina" },
  closed: "Cilindro",
  how: [
    "A cruzeta tem uma roda em cada ponta. As duas rodas correm entre duas barras retas. Enquanto a biela empurra a cruzeta para cima e para baixo, as rodas rolam ao longo das barras.",
    "Uma roda que rola não esfrega. A roda da esquerda rola no lado esquerdo e a roda da direita rola no lado direito, então elas giram em sentidos opostos. A biela se inclina um pouco, e as barras aguentam o empurrão lateral dela.",
    "As rodas dão uma volta cada vez que a cruzeta anda a distância do contorno delas. Experimente um raio curto, depois um longo. Observe as faixas e o número de voltas. Escolha Fechado para ver o cilindro como ele é visto por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra a biela, a cruzeta com os roletes e as barras. O volante é desenhado atrás. A armação, a viga transversal, o mancal, o braço da manivela, o cilindro com a tampa e todas as medidas foram inventados. O cilindro é transparente para que o pistão possa ser visto. Os roletes giram exatamente na rapidez necessária para rolar sem escorregar.",
  values: { " turns": " voltas" },
  text: "Difere do 326 por ter roletes no lugar das corrediças na cruzeta, esses roletes trabalhando contra barras-guia retas, A, A, presas à armação. É usado em máquinas pequenas na França."
});
