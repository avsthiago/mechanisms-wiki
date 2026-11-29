M507.tr(143, {
  title: "Rosca sem-fim deslizante e percurso",
  lede: "Um eixo que gira move um parafuso, chamado rosca sem-fim, que gira uma engrenagem, chamada coroa da rosca sem-fim. A coroa e o parafuso andam juntos numa pequena armação. Uma haste da coroa até um poste fixo empurra a armação para lá e para cá. Um giro constante vira um deslizar de vai e vem.",
  alt: "Um eixo longo e nivelado, preso por dois postes, com uma polia na ponta esquerda. Um parafuso curto fica no eixo, acima de uma engrenagem. Uma pequena armação segura os dois e desliza numa barra. Uma haste liga um pino da coroa ao poste da direita.",
  parts: {
    worm: { name: "Eixo motor e rosca sem-fim", note: "A polia gira o eixo longo. A rosca sem-fim desliza por ele, mas é obrigada a girar com ele. Observe as listras vermelhas para ver o eixo girar." },
    wheel: { name: "Coroa da rosca sem-fim", note: "A rosca gira esta roda devagar. Um pino perto da borda segura uma ponta da haste. Observe o dente vermelho." },
    frame: { name: "Armação de percurso", note: "Uma pequena armação que segura a rosca e a coroa. Ela desliza para lá e para cá numa barra da armação fixa." },
    rod: { name: "Biela", note: "Uma haste do pino da coroa até o poste fixo, à direita. Enquanto o pino dá a volta, a haste empurra e puxa a armação. Observe a listra vermelha." }
  },
  controls: { pin: { label: "Pino na coroa", options: { "20": "Perto do meio", "33": "A meio caminho", "45": "Perto da borda" } } },
  speed: { label: "Velocidade do eixo" },
  readouts: { in: "Eixo", wh: "Coroa", sl: "Armação" },
  how: [
    "Gire a polia e o eixo longo gira a rosca. A rosca desliza no eixo, mas não consegue girar sozinha nele, porque uma chaveta no cubo dela se encaixa numa ranhura do eixo. O filete dela empurra os dentes da coroa, um dente a cada volta.",
    "A coroa e a rosca ficam numa pequena armação que desliza numa barra. A coroa tem um pino perto da borda. Uma haste liga esse pino ao poste fixo da direita. Enquanto a coroa gira, o pino dá a volta e a haste empurra e puxa a armação.",
    "A rosca é levada junto com a armação, então fica sempre em compasso com a coroa. Experimente o pino perto do meio, depois perto da borda, e compare quanto a armação desliza."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os postes, a base, a barra, as medidas, o número de dentes e as posições do pino foram inventados. A chaveta e a ranhura não são desenhadas; a rosca simplesmente gira com o eixo. A coroa tem dentes retos simples, como no desenho. Uma coroa de rosca sem-fim de verdade tem dentes inclinados e côncavos.",
  text: "Movimento circular em movimento retilíneo alternado. O movimento é transmitido pela polia, à esquerda, ao eixo da rosca sem-fim. A rosca desliza sobre o eixo, mas é obrigada a girar com ele por meio de uma ranhura cortada no eixo e uma chaveta no cubo da rosca. A rosca é levada por uma pequena armação de percurso, que desliza sobre uma barra horizontal da armação fixa, e a armação de percurso leva também a roda dentada na qual a rosca engrena. Uma ponta de uma biela está presa à armação fixa, à direita, e a outra a um pino preso na roda dentada. Ao girar o eixo da rosca, o movimento rotativo é transmitido pela rosca à roda, que, ao girar, é forçada pela biela a fazer um movimento de percurso alternado."
});
