M507.tr(166, {
  title: "Manivela e haste com ranhura",
  lede: "Um disco gira um pino em círculo. O pino fica numa ranhura comprida na ponta de uma haste. A haste puxa um molde para lá e para cá, mas no fim de cada ida e volta o pino desliza pela ranhura e o molde espera. Uma prensa de tijolos usa isso para dar tempo de o barro cair dentro.",
  alt: "Um disco redondo e grande com um pino vermelho perto da borda. Uma haste chata atravessa o disco, com uma laçada arredondada e com ranhura em volta do pino, e segue para a direita até um molde verde numa mesa.",
  parts: {
    disc: { name: "Disco da manivela e eixo", note: "Um disco redondo num eixo. Ele leva o pino, então o pino anda num círculo quando o disco gira." },
    pin: { name: "Pino da manivela", note: "O pino vermelho fixo no disco. Observe-o deslizar pela ranhura no fim de cada ida e volta." },
    rod: { name: "Haste com ranhura", note: "Uma haste com uma ranhura comprida na ponta. O pino só a puxa ou empurra quando chega a uma ponta da ranhura. No meio tempo, a haste espera." },
    mould: { name: "Molde de tijolo", note: "O bloco na ponta de longe da haste. Ele desliza numa mesa e fica parado no fim de cada ida e volta." }
  },
  controls: { w: { label: "Comprimento da ranhura", options: { 10: "Curta", 23: "Como no desenho", 45: "Longa" } } },
  readouts: { x: "Posição do molde", s: "Movimento" },
  how: [
    "O disco gira e o pino vermelho anda num círculo. A haste tem uma ranhura comprida na ponta, e o pino fica nela. A outra ponta da haste é presa por um pino a um molde que desliza numa mesa.",
    "Perto do meio do percurso, o pino pressiona uma ponta da ranhura e arrasta a haste e o molde. Perto de cada ponta do percurso, o pino se move mais de lado do que para a frente, então só desliza pela ranhura e o molde fica parado. Numa prensa de tijolos, o molde espera numa ponta enquanto o barro cai, e na outra enquanto o tijolo é tirado.",
    "Experimente Curta, depois Longa. Uma ranhura curta dá um percurso longo e descansos curtos. Uma ranhura longa dá um percurso curto e descansos longos. Observe a leitura do movimento mudar entre Em movimento e Parado."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A mesa, o molde, a placa atrás do disco e todas as medidas foram inventados. As ranhuras curta e longa foram acrescentadas para comparação.",
  values: { "Moving": "Em movimento", "Resting": "Parado" },
  text: "A rotação do disco que leva o pino da manivela dá um movimento de vaivém à biela, e a ranhura permite que a haste fique em repouso no fim de cada curso; foi usado numa prensa de tijolos, em que a biela puxa um molde para trás e para a frente e permite que ele descanse no fim de cada curso, para que o barro possa ser depositado nele e o tijolo retirado."
});
