M507.tr(151, {
  title: "Rosca sem-fim e parafusos de rosca direita e esquerda",
  lede: "Um parafuso pequeno no eixo de cima, chamado rosca sem-fim, gira uma engrenagem, chamada coroa. A coroa fica num eixo comprido com uma rosca enrolada num sentido na metade da esquerda e no sentido contrário na metade da direita. Dois blocos nas roscas se aproximam ou se afastam, devagar e com muita força.",
  alt: "Um eixo comprido e horizontal com uma rosca perto de cada ponta e uma engrenagem alta e fina no meio. Acima da coroa, um parafuso curto num eixo que aponta para você, terminando num disco redondo de manivela. Um bloco fica em cada rosca.",
  parts: {
    worm: { name: "Rosca sem-fim", note: "Um parafuso curto no eixo de cima, que gira a coroa. A ponta redonda dele fica virada para você, com uma listra vermelha para você contar as voltas." },
    wheel: { name: "Coroa da rosca sem-fim", note: "Fica no meio do eixo comprido e é girada pela rosca sem-fim. Observe o dente vermelho andando devagar." },
    screw: { name: "Eixo movido", note: "A rosca da metade da esquerda é enrolada num sentido. A rosca da metade da direita é enrolada no sentido contrário. As listras vermelhas mostram que ele está girando." },
    nuts: { name: "Porcas", note: "Dois blocos violeta, um em cada rosca. Eles não podem girar, então as roscas empurram os blocos ao longo do eixo. Observe como eles se movem." }
  },
  controls: { dir: { label: "Gire a rosca sem-fim para as porcas irem", options: { in: "Juntas", out: "Afastadas" } } },
  readouts: { turns: "Rosca sem-fim", gap: "Distância" },
  speed: { label: "Velocidade da rosca sem-fim", unit: " rpm" },
  how: [
    "Gire a ponta com a manivela do parafuso de cima, a rosca sem-fim. O filete dela empurra os dentes da coroa, um dente a cada volta. Então a coroa gira bem mais devagar que a rosca sem-fim.",
    "A coroa está presa a um eixo comprido, então o eixo gira junto com ela. A metade da esquerda do eixo tem uma rosca enrolada num sentido. A metade da direita tem uma rosca enrolada no sentido contrário. Cada bloco, chamado porca, não pode girar. A rosca o empurra ao longo do eixo. As duas roscas empurram em sentidos opostos, então as porcas se aproximam ou se afastam.",
    "A rosca sem-fim é rápida e as porcas são lentas, então as porcas andam muito pouco a cada volta da rosca sem-fim. Experimente Juntas, depois Afastadas, e observe a distância entre as porcas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A base, os suportes nas pontas do eixo comprido, a placa que segura a rosca sem-fim, o trilho que impede as porcas de girar, o disco da manivela e as medidas foram inventados. A coroa tem dentes retos e simples, como no desenho. As porcas param quando chegam ao fim das roscas. Numa máquina de verdade, a rosca sem-fim travaria ali.",
  values: { " turns": " voltas" },
  text: "Movimento circular contínuo em movimento retilíneo contínuo, mas muito mais lento. A rosca sem-fim do eixo de cima, agindo sobre a roda dentada do eixo roscado, faz com que as roscas direita e esquerda movam as porcas que estão sobre elas, aproximando-as ou afastando-as, conforme o sentido da rotação."
});
