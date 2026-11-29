M507.tr(60, {
  title: "Duas velocidades por correias",
  lede: "Duas correias vindas de dois tambores podem girar um eixo em duas velocidades. Uma só barra move as duas correias ao mesmo tempo. Só uma correia move de cada vez, enquanto a outra corre numa polia louca.",
  alt: "Um eixo de cima leva um tambor grande à esquerda e um pequeno à direita. Cada tambor move uma correia que desce até um par de polias num eixo de baixo. Em cada par, a polia de fora é louca e a de dentro é fixa. Uma barra com dois garfos segura as duas correias.",
  parts: {
    drive: { name: "Tambores", note: "Um tambor grande e um pequeno, presos ao eixo de cima e girados por um motor. Eles sempre giram juntos, na mesma velocidade." },
    out: { name: "Eixo de baixo", note: "Leva as duas polias de dentro, que estão presas a ele. A velocidade dele depende de qual correia está na polia fixa." },
    belt: { name: "Correias, garfos e polias loucas", note: "Uma barra com dois garfos move as duas correias ao mesmo tempo. As duas polias de fora são loucas. Uma correia numa delas só a faz girar sozinha." }
  },
  controls: { speed: { label: "Velocidade", options: { slow: "Lenta", fast: "Rápida" } } },
  readouts: { d: "Tambores", l: "Eixo de baixo" },
  how: [
    "O eixo de cima leva um tambor grande e um pequeno. Cada tambor tem a sua própria correia descendo até um par de polias. Em cada par, a polia de fora é louca e a de dentro está presa ao eixo de baixo.",
    "Uma correia faz a borda da polia andar tão depressa quanto a borda do tambor. O tambor pequeno move uma polia grande, então o eixo de baixo gira mais devagar que os tambores. O tambor grande move uma polia do mesmo tamanho, então o eixo de baixo acompanha os tambores.",
    "Para mudar de velocidade, as duas correias andam uma polia para a direita. Uma correia sai da polia fixa enquanto a outra entra, então nunca brigam. Experimente Lenta, depois Rápida, e observe o eixo de baixo."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. Os tamanhos, os mancais e a armação são inventados. Brown não mostra como as correias são movidas. As duas andam do mesmo jeito para mudar de velocidade, então aqui uma barra com dois garfos as move juntas.",
  values: {},
  text: "Para transmitir duas velocidades por meio de correias. Há quatro polias no eixo de baixo, sendo as duas de fora soltas e as duas de dentro fixas. A correia da esquerda é mostrada na sua polia louca, a da direita na sua polia fixa; um movimento lento é, por conseguinte, transmitido ao eixo de baixo. Quando a correia da direita é passada para a sua polia louca, e a da esquerda para a sua polia fixa, um movimento mais rápido é transmitido."
});
