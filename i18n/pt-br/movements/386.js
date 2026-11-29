M507.tr(386, {
  title: "Escada dobrável de biblioteca",
  lede: "Uma escada cujos degraus são presos por dobradiças às duas laterais. Quando dobrada, os degraus se fecham dentro das laterais e a escada toda vira um poste redondo. Assim é fácil guardá-la.",
  alt: "Uma escada com duas laterais verticais e quatro degraus entre elas. Os degraus se inclinam, a lateral da direita sobe e a escada se dobra num único poste.",
  parts: {
    sides: { name: "Laterais", note: "Dois montantes compridos. Cada um tem um rasgo na face de dentro, fundo o bastante para guardar os degraus dobrados." },
    rounds: { name: "Degraus", note: "Os degraus da escada. Cada um é preso por dobradiça nas duas pontas, uma em cada lateral. Todos têm o mesmo comprimento e ficam paralelos." },
    pivots: { name: "Pinos das dobradiças", note: "Os pinos em que os degraus giram. Observe as cabeças vermelhas quando os degraus tombam." }
  },
  controls: { fold: { label: "Dobra", presets: { "0": "Aberta", "45": "Meio aberta", "100": "Fechada" } } },
  readouts: { gap: "Vão", ang: "Inclinação dos degraus" },
  how: [
    "A escada começa aberta, com os degraus deitados entre as laterais. Depois os degraus tombam, um a um, no mesmo ritmo. A lateral da direita desliza para cima e para dentro, e o vão entre as laterais diminui até elas se encontrarem.",
    "Os quatro degraus têm o mesmo comprimento e são presos à mesma distância um do outro nos dois lados. Então ficam sempre paralelos entre si. Ao tombar, a lateral da direita anda num pequeno círculo: entra e sobe. Quando os degraus ficam em pé, eles se deitam nos rasgos e as laterais se fecham num poste só.",
    "Deslize a barra de dobra de Aberta para Meio aberta e para Fechada. Observe o vão e a inclinação dos degraus nas leituras."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra a escada aberta, meio aberta e fechada, então o modelo passa pelas três. O número de degraus, o espaçamento e o formato dos rasgos foram inventados. As laterais são desenhadas quadradas em vez de meia-cana. O entalhe no alto de cada lateral foi deixado de fora.",
  values: {},
  text: "Escada dobrável de biblioteca. É mostrada aberta, meio aberta e fechada; os degraus são presos por pivôs às laterais, que se encaixam para formar um poste redondo quando fechadas, com os degraus se fechando por dentro."
});
