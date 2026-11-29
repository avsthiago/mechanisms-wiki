M507.tr(376, {
  title: "Roda de pisar movida por cavalo",
  lede: "Um cavalo anda dentro de uma roda grande, como um hamster na roda dele, mas nunca sai do lugar. O peso dele gira a roda, e a roda gira um eixo que pode mover uma máquina.",
  alt: "Uma grande roda de madeira vista de frente, com uma treliça de barras cruzadas. Dentro, um cavalo anda subindo o piso no lado esquerdo enquanto a roda gira sob os pés dele. Um eixo vai do meio da roda até uma engrenagem atrás.",
  parts: {
    horse: { name: "Cavalo", note: "Anda subindo o piso de um lado da roda. O peso dele é o que gira a roda." },
    wheel: { name: "Roda de pisar", note: "Um tambor com piso de madeira por dentro. A listra vermelha no piso deixa você ver a rapidez com que ele gira." },
    shaft: { name: "Eixo", note: "Gira com a roda. A engrenagem na ponta dele pode mover uma bomba, um moinho ou uma serra." }
  },
  controls: { pos: { label: "Onde o cavalo fica", presets: { "15": "Embaixo", "40": "No meio da subida", "60": "Bem no alto" } } },
  speed: { label: "Velocidade da roda" },
  readouts: { w: "Roda", v: "Passo do cavalo", t: "Força de giro" },
  how: [
    "O cavalo anda subindo o piso inclinado, no lado esquerdo da roda. Cada passo empurra o piso para trás e para baixo, então a roda gira e o cavalo fica mais ou menos no mesmo lugar. Observe a listra vermelha do piso dar a volta.",
    "A força de giro vem do peso do cavalo. Bem embaixo da roda, o peso empurra reto para baixo e não gira nada. Quanto mais alto no lado o cavalo fica, mais o peso puxa para o lado, e mais forte a roda gira. A roda gira tão rápido quanto o cavalo anda.",
    "Ponha o cavalo embaixo, depois no meio da subida, depois bem no alto, e veja a força de giro mudar. Depois aumente a velocidade da roda e veja as pernas do cavalo acompanharem."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só a roda, as barras e o cavalo. As tábuas do piso, os parafusos da borda, o eixo, os dois mancais, a engrenagem e a base foram inventados. O cavalo é uma forma simples de blocos, e o tamanho, o peso e o passo dele também são inventados. O cavalo fica sempre no lugar que você escolhe e anda com passo regular.",
  values: {},
  text: "Força de cavalo de roda de pisar, girada pelo peso de um animal que tenta andar subindo pelo lado de dentro dela; já foi usada para mover as rodas de pás de barcas e para outros fins, por cavalos. O cão de girar espeto também era empregado, nos tempos antigos, numa roda assim, para virar a carne que assava no espeto."
});
