M507.tr(243, {
  title: "Uma correia para dois eixos verticais",
  lede: "Uma correia pega o giro de um eixo deitado e o passa para dois eixos verticais ao mesmo tempo. A correia dá um quarto de volta de torção pelo caminho. Assim, uma máquina pode mover eixos que apontam para direções diferentes a partir de uma só fonte.",
  alt: "Uma placa plana ao fundo leva uma polia grande no meio e uma polia menor de cada lado dela. Uma correia passa pelas três, segue até dois eixos verticais altos, um em cada ponta, e vai reta entre eles.",
  parts: {
    drive: { name: "Polia do meio", note: "Fica no eixo deitado. É ela que move tudo. A correia passa por baixo dela." },
    guide: { name: "Polias-guia", note: "Duas polias pequenas que desviam a correia para ela alcançar as polias verticais. Elas giram ao contrário da polia do meio." },
    upright: { name: "Polias verticais", note: "Uma em cada eixo alto. A correia dá meia volta em cada uma. Observe a faixa de cima girar." },
    belt: { name: "Correia", note: "Uma correia plana sem fim. Ela passa deitada pelas polias verticais e de lado pelas outras. Observe a marca vermelha dar a volta." }
  },
  controls: { mid: { label: "Polia do meio", options: { small: "Pequena", big: "Grande" } } },
  readouts: { mid: "Meio", up: "Eixos verticais", bd: "Velocidade da correia" },
  how: [
    "Gire a polia do meio e a correia anda junto. Ela passa pelas duas polias pequenas, vai até a polia alta da esquerda, segue reta até a polia alta da direita e volta. Os dois eixos altos giram no mesmo sentido.",
    "A correia anda com a mesma velocidade em todo lugar. Uma polia grande gira devagar, e uma polia pequena gira rápido para acompanhar. As polias altas são maiores que a do meio, então giram mais devagar. Onde a correia passa de uma polia deitada para uma vertical, ela se torce um quarto de volta.",
    "Experimente a polia do meio pequena, depois a grande. A correia anda mais devagar na pequena, então os eixos altos também giram mais devagar."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A placa ao fundo, os mancais, os eixos, os tamanhos e a marca vermelha foram inventados. Brown desenha os dois trechos de correia no alto quase um em cima do outro. Aqui um trecho fica na frente e outro atrás, para não se tocarem.",
  values: {},
  text: "Representa um modo de transmitir força de um eixo horizontal para dois verticais por meio de polias e uma correia."
});
