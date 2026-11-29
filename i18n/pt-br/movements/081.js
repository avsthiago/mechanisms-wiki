M507.tr(81, {
  title: "Engrenagem com dentes em parte e cremalheira com mola",
  lede: "Uma engrenagem com dentes em só uma parte da borda levanta uma haste dentada e depois a solta. Uma mola puxa a haste de volta para baixo, pronta para a próxima subida. Uma volta constante vira uma subida lenta e uma descida rápida.",
  alt: "Uma haste em pé com dentes de engrenagem em parte do comprimento, presa em duas guias. Uma engrenagem à direita tem dentes em só parte da borda. Acima da haste, uma mola em espiral liga a guia de cima a uma placa na ponta de cima da haste.",
  parts: {
    gear: { name: "Engrenagem motora", note: "Uma engrenagem com dentes em só parte da borda, e o resto liso. Observe a faixa vermelha para contar as voltas dela." },
    rod: { name: "Haste dentada", note: "Uma barra reta com dentes, chamada cremalheira. Ela desliza para cima e para baixo em duas guias fixas." },
    spring: { name: "Mola", note: "Presa com ganchos entre a guia de cima e a placa no alto da haste. Ela se estica quando a haste sobe e a puxa de volta para baixo." }
  },
  controls: { k: { label: "Dentes na engrenagem", options: { "3": "3 dentes", "5": "5 dentes", "7": "7 dentes" } } },
  readouts: { h: "Haste", n: "Subidas" },
  how: [
    "A engrenagem gira no sentido horário o tempo todo. Enquanto os dentes dela passam pela haste, eles se encaixam nos dentes da haste e a empurram para cima. A mola de cima se estica quando a haste sobe.",
    "Então o último dente sai da haste. A parte lisa da borda é pequena demais para tocar os dentes da haste, então nada segura a haste no alto. A mola a puxa reto para baixo, até a parada. Ela espera ali até o primeiro dente chegar de novo e cair no mesmo vão de antes.",
    "Quanto mais dentes a engrenagem tem, mais alto a haste vai e menos ela descansa. Experimente 3 dentes, depois 7, e veja até onde a haste sobe."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A mola de Brown empurra a haste para baixo; aqui ela pende da guia de cima e puxa, o que usa as mesmas poucas peças. A placa de trás, as guias, a parada embaixo da haste, os tamanhos e o número de dentes foram inventados. A escolha de 3 ou 5 dentes foi acrescentada para comparar.",
  values: { "lifting": "subindo", "falling": "caindo", "resting": "parada" },
  text: "O movimento retilíneo alternado é dado à haste-cremalheira B pela revolução contínua da engrenagem de dentes retos mutilada A, e a mola em espiral C força a haste de volta à posição original quando os dentes da engrenagem A a deixam."
});
