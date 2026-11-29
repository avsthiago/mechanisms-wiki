M507.tr(126, {
  title: "Alavanca angular",
  lede: "Uma corda puxa reto para baixo. Uma alavanca dobrada num canto, chamada alavanca angular, transforma esse puxão num puxão para o lado. É assim que um puxão pode dobrar uma esquina, por exemplo de um pedal até um freio bem longe.",
  alt: "Uma polia no alto, à esquerda, com uma corda passando por cima. A corda da direita desce até uma alavanca dobrada em forma de L. A alavanca gira num pino fixo no canto. A outra ponta dela puxa uma segunda corda para o lado.",
  parts: {
    pulley: { name: "Polia", note: "Ela gira num eixo fixo. A corda passa por cima, então um puxão de um lado levanta o outro lado." },
    rope: { name: "Cordas", note: "Uma corda desce da polia. Outra vai para a direita. As marcas vermelhas mostram quanto cada corda anda." },
    crank: { name: "Alavanca angular", note: "Uma alavanca com dois braços em ângulo reto. Ela gira num pino fixo no canto." },
    pin: { name: "Pinos", note: "O pino fixo no canto e os pinos onde as cordas são amarradas. Observe os de baixo: eles andam em pequenos arcos." }
  },
  controls: { b: { label: "Braço de baixo", options: { "60": "Curto", "97": "Como no desenho", "150": "Longo" } } },
  readouts: { in: "Corda para baixo", out: "Corda para o lado", ang: "Giro da alavanca" },
  how: [
    "O braço de cima da alavanca angular é amarrado à corda que pende da polia. O braço de baixo é amarrado a uma segunda corda que corre para o lado. A alavanca gira num pino fixo no canto.",
    "Quando a corda que pende é puxada para baixo, o braço de cima desce e a alavanca gira. O braço de baixo balança para a direita e puxa a corda lateral. Um braço longo anda mais que um curto, então as duas cordas não andam a mesma distância.",
    "Experimente Curto, depois Longo, e observe os números. Um braço de baixo mais longo puxa a corda lateral mais longe. A corda que pende anda a mesma distância de antes."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O eixo, os postes atrás da polia e do pino da alavanca e a base foram inventados. As cordas são desenhadas grossas e seguem além da borda, como no desenho. Os braços de baixo curto e longo foram acrescentados para comparação.",
  text: "Uma alavanca angular, usada para mudar a direção de qualquer força."
});
