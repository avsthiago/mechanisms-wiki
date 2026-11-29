M507.tr(483, {
  title: "Medidor de gás seco",
  lede: "Este medidor conta o gás sem nenhuma água dentro. O gás enche dois pares de foles de couro, um de cada vez, e empurra as placas deles para lá e para cá. As placas movem uma válvula que manda o gás para o fole seguinte, e cada enchimento é contado.",
  alt: "Uma armação com uma prateleira perto do alto. Abaixo da prateleira, dois foles redondos de couro ficam lado a lado, cada um dividido em dois por uma placa redonda no meio. Hastes na vertical atrás dos foles são balançadas pelas placas. Acima da prateleira, uma válvula redonda fica sob uma pequena ponte, com uma manivela em cima ligada às hastes por elos.",
  parts: {
    bellows: { name: "Foles", note: "Bolsas de couro, duas de cada lado. Cada uma se enche de gás e depois é espremida até esvaziar. O tamanho delas é conhecido." },
    plates: { name: "Placas e hastes na vertical", note: "Cada placa móvel é empurrada para lá e para cá pelo gás. Braços giram um pouco, para cada lado, a haste na vertical que fica atrás dela." },
    links: { name: "Manivela e elos", note: "Elos ligam as duas hastes a uma manivela. Os dois pinos dela ficam a um quarto de volta um do outro, então a manivela nunca emperra. Observe a marca vermelha." },
    valve: { name: "Válvula", note: "Gira junto com a manivela. Deixa o gás entrar nas bolsas que estão enchendo e sair das que estão esvaziando." }
  },
  readouts: { f: "Enchimentos", v: "Gás" },
  speed: { label: "Fluxo de gás", unit: " voltas/min" },
  how: [
    "Cada placa móvel divide seu lado em duas bolsas de couro. A válvula deixa o gás entrar numa bolsa, e o gás empurra a placa. A bolsa do outro lado da placa é espremida, e o gás dela vai para a casa. Depois a válvula troca as duas.",
    "As placas não conseguem girar nada sozinhas, então cada uma balança uma haste na vertical atrás dela. Elos ligados ao alto das duas hastes giram a manivela, e a manivela gira a válvula. Os dois lados se movem com um quarto de volta de diferença, então uma placa está sempre empurrando com força enquanto a outra dá a volta no fim do seu curso.",
    "Cada bolsa guarda uma quantidade conhecida de gás, então todo enchimento conta o mesmo tanto. Mude o fluxo de gás: as placas se movem mais rápido, mas o gás contado em cada enchimento continua o mesmo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A válvula de Brown é uma válvula de gaveta; aqui ela é desenhada como uma válvula redonda que gira, e os seus canais não aparecem. Os braços, os elos, a ponte sobre a válvula, os tamanhos e a quantidade de gás por volta foram inventados. O contador foi deixado de fora; os números na tela fazem o trabalho dele.",
  values: {},
  text: "Medidor de gás seco. Consiste em duas câmaras semelhantes a foles, A, A', que são enchidas alternadamente com gás e descarregadas por uma válvula, B, parecida com a válvula de gaveta de uma máquina a vapor, movida pelas câmaras, A, A'. Sendo conhecida a capacidade das câmaras e sendo registrado por um mecanismo de mostrador o número de vezes que elas são enchidas, a quantidade de gás que passa pelo medidor é indicada nos mostradores."
});
