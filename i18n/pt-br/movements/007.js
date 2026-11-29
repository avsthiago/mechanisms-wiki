M507.tr(7, {
  title: "Engrenagem para ligar, desligar e inverter",
  lede: "Uma só correia pode girar um eixo vertical para um lado, para o outro, ou não girar nada. Basta deslizar a correia para o lado, para outra polia. O motor lá em cima nunca precisa parar nem mudar de sentido.",
  alt: "Uma polia larga no alto move, por uma correia, três polias estreitas num eixo horizontal. Um eixo fino gira dentro de um eixo oco. Duas engrenagens cônicas nesses eixos ficam de frente uma para a outra e as duas engrenam com uma terceira, num eixo vertical. Um garfo segura a correia.",
  parts: {
    drive: { name: "Polia motora", note: "Uma polia larga no eixo de cima, girada por um motor. Ela sempre gira para o mesmo lado. É larga o bastante para a correia em qualquer posição." },
    hollow: { name: "Eixo oco", note: "Um tubo com a polia da esquerda presa numa ponta e a engrenagem cônica da direita na outra. A faixa escura mostra que ele gira." },
    out: { name: "Eixo vertical", note: "Girado pela engrenagem cônica de cima, que fica entre as duas de baixo. Observe o ponteiro vermelho para ver para que lado ele gira." },
    belt: { name: "Correia e garfo", note: "A correia leva o giro para baixo, até uma das três polias estreitas. O garfo a desliza para o lado, de uma polia para a seguinte." },
    loose: { name: "Polia louca", note: "A polia do meio. Ela não é presa ao eixo dela. Com a correia nela, ela só gira sozinha." },
    inner: { name: "Eixo interno", note: "Passa por dentro do tubo e sai pelas duas pontas. A polia da direita é presa a uma ponta e a engrenagem cônica da esquerda à outra." }
  },
  controls: { belt: { label: "Posição da correia", options: { fwd: "Para a frente", loose: "Solta", rev: "Marcha a ré" } } },
  readouts: { b: "Oco", a: "Interno", c: "Vertical" },
  how: [
    "Três polias estreitas ficam lado a lado sob a correia. Só a que está sob a correia é puxada. O garfo desliza a correia de uma polia para a seguinte, enquanto a polia de cima continua girando para o mesmo lado.",
    "A polia da esquerda é presa a um tubo oco, que leva uma engrenagem cônica. A polia da direita é presa a um eixo fino que passa por dentro do tubo e leva uma segunda engrenagem cônica na outra ponta. Essas duas engrenagens ficam de frente uma para a outra, dos dois lados da engrenagem de cima. Assim, uma gira o eixo vertical para um lado, e a outra o gira para o outro.",
    "A polia do meio é louca, então gira sozinha e nada mais se mexe. Experimente para a frente, depois solta, depois marcha a ré, e observe o ponteiro vermelho. Um sinal de menos quer dizer que o eixo gira ao contrário da correia. O eixo interno e o eixo oco sempre giram para lados opostos."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. Os tamanhos, o número de dentes e a armação foram inventados. Brown não mostra como a correia é movida, então o garfo deslizante foi acrescentado. Ele não diz em que a polia do meio gira; aqui ela é solta sobre o eixo oco.",
  text: "Um método de ligar, desligar e inverter o eixo vertical à esquerda. A correia aparece sobre a do meio das três polias dos eixos inferiores, a, b, e essa polia é solta, e por isso nenhum movimento é transmitido aos referidos eixos. Quando a correia é deslocada para a polia da esquerda, que é fixa ao eixo oco, b, que leva a engrenagem cônica, B, o movimento é transmitido num sentido ao eixo vertical; e ao ser deslocada para a polia da direita, o movimento é transmitido pela engrenagem, A, fixa ao eixo, a, que corre dentro de b, e o sentido do eixo vertical se inverte."
});
