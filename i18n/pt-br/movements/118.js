M507.tr(118, {
  title: "Dobrando o curso",
  lede: "Uma engrenagem pequena anda entre duas barras com dentes, chamadas cremalheiras. A de baixo é fixa e a de cima pode deslizar. Quando a engrenagem é empurrada, a cremalheira de cima anda o dobro do centro da engrenagem. Um empurrão curto dá um curso longo.",
  alt: "Uma engrenagem dentada fica entre uma barra dentada comprida em cima e outra mais curta embaixo. Uma haste inclinada vinda da esquerda está ligada ao centro da engrenagem. Na ponta esquerda, uma manivela com um pino balança a haste. Tudo fica encostado numa placa vertical.",
  parts: {
    crank: { name: "Manivela", note: "Um braço que gira num eixo na placa. Seu pino dá voltas num círculo e empurra a haste." },
    rod: { name: "Biela", note: "Uma barra do pino da manivela até o centro da engrenagem. Empurra a engrenagem para lá e para cá ao longo das cremalheiras." },
    pinion: { name: "Engrenagem", note: "A engrenagem pequena. É levada pela biela e rola pela cremalheira fixa, então gira enquanto anda. A faixa vermelha mostra o giro." },
    fixrack: { name: "Cremalheira fixa", note: "A barra dentada de baixo. Nunca se mexe. Faz a engrenagem girar enquanto é empurrada ao longo dela." },
    toprack: { name: "Cremalheira deslizante", note: "A barra dentada de cima. Desliza numa guia e anda o dobro do centro da engrenagem. Observe-a." }
  },
  controls: { throw: { label: "Braço da manivela", options: { "30": "Curto", "60": "Médio", "90": "Longo" } } },
  readouts: { g: "Centro da engrenagem", t: "Cremalheira de cima" },
  how: [
    "A manivela empurra a biela, e a biela leva a engrenagem para lá e para cá. A engrenagem rola pela cremalheira fixa de baixo, então gira enquanto anda. Seus dentes de cima empurram a cremalheira de cima.",
    "Pense no centro da engrenagem andando uma certa distância. O alto de uma engrenagem que rola anda o dobro da velocidade do seu centro. Então a cremalheira de cima anda o dobro do centro da engrenagem, no mesmo sentido. Confira as duas leituras: uma é sempre o dobro da outra.",
    "Experimente Curto, depois Longo. O centro da engrenagem anda mais a cada vez, e a cremalheira de cima sempre anda o dobro disso."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra apenas a haste, a engrenagem e as duas cremalheiras. A manivela, a placa vertical, a tira-guia acima da cremalheira deslizante, a base sob a cremalheira fixa e todas as medidas e números de dentes foram inventados. A escolha do braço da manivela foi acrescentada para mostrar o dobro em cursos diferentes.",
  text: "Um modo de dobrar o comprimento do curso da haste de um pistão, ou o raio de uma manivela. Um pinhão que gira num fuso preso à biela está engrenado com uma cremalheira fixa. Outra cremalheira, levada por uma haste-guia acima e engrenada com o lado oposto do pinhão, fica livre para andar para trás e para a frente. Ora, como a biela comunica ao pinhão o curso completo, ela faria a cremalheira de cima percorrer a mesma distância, se a de baixo fosse igualmente móvel; mas, como esta é fixa, o pinhão é obrigado a girar e, em consequência, a cremalheira de cima percorre o dobro da distância."
});
