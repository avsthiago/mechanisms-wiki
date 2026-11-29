M507.tr(369, {
  title: "Pêndulo cicloidal",
  lede: "Um pêndulo cujo cordão se enrola em duas faces curvas enquanto balança. As faces curvam o caminho do peso do pêndulo numa curva chamada cicloide. Assim, todo balanço leva exatamente o mesmo tempo, grande ou pequeno, que é o que um relógio precisa.",
  alt: "Uma barra com duas faces curvas penduradas embaixo dela, uma de cada lado de um cordão. Um peso violeta no cordão balança ao longo de uma curva pontilhada, e o cordão se encosta numa face em cada ponta do balanço. Um pêndulo claro, num cordão reto, balança na frente para comparar.",
  parts: {
    cheeks: { name: "Faces curvas", note: "Duas placas curvas presas sob a barra. As bordas são cortadas em cicloide, a curva que um ponto na borda de uma roda que rola desenha." },
    cord: { name: "Cordão", note: "Pende da barra entre as faces. Quando o peso balança para fora, o cordão se encosta numa face, e a parte que balança fica mais curta." },
    bob: { name: "Peso do pêndulo", note: "O peso. Ele corre ao longo da curva pontilhada, que também é uma cicloide. Observe que ele leva o mesmo tempo em todo balanço." },
    ghost: { name: "Pêndulo comum", note: "Um pêndulo comum do mesmo comprimento, num cordão reto, balançando de um pino na frente. Está aqui para comparar." }
  },
  controls: { amp: { label: "Tamanho do balanço", options: { small: "Pequeno", mid: "Médio", large: "Grande" } } },
  readouts: { cyc: "Balanço cicloidal", circ: "Balanço comum" },
  how: [
    "O peso do pêndulo balança de um lado para o outro. Perto das pontas do balanço, o cordão se encosta numa das faces curvas. Só a parte abaixo da face pode balançar, então o peso sobe mais íngreme do que num cordão comum.",
    "Num pêndulo comum, um balanço grande leva um pouco mais de tempo que um pequeno. As faces consertam isso. Elas fazem o peso correr numa cicloide, e nessa curva a inclinação sempre puxa de volta em proporção à distância do meio. Assim, um balanço largo anda mais rápido na medida certa, e todo balanço leva o mesmo tempo.",
    "As duas leituras medem um balanço completo, de ida e volta. Experimente Pequeno, depois Grande. O tempo da cicloide continua o mesmo. O pêndulo comum fica mais lento e fica para trás do peso do pêndulo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O pino e o pêndulo claro comum na frente foram acrescentados para comparar. A barra aparece sozinha, sem a parede ou a caixa de relógio em que ficaria presa. O tempo de um balanço foi inventado. O ar e o atrito foram deixados de fora, então os balanços nunca se acabam.",
  values: { "timing": "medindo" },
  text: "Superfícies cicloidais, que fazem o pêndulo se mover numa curva cicloidal, tornando as oscilações isócronas, ou de tempos iguais."
});
