M507.tr(150, {
  title: "Cames de expansão para uma válvula",
  lede: "Quatro cames de tamanhos diferentes ficam lado a lado num eixo que gira. Deslize o conjunto de cames ao longo do eixo e uma came diferente fica sob a alavanca. Uma came maior levanta mais a alavanca, então a haste da válvula anda mais.",
  alt: "Um eixo visto da ponta, com quatro cames redondas, cada uma um pouco maior que a da frente. Uma alavanca comprida se apoia numa came e é segurada na ponta distante por um poste. Uma haste pende do meio da alavanca e desliza numa guia.",
  parts: {
    shaft: { name: "Eixo motor", note: "Ele gira o tempo todo. A marca escura na ponta dele mostra o giro." },
    cams: { name: "Quatro cames", note: "Cada uma é uma placa redonda com um calombo. Os calombos têm tamanhos diferentes. O conjunto todo desliza ao longo do eixo." },
    key: { name: "Chaveta deslizante", note: "Uma tira comprida ao longo do eixo. Ela faz as cames girarem com o eixo, mas deixa que deslizem. Observe-a girar." },
    lever: { name: "Alavanca", note: "Presa por um pino na ponta direita. A ponta esquerda se apoia na came que está alinhada com ela." },
    rod: { name: "Haste da válvula", note: "Pende do meio da alavanca e desliza para cima e para baixo numa guia. Ela move a válvula." }
  },
  controls: { cam: { label: "Came em uso", options: { "0": "A menor", "1": "Pequena", "2": "Grande", "3": "A maior" } } },
  readouts: { lift: "Subida da alavanca", rod: "Curso da haste" },
  how: [
    "O eixo gira. Cada came gira com ele, e cada uma tem um calombo. Quando um calombo chega ao topo, ele empurra a ponta esquerda da alavanca para cima. Quando o calombo passa, a alavanca cai de volta.",
    "A haste da válvula pende do meio da alavanca, então sobe e desce com ela, mas só cerca de metade da distância. Só importa a came que está alinhada com a alavanca. As outras giram ao lado dela sem tocá-la.",
    "Experimente A menor, depois A maior. Observe o conjunto de cames deslizar e depois a alavanca e a haste. Um calombo maior dá um curso mais longo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O número de cames, os tamanhos delas e o formato de cada calombo foram inventados. O poste do pino da alavanca, a guia da haste, a parede de mancal atrás do eixo e a base foram acrescentados para sustentá-lo. Brown desenha a alavanca de lado. Aqui a ponta da alavanca é um pezinho pontudo, e a altura da alavanca é calculada com exatidão a partir da borda da came sob ela. Quando um calombo grande sobe ao lado do pé, ele levanta a alavanca pela barra. A chaveta comprida ao longo do eixo é desenhada para mostrar como as cames deslizam, mas giram com o eixo.",
  text: "Um movimento de válvula para trabalhar com vapor em expansão. A série de cames de percursos variados pode ser movida ao longo do eixo, de modo que qualquer uma possa atuar sobre a alavanca à qual está ligada a haste da válvula. Produz-se um movimento maior ou menor da válvula, conforme uma came de percurso maior ou menor esteja diante da alavanca."
});
