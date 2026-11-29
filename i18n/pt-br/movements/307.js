M507.tr(307, {
  title: "Escape de três pernas com trava",
  lede: "Um peso tenta girar uma roda com três dentes compridos. Duas pequenas travas no pêndulo se revezam para pegar um dente comprido e segurar a roda parada. Cada vez que uma trava solta, um dente curto perto do cubo dá um pequeno empurrão no pêndulo.",
  alt: "A parte de baixo de um pêndulo, em forma de frasco, com uma abertura comprida atravessada. Na frente dele há uma roda com três dentes compridos e finos. A ponta do dente da esquerda fica sob um pequeno bloco do pêndulo, e um segundo bloco fica na mesma altura à direita. Perto do cubo há três dentes curtos, com um pequeno bloco logo acima e outro logo abaixo.",
  parts: {
    wheel: { name: "Roda de escape", note: "Um peso, que não aparece, tenta girá-la no sentido horário. Ela tem três dentes compridos, que são pegos pelas travas, e três dentes curtos perto do cubo, que fazem o empurrão. Observe o dente vermelho." },
    pallet: { name: "Palhetas", note: "Dois pequenos blocos no pêndulo, um acima do cubo e outro abaixo. Um dente curto empurra um deles cada vez que a roda é solta." },
    stop: { name: "Travas", note: "Dois blocos mais altos no pêndulo, um de cada lado. Eles se revezam para pegar a ponta de um dente comprido e segurar a roda parada." },
    pend: { name: "Pêndulo", note: "Pende de um pino e carrega as travas e as palhetas. O eixo da roda passa pela abertura comprida dele. O comprimento define a rapidez com que balança." }
  },
  controls: { len: { label: "Comprimento do pêndulo", presets: { "350": "Curto", "385": "Médio", "420": "Longo" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "A roda tenta girar no sentido horário. A ponta de um dente comprido é pega por uma trava do pêndulo, e a roda fica parada. A face da trava é parte de um círculo em volta do pino do pêndulo. Assim a trava pode deslizar pela ponta sem mover a roda.",
    "Quando o pêndulo passa pelo meio, a trava escorrega para fora da ponta e a roda fica livre. Um dente curto perto do cubo bate numa palheta e a empurra para o mesmo lado para onde o pêndulo já vai. Esse empurrão mantém o pêndulo balançando. Então o dente curto escapa, e o dente comprido seguinte cai na outra trava. Na oscilação de volta, a outra palheta recebe o empurrão.",
    "O pêndulo marca o ritmo. Um pêndulo longo balança mais devagar, então as batidas ficam mais espaçadas. Experimente Curto, depois Longo, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O alto do pêndulo, o peso, a placa de trás e as medidas foram inventados. O pêndulo aqui é bem mais curto do que um de verdade. Por isso as duas travas ficam inclinadas, onde o desenho as mostra niveladas, e os dentes compridos são curvados para a frente na ponta, para que só as pontas toquem as travas. No desenho os dentes são retos. O peso que gira a roda foi deixado de fora e a força dele é considerada constante. Os dentes deslizam nas travas e nas palhetas sem atrito, e só o pêndulo e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "Uma modificação do anterior, com dentes de parada compridos, D e E. A e B são as palhetas."
});
