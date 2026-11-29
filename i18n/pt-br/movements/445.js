M507.tr(445, {
  title: "Coluna de água oscilante",
  lede: "A água cai de um tubo pequeno numa placa redonda dentro de um tubo mais largo. Nada nele se mexe, mas a água bate sozinha. Cada batida empurra a água do tubo pequeno acima do reservatório de onde ela veio.",
  alt: "Desenho em corte. Um canal da esquerda termina num tubo pequeno na vertical com um buraco redondo no piso. Um jato cai do buraco num tubo mais largo embaixo. Ele se espalha sobre uma placa redonda num pé e escorre pela borda em toda a volta, para uma poça que sai pela direita.",
  parts: {
    upper: { name: "Canal e tubo de cima", note: "Traz a água do reservatório. O tubo pequeno no fim dele tem um buraco redondo no piso." },
    lower: { name: "Tubo de baixo", note: "Um tubo mais largo com um buraco no topo, debaixo do buraco de cima. A água sai dele embaixo, à direita." },
    plate: { name: "Placa redonda", note: "Fica sob o jato que cai. A água se junta nela num cone, até o cone chegar ao buraco de cima. A mancha vermelha marca a borda dela." }
  },
  controls: { sup: { label: "Água fornecida", options: { low: "Pouca", medium: "Média", high: "Muita" } } },
  speed: { label: "Velocidade do tempo" },
  closed: "Tubos",
  readouts: { col: "Coluna", cone: "Cone", cyc: "Batidas" },
  how: [
    "A água corre pelo canal e cai pelo buraco do tubo pequeno. Cai na placa redonda e se espalha como um guarda-chuva. Escorre pela borda em toda a volta para a poça embaixo.",
    "A água que cai vai se juntando devagar na placa, num cone. O cone cresce alto e estreito até chegar ao buraco e o tampar. A água no canal comprido ainda está em movimento, então se amontoa no tubo pequeno, mais alto que o reservatório. Depois o peso dela rompe o cone, o jato cai de novo e uma nova batida começa.",
    "Observe o indicador da Coluna passar de zero cada vez que o buraco é tampado. Experimente pouca água, depois muita, e compare as batidas. Escolha Fechado para ver os tubos como eles são por fora."
  ],
  note: "Este modelo foi refeito a partir dos desenhos e da descrição de Brown. Os tubos são desenhados quadrados e cortados ao meio, e o pé sob a placa foi inventado. A rapidez com que o cone cresce e quanto ele consegue segurar antes de romper foram escolhidos para a batida funcionar; Brown não dá números. A subida e a descida da água no canal são calculadas a partir do peso e da velocidade dela. O formato do cone e o respingo no alto do tubo pequeno são desenhados para parecer com as figuras de Brown.",
  values: { " a min": " por min" },
  text: "Coluna oscilante de D'Ectol, para elevar uma parte de uma dada queda de água acima do nível do reservatório ou da carga, por meio de uma máquina cujas partes são todas absolutamente fixas. Consiste num tubo de cima, menor, que é constantemente alimentado com água, e num tubo de baixo, maior, provido de uma placa circular embaixo, concêntrica com o orifício que recebe o jato do tubo de cima. Deixando-se a água descer como mostra a 445, ela se forma aos poucos num cone na placa circular, como mostra a 446, cone que penetra no tubo menor de modo a deter o fluxo de água para baixo; e, continuando a alimentação regular por cima, a coluna no tubo de cima sobe até o cone da placa circular ceder. Esta ação se renova periodicamente e é regulada pela alimentação de água."
});
