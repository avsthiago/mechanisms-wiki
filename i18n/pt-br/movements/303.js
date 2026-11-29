M507.tr(303, {
  title: "Escape de pêndulo com repouso",
  lede: "Um peso tenta girar a roda dentada de um relógio. Duas palhetas numa armação que balança deixam passar um dente a cada oscilação do pêndulo. Entre um passo e outro, a roda fica perfeitamente parada e nunca é empurrada para trás. Por isso ele se chama escape de repouso, e por isso marca bem o tempo.",
  alt: "Uma roda com dentes curtos e rombudos em toda a volta e quatro raios. Acima da roda há um pino. Dois braços retos abrem-se para baixo a partir do pino, um para cada lado, como um V de cabeça para baixo. Cada braço termina num pequeno bloco curvo voltado para os dentes. Um pêndulo pende do mesmo pino, descendo pela frente da roda.",
  parts: {
    wheel: { name: "Roda de escape", note: "Um peso, que não aparece, tenta girá-la no sentido horário. Observe o dente vermelho. Ele avança um passo e depois fica totalmente parado." },
    anchor: { name: "Armação das palhetas", note: "Dois braços que pendem do pino no alto e balançam com o pêndulo. O bloco curvo na ponta de cada braço é uma palheta. As duas palhetas se revezam para pegar um dente." },
    pend: { name: "Pêndulo", note: "Preso à armação das palhetas e balança junto com ela. O comprimento dele define a rapidez com que a armação balança." }
  },
  controls: { len: { label: "Comprimento do pêndulo", presets: { "270": "Curto", "310": "Médio", "350": "Longo" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "O peso tenta girar a roda no sentido horário. A ponta de um dente cai na face curva de uma palheta e fica ali parada. A roda não consegue andar.",
    "Cada face de repouso é parte de um círculo desenhado em volta do pino no alto. Na palheta da esquerda é a face de fora, e na palheta da direita é a face de dentro. Assim, quando a armação balança, a face desliza pelo dente sem empurrá-lo para trás nem deixá-lo avançar. A roda fica totalmente parada. Quando a ponta da face se afasta, o dente corre pela pequena ponta inclinada e empurra a palheta para o lado. Esse empurrão mantém o pêndulo balançando. Depois um dente do outro lado cai na outra palheta.",
    "O pêndulo marca o ritmo. Um pêndulo longo balança mais devagar, então as batidas ficam mais espaçadas. Experimente Curto, depois Longo, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. A placa de trás, a base, o peso do pêndulo e as medidas foram inventados. Os dentes são cunhas com uma ponta plana estreita, onde Brown desenhou pinos quadrados, e as palhetas são mais finas, para que uma palheta tenha espaço para entrar entre dois dentes. Brown desenha o pêndulo duas vezes, pendendo reto e inclinado para um lado. Aqui é um pêndulo só, que balança. Ele fica na frente para poder ser visto. O peso que gira a roda foi deixado de fora e a força dele é considerada constante. Os dentes deslizam nas palhetas sem atrito, e só o pêndulo e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "Um escape de pêndulo com repouso. A face de dentro da palheta, E, e a face de fora de D são concêntricas com o eixo em que as palhetas oscilam e, portanto, não há recuo."
});
