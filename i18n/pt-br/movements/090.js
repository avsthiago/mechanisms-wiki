M507.tr(90, {
  title: "Excêntrico com garfo",
  lede: "Um disco redondo é fixo num eixo, mas fora do centro dele. Isso se chama excêntrico. Ele gira dentro de uma armação comprida e plana, chamada garfo, e a empurra de um lado para o outro. As hastes do garfo deslizam em guias retas e nunca se inclinam.",
  alt: "Um disco redondo num eixo, fora do centro, dentro de uma armação oval alta. Uma haste reta sai de cada lado da armação e desliza por uma guia fixa.",
  parts: {
    disc: { name: "Disco excêntrico", note: "Um disco redondo fixo no eixo, longe do centro dele. O pino vermelho marca o centro do disco. Observe-o dar voltas em torno do eixo." },
    yoke: { name: "Garfo", note: "Uma armação alta cujos lados internos retos encostam justo no disco. O disco pode deslizar para cima e para baixo dentro dela, mas empurra o garfo para a esquerda e para a direita." },
    rods: { name: "Hastes", note: "Fixas no garfo, uma de cada lado. Elas deslizam por guias fixas, então se movem em linha reta." }
  },
  controls: { e: { label: "Deslocamento do disco", options: { "14": "Pequeno", "28": "Como no desenho", "38": "Grande" } } },
  readouts: { x: "Curso da haste" },
  how: [
    "O eixo gira, e o disco gira com ele. O disco não está centrado no eixo, então o centro dele dá voltas num círculo pequeno. Observe o pino vermelho.",
    "Os lados internos do garfo são retos e em pé. Quando o centro do disco sobe ou desce, o disco só desliza ao longo deles. Quando se move para a esquerda ou para a direita, ele empurra o garfo junto. Assim, o garfo e as hastes vão só para a esquerda e para a direita, e as hastes nunca se inclinam.",
    "As hastes andam o dobro da distância entre o centro do disco e o eixo. Experimente Pequeno, depois Grande, e veja o curso mudar."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. As guias das hastes, o mancal atrás do eixo, a base e os tamanhos foram inventados. O garfo é feito alto o bastante para o maior deslocamento. Os outros deslocamentos foram acrescentados para comparar.",
  text: "Uma modificação do anterior; um garfo alongado é posto no lugar do anel circular, para evitar a necessidade de qualquer movimento oscilante da haste, que trabalha em guias fixas."
});
