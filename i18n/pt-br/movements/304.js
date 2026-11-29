M507.tr(304, {
  title: "Escape de pinos",
  lede: "Esta roda de escape tem um anel de pinos pequenos na face, em vez de dentes. Duas palhetas em dois braços que balançam deixam os pinos passarem um de cada vez. Se um pino estraga, dá para colocar um novo. Um dente quebrado estragaria uma roda dentada inteira.",
  alt: "Uma roda grande com cinco raios e um anel de pinos pequenos saindo do aro. Os pinos da esquerda são meio redondos e os pinos da direita são fatias finas. Acima da borda direita da roda há um cubo redondo num pino. Dois braços planos pendem do cubo, lado a lado, até a borda da roda. Cada braço tem um pequeno bloco atrás da ponta de baixo, e os pinos da roda passam para baixo entre os dois braços. Um pêndulo pende do cubo.",
  parts: {
    wheel: { name: "Roda de pinos", note: "Um peso, que não aparece, tenta girá-la no sentido horário. Os pinos têm dois formatos. Metade é meio redonda e metade é fatia fina. Observe o pino vermelho descer entre os braços." },
    arms: { name: "Braços das palhetas", note: "Dois braços presos a um mesmo cubo que balança no pino do alto. Um pequeno bloco atrás da ponta de cada braço é uma palheta. O braço da direita leva a palheta de cima e o da esquerda a de baixo." },
    pend: { name: "Pêndulo", note: "Preso aos braços das palhetas e balança com eles. O comprimento dele define a rapidez com que eles balançam." }
  },
  controls: { len: { label: "Comprimento do pêndulo", presets: { "220": "Curto", "280": "Médio", "340": "Longo" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "A roda está sempre tentando girar, então os pinos da direita descem. Um pino desce sobre a face de cima da palheta de cima e fica ali parado. A roda não consegue andar.",
    "As palhetas balançam com o pêndulo. A face de cima de cada uma é parte de um círculo desenhado em volta do pino no alto. Assim a palheta pode deslizar sob um pino parado sem empurrar a roda para trás nem deixá-la avançar. Quando a ponta da face sai de baixo do pino, ele desce pela ponta inclinada e empurra a palheta para o lado. Esse empurrão mantém o pêndulo balançando. A roda avança um pouco, até que outro pino caia na palheta de baixo. Na oscilação de volta acontece o mesmo ali.",
    "O pêndulo marca o ritmo. Um pêndulo longo balança mais devagar, então as batidas ficam mais espaçadas e a roda gira mais devagar. Experimente Curto, depois Longo, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. Brown diz apenas que os pinos têm duas formas e que a forma da direita é a melhor. Aqui o lado redondo de cada pino vai na frente. Os pinos da esquerda do desenho dele são meio redondos, e os da direita são fatias finas, que deixam mais espaço para as palhetas. O formato exato das palhetas, o pêndulo, a placa de trás e as medidas foram inventados. As palhetas são pequenos blocos atrás dos braços, então os próprios braços passam na frente dos pinos. O pêndulo fica na frente para poder ser visto. O peso que gira a roda foi deixado de fora e a força dele é considerada constante. Os pinos deslizam nas palhetas sem atrito, e só o pêndulo e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "Escape de pinos, parecido com o escape de pinos mostrado no 292. Os pinos, A e B, da roda de escape têm duas formas diferentes, mas a forma dos da direita é a melhor. Uma vantagem desse tipo de escape é que, se um dos pinos se estraga, pode ser facilmente substituído, ao passo que, se um dente se estraga, a roda inteira fica arruinada."
});
