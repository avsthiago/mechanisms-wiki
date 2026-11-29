M507.tr(144, {
  title: "Tesoura extensível",
  lede: "Tiras de metal se cruzam como tesouras e são unidas por pinos. Quando a ponta da direita é empurrada para dentro e para fora um pouquinho, a ponta da esquerda anda muito mais. Brinquedos de pegar e bombas antigas usavam isso para alcançar longe com um empurrão pequeno.",
  alt: "Um zigue-zague de barras cruzadas unidas por pinos, com um anel em cada ponta e uma haste saindo de cada anel. Um bloco fica sob o cruzamento mais perto da ponta direita e o mantém parado.",
  parts: {
    input: { name: "Haste motora", note: "A haste que você empurra e puxa. Ela anda só um pouquinho." },
    link: { name: "Barras cruzadas", note: "Barras iguais unidas no meio e nas pontas. Elas abrem e fecham como uma tesoura." },
    pin: { name: "Pinos", note: "Cada pino é uma dobradiça. Observe os pinos de cima e de baixo. Eles se afastam e se aproximam quando as barras abrem e fecham." },
    output: { name: "Haste movida", note: "A haste na ponta distante do zigue-zague. Ela anda muito mais que a haste da direita." }
  },
  controls: { n: { label: "Cruzamentos" } },
  readouts: { i: "Haste da direita", o: "Haste da esquerda" },
  how: [
    "Todas as barras têm o mesmo comprimento. Onde duas barras se cruzam, um pino as une no meio. O bloco segura parado o cruzamento mais perto da ponta direita. As duas hastes só podem se afastar dele ou se aproximar.",
    "Quando a haste da direita anda um pouco para fora, cada losango do zigue-zague fica um pouco mais largo. Todos esses alargamentos se somam ao longo da corrente. A haste da esquerda tem mais losangos entre ela e o bloco, então anda mais.",
    "Experimente 3 cruzamentos, depois 5, depois 7. Compare os dois números. A haste da esquerda anda três, cinco ou sete vezes o que anda a da direita."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O bloco, a base dele, as duas camadas de barras, o comprimento das hastes e todas as medidas foram inventados. Brown mostra quatro losangos. Os diferentes números de cruzamentos foram acrescentados para comparar.",
  text: "Um sistema de alavancas cruzadas, chamado \"Tesoura extensível\". Um movimento retilíneo alternado curto da haste da direita dará um movimento semelhante, mas muito maior, à haste da esquerda. É usado com frequência em brinquedos de crianças. Foi aplicado na França a uma máquina para içar embarcações naufragadas; também foi aplicado em bombas de navios, há três quartos de século."
});
