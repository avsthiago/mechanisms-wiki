M507.tr(109, {
  title: "Corte de rosca com parafuso-guia",
  lede: "Um parafuso-guia comprido puxa um pequeno carrinho de forma constante pela armação. O carrinho segura uma ferramenta que risca uma rosca numa haste que gira ao lado. As engrenagens embaixo decidem a distância entre as roscas novas.",
  alt: "Dois parafusos verticais entre uma barra de cima e uma base larga. O da esquerda é um parafuso-guia grosso com um pequeno bloco. Um braço do bloco leva uma ferramenta vermelha até a haste da direita, que tem uma rosca espiral escura acima da ferramenta. Engrenagens embaixo ligam os dois.",
  parts: {
    guide: { name: "Parafuso-guia", note: "Um parafuso comprido e grosso. Ele gira a engrenagem no seu pé e puxa o carrinho enquanto gira." },
    blank: { name: "Haste a ser cortada", note: "Uma haste lisa, girada pela segunda engrenagem. A espiral escura nela é a rosca que a ferramenta já fez." },
    carriage: { name: "Carrinho", note: "Um bloco com um dente que encaixa no parafuso-guia. Ele não consegue girar, então desliza enquanto o parafuso gira. Seu braço leva a ferramenta até a haste." },
    cutter: { name: "Ferramenta de corte", note: "Uma ferramenta afiada encostada na haste. Observe-a: ela anda em velocidade constante e desenha a rosca atrás de si." }
  },
  controls: { wheels: { label: "Engrenagens de troca", options: { fine: "Engrenagem pequena na haste", same: "Mesmo tamanho", coarse: "Engrenagem grande na haste" } } },
  speed: { label: "Parafuso-guia" },
  readouts: { turns: "Haste", pitch: "Rosca" },
  values: { " turns": " voltas" },
  how: [
    "O parafuso-guia gira, e um dente no carrinho fica na sua rosca. O carrinho não consegue girar, então é puxado ao longo do parafuso. Seu braço leva a ferramenta para baixo, ao lado da haste, em velocidade constante.",
    "Duas engrenagens no pé fazem a haste girar com o parafuso. Enquanto a haste gira, a ferramenta anda ao longo dela, então a ferramenta desenha uma espiral. A distância que a ferramenta anda em uma volta da haste é o espaço entre as roscas. Quando a ferramenta chega ao fim, ela é puxada de volta e uma nova haste começa.",
    "Uma engrenagem grande na haste a faz girar devagar, então a ferramenta anda muito a cada volta e as roscas ficam bem afastadas. Uma engrenagem pequena faz o oposto. Experimente as três escolhas e compare as espirais escuras."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A barra de cima, a base, a haste-guia que impede o carrinho de girar, o dente, as medidas e o número de dentes das engrenagens foram inventados. Brown desenha as duas engrenagens como uma só, larga. Aqui elas se encontram direto, então a rosca nova gira no sentido oposto ao da rosca da guia; as máquinas de verdade acrescentam uma terceira engrenagem para corrigir isso. A ferramenta é puxada de volta e o carrinho é recolhido para começar uma nova haste, o que Brown não mostra. A escolha das engrenagens foi acrescentada para mostrar o que ela muda.",
  text: "A rotação do parafuso do lado esquerdo produz um movimento retilíneo uniforme de uma ferramenta que corta outra rosca de parafuso. O passo do parafuso a ser cortado pode ser variado trocando-se os tamanhos das rodas na ponta da armação."
});
