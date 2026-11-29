M507.tr(305, {
  title: "Escape de pino único",
  lede: "A maioria das rodas de escape tem muitos dentes. Esta é um discozinho com um único pino fora do centro. O disco dá meia volta a cada oscilação do pêndulo, e o pino dá um empurrão no pêndulo durante o caminho.",
  alt: "Um pêndulo chato em forma de pera, estreito no alto, onde pende de um pino, e largo mais embaixo. Na parte larga há uma abertura. Dois blocos quadrados ficam na abertura, um no canto de cima à esquerda e outro no canto de baixo à direita. Atrás da abertura há um disquinho com um pino perto da borda, e o pino fica entre os dois blocos. Dois pesos redondos estão presos perto da parte de baixo da placa, e uma haste com um peso pende por baixo.",
  parts: {
    wheel: { name: "Disco e pino", note: "Um peso, que não aparece, tenta girar o discozinho no sentido anti-horário. O pino vermelho sai da face dele, longe do centro. Observe o pino dar meia volta de cada vez." },
    pallets: { name: "Palhetas", note: "Dois blocos presos na abertura do pêndulo. Cada um tem uma face plana, onde o pino descansa, e uma face em pé, onde o pino empurra." },
    pend: { name: "Pêndulo", note: "Uma placa chata que balança no pino do alto e carrega as duas palhetas. O comprimento dela define a rapidez com que balança." }
  },
  controls: { len: { label: "Comprimento do pêndulo", presets: { "350": "Curto", "400": "Médio", "450": "Longo" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "O disco está sempre tentando girar no sentido anti-horário. O pino fica à direita do disco e quer subir, mas é parado sob a face plana da palheta de cima. O pêndulo continua balançando, e a face plana apenas desliza sobre o pino. O disco fica totalmente parado.",
    "Quando o pêndulo balança para a esquerda, a quina da palheta de cima escorrega para fora do pino. O pino fica livre para passar pelo alto do seu círculo. No caminho ele empurra a face em pé da palheta e leva o pêndulo ainda mais para a esquerda. Meia volta depois, o pino está descendo pela esquerda e cai na face plana da palheta de baixo. Na oscilação de volta, essa palheta se afasta, o pino passa por baixo e empurra o pêndulo para a direita.",
    "O pêndulo marca o ritmo, e o disco dá meia volta a cada batida. Um pêndulo longo balança mais devagar, então as batidas ficam mais espaçadas. Experimente Curto, depois Longo, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. O formato das duas palhetas foi deduzido das palavras dele, como blocos simples com uma face plana e uma face em pé. As faces planas são muito levemente curvas, como partes de círculos em volta do pino de cima, para que o pino parado não seja movido. A haste e o peso embaixo da placa, a placa de trás, a base e as medidas foram inventados. As duas peças redondas perto da parte de baixo da placa são tomadas como pesos. O peso que gira o disco foi deixado de fora e a força dele é considerada constante. O pino desliza nas palhetas sem atrito, e só o pêndulo e o disco são um pouco freados.",
  values: { " a min": " por min" },
  text: "Um escape de pêndulo de pino único. A roda de escape é um discozinho com um único pino excêntrico; ela dá meia volta a cada batida do pêndulo, dando o impulso nas faces em pé das palhetas, cujas faces horizontais são de repouso. Ele também pode ser adaptado a relógios de bolso."
});
