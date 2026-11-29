M507.tr(11, {
  title: "Correia para um eixo em ângulo reto, sem polias-guia",
  lede: "Uma correia leva o giro de um eixo deitado para outro que o cruza em ângulo reto. A correia simplesmente dá um quarto de torção em cada lado, então não precisa de polias-guia. O problema é que só funciona num sentido.",
  alt: "Um tambor largo num eixo na horizontal no alto, e uma polia com raios abaixo e à direita, cujo eixo aponta para você. Uma correia plana vai reta entre eles, dando um quarto de torção em cada lado.",
  parts: {
    drive: { name: "Tambor de cima", note: "Um tambor largo no eixo de cima, que vai da esquerda para a direita. Ele gira o tempo todo e puxa a correia. Observe a faixa escura na ponta dele." },
    driven: { name: "Polia de baixo", note: "Uma polia com raios num eixo que aponta direto para você. Ela fica à direita do tambor e na frente dele. Observe o raio escuro dela." },
    belt: { name: "Correia", note: "Uma tira de couro fechada em volta. Cada trecho dá um quarto de torção entre as polias. Observe a marca vermelha dar a volta." }
  },
  controls: { dir: { label: "Girar o tambor", options: { "1": "Para a frente", "-1": "Para trás" } } },
  readouts: { in: "Tambor", out: "Polia de baixo", belt: "Correia" },
  how: [
    "O tambor puxa a correia pela frente dele para baixo. A correia vai até o lado direito da polia de baixo e passa por baixo dela. Depois sobe reta e volta até a parte de trás do tambor.",
    "Uma correia só fica numa polia se chegar reta, alinhada com o meio da borda. Aqui, cada trecho sai de uma polia exatamente alinhado com o meio da outra. É por isso que a polia de baixo fica de lado e na frente. Cada trecho dá um quarto de torção no caminho.",
    "Experimente para a frente, depois para trás. Para trás, cada trecho chega inclinado, então a correia se arrasta de lado pelas bordas e cai. Volte antes que ela caia e veja a correia voltar para o meio. Escolha para a frente para recolocar uma correia que caiu."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os tamanhos, a distância entre os eixos e a armação foram inventados. Brown não diz qual polia move; aqui é o tambor. A rapidez com que a correia se arrasta de lado é calculada a partir de onde cada trecho chega, como se a correia nunca deslizasse de lado numa borda. Uma correia de verdade desliza um pouco, então pode sair mais devagar.",
  values: { "off": "fora", "sliding": "deslizando", "on": "no lugar" },
  text: "Outro método de obter o mesmo resultado da 3, sem polias-guia."
});
