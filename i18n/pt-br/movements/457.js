M507.tr(457, {
  title: "Poço de vara",
  lede: "Uma vara comprida se apoia num suporte, com um peso grande na ponta curta. O balde fica pendurado na ponta comprida e é descido no poço. O peso faz parte da força de levantar, então erguer um balde cheio fica mais fácil.",
  alt: "Uma vara comprida sobe inclinada a partir de um poste de árvore, à esquerda. Uma corda pende da ponta dela e leva um balde sobre um poço redondo. Um bloco de peso pende da ponta curta da vara, à direita.",
  parts: {
    pole: { name: "Vara", note: "Apoia-se no suporte e balança como uma gangorra. A marca vermelha é a ponta da corda. Observe-a subir e descer." },
    weight: { name: "Contrapeso", note: "Pende da ponta curta. Puxa essa ponta para baixo, e assim a ponta do balde sobe." },
    rope: { name: "Corda", note: "Pende da ponta comprida da vara e segura o balde." },
    bucket: { name: "Balde", note: "Desce no poço, enche de água e sobe de novo." }
  },
  controls: { cw: { label: "Contrapeso", options: { none: "Nenhum", half: "Metade da carga", full: "Carga total" } } },
  readouts: { hand: "Mão", fill: "Balde" },
  how: [
    "A vara balança sobre o suporte como uma gangorra. A ponta comprida leva o balde. A ponta curta leva um peso grande. Quando uma ponta desce, a outra sobe.",
    "Um balde cheio pesa cerca de o dobro do peso. Um balde vazio pesa menos que o peso. Então você puxa para baixo para afundar o balde vazio. O peso faz depois metade do trabalho de levantá-lo de volta.",
    "Experimente Nenhum contrapeso, depois Metade da carga, depois Carga total. Observe a leitura da Mão quando o balde está cheio."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A vara, o suporte, o poço, a corda e os pesos do balde e do contrapeso foram inventados. O sobe e desce é movido por um ritmo constante no lugar de uma pessoa. A água é derramada no alto, numa pequena calha.",
  values: { " kg down": " kg para baixo", " kg up": " kg para cima" },
  text: "Modo comum de tirar água de poços de pouca profundidade. O contrapeso equivale a cerca de metade do peso a ser levantado, de modo que o balde tem de ser puxado para baixo quando vazio e é ajudado pelo contrapeso a subir quando cheio."
});
