M507.tr(83, {
  title: "Arcos dentados num eixo oscilante",
  lede: "Uma haste desliza para a frente e para trás e balança um eixo. Dois arcos dentados no eixo se revezam para empurrar uma roda dentada deitada. Assim, a roda gira sempre para um lado, com só pequenas pausas.",
  alt: "Uma roda deitada, com um anel de dentes inclinados na face de cima. Acima dela, um eixo vai da frente para trás. Um arco dentado pende do eixo na frente da roda e outro atrás. Uma alavanca curta sobe da ponta da frente do eixo, e uma haste inclinada a liga a uma guia à direita.",
  parts: {
    rod: { name: "Haste deslizante", note: "Desliza para lá e para cá por uma guia que pode inclinar num pino. Ela balança a alavanca na frente do eixo." },
    wheel: { name: "Roda de catraca", note: "Uma roda deitada com dentes inclinados na face de cima, chamada catraca. Observe a faixa vermelha: ela só gira para um lado." },
    arcs: { name: "Arcos dentados", note: "Dois arcos com dentes inclinados, um sobre a frente da roda e outro sobre a parte de trás. Os dentes deles se inclinam em sentidos opostos. O que está empurrando fica vermelho." },
    shaft: { name: "Eixo oscilante", note: "Balança para lá e para cá, levando a alavanca e um suporte para cada arco. Cada arco pode deslizar para cima e para baixo no suporte dele." },
    springs: { name: "Molas", note: "Pressionam cada arco para baixo contra a roda. Deixam um arco subir quando ele desliza de volta sobre os dentes." }
  },
  controls: { stroke: { label: "Curso da haste", presets: { "2": "Mínimo", "8": "Curto", "26": "Longo" } } },
  speed: { label: "Velocidade da haste", unit: " por min" },
  readouts: { in: "Haste", out: "Roda" },
  how: [
    "A haste desliza e balança o eixo para lá e para cá. Os dois arcos balançam com ele, então os dentes mais baixos deles se movem para a esquerda e para a direita sobre a roda. O arco da frente fica sobre a borda da frente da roda, e o de trás sobre a borda de trás.",
    "Quando os arcos balançam para a direita, os dentes do arco da frente pegam os dentes da roda e empurram a borda da frente para a direita. Quando balançam para a esquerda, o arco de trás pega e empurra a borda de trás para a esquerda. Os dois empurrões giram a roda para o mesmo lado. O arco que não está empurrando sobe pelos dentes inclinados, e as molas o pressionam para baixo de novo.",
    "Observe qual arco fica vermelho, e veja o outro levantar. Experimente Mínimo. Os arcos balançam menos que um dente, então nunca pegam um dente novo e a roda para. Depois experimente Curto e Longo, e compare o quanto a roda gira."
  ],
  note: "Este modelo foi refeito a partir da descrição e do desenho de Brown. Brown desenha só o arco da frente; o de trás foi acrescentado como ele descreve. A armação sobre a roda, a guia da haste, os suportes que deixam cada arco subir, as molas, o número de dentes e todos os tamanhos foram inventados. Um arco balança em círculo enquanto os dentes da roda ficam deitados, então os dois conjuntos de dentes não podem se encaixar perfeitamente. Os dentes do arco foram feitos um pouco mais estreitos, um pouco mais curtos e mais afastados, para cada arco descer bem fundo entre os dentes antes de empurrar. Uma roda de verdade ainda giraria um pouco entre os empurrões. Aqui ela para na hora.",
  values: { " turns": " voltas" },
  text: "Um movimento rotativo quase contínuo é dado à roda D por dois arcos de dentes de catraca, C, um operando de cada lado da roda de catraca D. Esses arcos (dos quais só um é mostrado) são fixos no mesmo eixo oscilante B e têm os dentes dispostos em sentidos opostos. O eixo oscilante é movido dando-se um movimento retilíneo alternado à haste A. Os arcos devem ter molas aplicadas a eles, para que cada um possa subir e permitir que seus dentes deslizem sobre os da roda ao se mover para um lado."
});
