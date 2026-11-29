M507.tr(297, {
  title: "Escape de roda de lanterna",
  lede: "Esta roda de escape tem pinos redondos saindo da face, em vez de dentes. Um braço que balança leva duas barras inclinadas que se revezam para prender um pino. A cada balanço do pêndulo, a roda avança metade da distância entre dois pinos.",
  alt: "Um disco redondo com oito pinos saindo da face, em anel. Acima do lado direito dele, um braço pende de um pino e desce na frente do disco. O braço leva duas barras chatas dispostas como um V aberto deitado: a barra de cima sobe para a direita e a de baixo desce para a direita. Um pêndulo pende do mesmo pino.",
  parts: {
    wheel: { name: "Roda de pinos", note: "Um peso, que não aparece, tenta girá-la sempre no sentido horário. Observe o pino vermelho. Ele desliza pela barra de cima, cai na barra de baixo, desliza por ela e cai." },
    pallets: { name: "Palhetas", note: "Duas barras chatas presas ao braço. A barra de cima prende um pino pela face de cima. A barra de baixo prende o pino depois que ele passou pela ponta da barra de cima." },
    arm: { name: "Braço", note: "Balança no pino do alto e leva as duas palhetas. Ele é mostrado transparente, para você ver os pinos atrás dele." },
    pend: { name: "Pêndulo", note: "Preso ao braço e balança com ele. O comprimento dele define a rapidez com que o braço balança." }
  },
  controls: { len: { label: "Comprimento do pêndulo", presets: { "290": "Curto", "330": "Médio", "370": "Longo" } } },
  readouts: { beat: "Batidas", swing: "Balanço", rec: "Empurrada para trás" },
  how: [
    "O peso tenta girar a roda no sentido horário, então os pinos da direita descem. Um pino desce sobre a face de cima da barra de cima e para. A roda não pode se mover.",
    "O pino aperta a barra inclinada e a empurra para a direita. Quando o pêndulo balança para esse lado, o pino desliza pela barra e sai pela ponta de baixo. Ele cai um trecho curto sobre a barra de baixo. Agora o pino empurra essa barra para a esquerda, e, quando o pêndulo volta, o pino desliza por ela e cai da ponta. Então o pino seguinte pousa na barra de cima. Esses empurrões mantêm o pêndulo balançando. No fim de cada balanço, a barra empurra o pino um pouco para trás antes de soltá-lo. O número de Empurrada para trás mostra quanto.",
    "O pêndulo marca o ritmo. Um pêndulo longo balança mais devagar, então as batidas ficam mais espaçadas. Experimente Curto e depois Longo, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown diz só que um braço leva as duas palhetas, então o funcionamento delas foi deduzido da figura. A seta dele mostra a roda girando para o outro lado, mas, com as barras postas como no desenho, os pinos só conseguem manter um pêndulo andando se a roda girar no sentido horário, e por isso ela gira assim aqui. A ponta de baixo da barra de cima foi cortada mais curta que no desenho, porque como desenhado um pino não consegue passar entre as duas barras. O pêndulo, a placa de trás e os tamanhos foram inventados. O braço é desenhado na frente dos pinos e transparente, onde Brown o mostra como um contorno pontilhado. O peso que gira a roda foi deixado de fora, e a puxada dele é considerada constante. Os pinos deslizam nas barras sem atrito, e só o pêndulo e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "Um escape com roda de lanterna. Um braço, A, leva as duas palhetas, B e C."
});
