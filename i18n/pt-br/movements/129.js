M507.tr(129, {
  title: "Sarilho chinês",
  lede: "Uma corda se enrola na parte grossa de um tambor enquanto se desenrola da parte fina. Uma polia com gancho fica pendurada na laçada de corda entre as duas. O gancho sobe só um pouco a cada volta da manivela, então consegue levantar uma carga muito pesada.",
  alt: "Um tambor com uma metade grossa e uma fina gira entre dois postes. Uma corda vai da metade grossa, desce por baixo de uma polia com gancho e volta para a metade fina.",
  parts: {
    handle: { name: "Manivela", note: "Uma manivela presa na ponta do tambor. Gire-a e o tambor inteiro gira." },
    barrel: { name: "Tambor", note: "Uma metade grossa e uma fina no mesmo eixo, então as duas giram juntas. A corda está enrolada nas duas." },
    rope: { name: "Corda", note: "Uma corda só. Ela se enrola na metade grossa e se desenrola da fina, e a laçada entre elas segura a polia." },
    pulley: { name: "Polia", note: "Uma roda pendurada na laçada. Ela gira devagar porque os dois lados da corda andam em sentidos opostos." },
    block: { name: "Gancho", note: "A armação embaixo da polia, com um gancho para a carga. Observe como ela sobe devagar." }
  },
  controls: { small: { label: "Metade fina do tambor", options: { "27": "Quase tão grossa", "22": "Um pouco mais fina", "18": "Mais fina", "12": "Muito mais fina" } } },
  readouts: { t: "Manivela", h: "Subida do gancho" },
  how: [
    "Gire a manivela. O tambor gira e a corda se enrola na metade grossa. Ao mesmo tempo, ela se desenrola da metade fina. A polia fica pendurada na laçada entre as duas, então é puxada para cima.",
    "A metade grossa recolhe mais corda do que a fina solta. A laçada fica mais curta pela diferença, e esse encurtamento é dividido entre os dois lados dela. Assim, o gancho sobe metade da diferença entre os dois comprimentos de corda a cada volta.",
    "Uma subida pequena a cada volta significa que uma força pequena da mão levanta uma carga grande. Experimente a metade fina Quase tão grossa, depois Muito mais fina, e observe a subida do gancho e o número de voltas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os dois postes, a base, a manivela e as medidas foram inventados. Brown não mostra manivela. As voltas de corda no tambor ficam sempre iguais enquanto ele gira; só os comprimentos de corda que pendem são calculados. A corda fica levemente inclinada do tambor até o meio da polia. As voltas mostradas foram escolhidas para que o gancho fique longe do tambor.",
  values: { " turns": " voltas" },
  text: "Sarilho chinês. Ele reúne os mesmos princípios do parafuso micrométrico 111. O movimento da polia em cada volta do sarilho é igual à metade da diferença entre as circunferências maior e menor do tambor do sarilho."
});
