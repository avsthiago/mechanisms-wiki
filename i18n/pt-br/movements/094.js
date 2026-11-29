M507.tr(94, {
  title: "Manivela variável",
  lede: "Dois discos giram juntos num mesmo eixo, e um parafuso passa pelos dois. Um disco tem ranhuras que saem do meio. O outro tem uma ranhura em espiral. Gire um disco um pouco em relação ao outro e o parafuso desliza para dentro ou para fora, então a manivela fica mais longa ou mais curta enquanto continua girando.",
  alt: "Dois discos redondos num mesmo eixo, vistos de frente. O disco da frente tem seis raios com uma ranhura em cada um. Pelos vãos você vê um disco atrás, com uma ranhura em espiral escura. Um parafuso vermelho passa por uma ranhura e pela espiral, e uma haste o liga a um cursor numa guia reta.",
  parts: {
    slots: { name: "Disco com ranhuras", note: "O disco da frente. Cada um dos seus seis raios tem uma ranhura que sai do meio. Ele está preso ao eixo. A pequena aba azul na borda mostra como ele gira." },
    spiral: { name: "Disco em espiral", note: "O disco de trás, com uma ranhura em espiral aberta de lado a lado. A aba escura na borda mostra quanto ele girou em relação ao disco da frente." },
    bolt: { name: "Parafuso", note: "Passa por uma ranhura e pela espiral ao mesmo tempo. Observe-o andar ao longo da ranhura enquanto a espiral passa." },
    link: { name: "Haste e cursor", note: "A haste liga o parafuso a um cursor numa guia reta. O cursor mostra o quanto a manivela empurra." }
  },
  controls: { m: { label: "Disco em espiral", options: { auto: "Girando devagar", short: "Parado, manivela curta", mid: "Parado, no meio", long: "Parado, manivela longa" } } },
  readouts: { r: "Raio da manivela", k: "Curso" },
  how: [
    "O parafuso passa por uma ranhura do disco da frente e pela espiral do disco de trás. A ranhura é uma linha reta que sai do meio. A espiral vai se abrindo para fora. O parafuso só pode ficar onde as duas se cruzam.",
    "Aqui o disco de trás gira devagar em relação ao da frente. Observe a aba escura passar pela aba azul. O ponto de cruzamento anda ao longo da ranhura, e o parafuso vai com ele. O parafuso é o pino da manivela, então sua distância do meio é o comprimento da manivela. O cursor anda o dobro dessa distância a cada volta.",
    "Quando os dois discos ficam juntos, a manivela tem um comprimento fixo. Experimente Parado, manivela curta, depois Parado, manivela longa, e compare o curso do cursor."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra apenas os discos e o parafuso. O eixo, o suporte, a haste e o cursor foram inventados para mostrar o que a manivela faz. A espiral dá uma volta aqui, enquanto o desenho mostra mais, para o parafuso sempre encontrar a espiral num só lugar. O giro lento do disco em espiral foi acrescentado para mostrar o ajuste. Não se mostra como os dois discos são presos um ao outro.",
  text: "Manivela variável, dois discos circulares que giram sobre o mesmo centro. Num deles há uma ranhura em espiral; no outro, uma série de ranhuras que partem do centro. Ao girar um desses discos em torno do centro, o parafuso mostrado perto da parte de baixo da figura, que passa pela ranhura em espiral e pelas ranhuras radiais, é obrigado a se mover para o centro dos discos ou para longe dele."
});
