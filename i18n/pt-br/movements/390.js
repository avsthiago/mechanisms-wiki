M507.tr(390, {
  title: "Alavanca, duas correias e catracas",
  lede: "Uma alavanca balança meia roda para lá e para cá. Duas correias redondas levam o balanço para duas polias pequenas. Por duas catracas, os dois sentidos do balanço giram um volante para o mesmo lado, e o balanço vira um giro constante.",
  alt: "Uma alavanca deitada sobre um pivô central, com meia roda pendurada embaixo. Duas correias redondas vão da meia roda até duas polias pequenas no eixo de um grande volante de raios. Uma correia vai reta, a outra se cruza. Uma pequena roda de catraca dentada, com uma lingueta, fica na frente das polias.",
  parts: {
    lever: { name: "Alavanca e meia roda", note: "Balança no pivô, no meio da alavanca. As correias são amarradas nas pontas da meia roda." },
    belts: { name: "Correias redondas", note: "A correia da frente vai reta, então a polia dela gira no mesmo sentido da meia roda. A de trás se cruza, então a polia dela gira no sentido contrário." },
    pulleys: { name: "Polias e linguetas", note: "Duas polias, soltas no eixo, cada uma levando um pequeno gancho, chamado lingueta. Elas só balançam para lá e para cá." },
    shaft: { name: "Volante e catracas", note: "O volante e as duas rodas de catraca dentadas são fixos no eixo. Observe o raio vermelho: ele gira sempre para o mesmo lado." }
  },
  controls: { fly: { label: "Volante", options: { heavy: "Pesado", light: "Leve" } } },
  speed: { label: "Velocidade do balanço", unit: " por min" },
  readouts: { lev: "Alavanca", fw: "Volante", dr: "Empurrando" },
  how: [
    "Empurre uma ponta da alavanca para baixo e a meia roda balança. As correias são amarradas nas pontas dela, então um lado de cada correia é puxado e o outro é solto. As duas polias giram, mas em sentidos opostos, porque uma correia é cruzada.",
    "Cada polia leva uma lingueta que se apoia numa roda de catraca dentada fixa no eixo. Quando a polia gira no sentido horário, a lingueta empurra um dente e gira o eixo. Quando ela volta, a lingueta só desliza sobre os dentes. A cada passada, uma das duas polias está girando no sentido horário, então o eixo é empurrado nos dois sentidos da alavanca.",
    "Entre os empurrões, o volante mantém o eixo girando sozinho. Experimente Pesado, depois Leve, e observe a velocidade do volante. Um leve desacelera entre as passadas; um pesado quase não percebe."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A placa de trás, os pinos do pivô, os tamanhos e o número de dentes da catraca foram inventados. A segunda catraca e a lingueta dela ficam atrás da polia de trás, fora da vista de frente. As correias são cordões redondos aqui e não escorregam. O volante desacelera um pouco pelo atrito entre os empurrões.",
  values: { "front": "frente", "back": "trás", "neither": "nenhuma" },
  text: "Dispositivo para converter movimento oscilante em movimento rotativo. A peça semicircular, A, é presa a uma alavanca que trabalha num ponto de apoio, a, e tem presas a ela as pontas de duas correias, C e D, que passam por duas polias soltas no eixo do volante, B. A correia C é aberta, e a D, cruzada. As polias têm presas a elas linguetas que engatam em duas rodas de catraca fixas no eixo do volante. Uma lingueta atua na sua roda de catraca quando a peça A gira para um lado, e a outra quando a dita peça gira para o outro, e assim se obtém um movimento rotativo contínuo do eixo."
});
