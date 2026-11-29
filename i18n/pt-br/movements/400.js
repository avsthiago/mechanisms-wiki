M507.tr(400, {
  title: "Avanço de quatro movimentos",
  lede: "Isso leva o tecido para a frente sob a agulha de uma máquina de costura, um ponto de cada vez. Um pequeno dente sobe, empurra para a frente, desce e volta deslizando. O caminho dele tem forma de caixa e é desenhado em vermelho enquanto ele anda.",
  alt: "Uma barra comprida em forquilha fica na horizontal, acima de um eixo giratório com um came. Uma segunda barra fica dentro da forquilha, articulada na ponta da esquerda, e sai pela direita com pequenos dentes em cima. Uma mola em espiral fica na ponta esquerda da barra em forquilha. Acima dos dentes há uma tira de tecido sobre uma mesa transparente.",
  parts: {
    cam: { name: "Came", note: "Gira com o eixo. Uma parte alta da borda dele levanta a barra de avanço. A face inclinada do lado direito empurra a barra em forquilha para a frente." },
    fork: { name: "Barra em forquilha", note: "Desliza para a esquerda e para a direita em duas guias. O came a empurra para a direita; a mola a empurra de volta." },
    feed: { name: "Barra de avanço", note: "Articulada dentro da forquilha, então desliza junto com ela e também pode se inclinar para cima. Leva o dente de avanço. Observe o dente vermelho." },
    spring: { name: "Mola", note: "É comprimida quando a barra em forquilha vai para a frente. Ela empurra a barra de volta." },
    cloth: { name: "Tecido", note: "Fica sobre a mesa. Os dentes o seguram por baixo enquanto andam para a frente." }
  },
  controls: { st: { label: "Tamanho do ponto", options: { long: "Longo", short: "Curto" } } },
  speed: { label: "Velocidade do eixo" },
  readouts: { fed: "Tecido avançado", st: "Tamanho do ponto" },
  how: [
    "Observe o dente vermelho. Ele sobe, vai para a frente, desce e volta, depois espera. Esses são os quatro movimentos. A linha vermelha mostra o caminho em forma de caixa.",
    "O eixo gira o came. Primeiro uma parte alta da borda do came levanta a barra de avanço, e os dentes sobem pela mesa e seguram o tecido. Depois a face inclinada do lado do came empurra a barra em forquilha para a frente. A barra de avanço vai junto e leva o tecido a um ponto de distância. Então a parte alta passa, e a barra de avanço cai pelo próprio peso. Por fim, a mola empurra a barra em forquilha de volta enquanto os dentes estão abaixo do tecido.",
    "Uma porca na haste perto da mola para a barra em forquilha na volta. Experimente Longo, depois Curto. Com Curto a barra para mais cedo, o came a encontra mais tarde, e cada ponto fica menor."
  ],
  note: "Este modelo foi refeito a partir da descrição e do desenho de Brown. As duas guias da barra em forquilha, os mancais, a base, a mesa e o tecido, a porca de parada e todos os tamanhos e tempos foram inventados. O desenho de Brown mostra o came só de frente, então a forma exata dele é um palpite nosso: uma parte alta na borda para levantar e uma face inclinada na lateral para empurrar.",
  text: "Avanço de quatro movimentos (patente de A. B. Wilson), usado nas máquinas de costura Wheeler & Wilson, Sloat e outras. A barra, A, é em forquilha e tem uma segunda barra, B (que leva o dente ou alimentador), articulada na dita forquilha. A barra, B, é levantada por uma saliência radial do came, C, ao mesmo tempo em que as duas barras são levadas para a frente. Uma mola produz o curso de volta, e a barra, B, cai pelo próprio peso."
});
