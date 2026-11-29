M507.tr(300, {
  title: "Escape de duas rodas",
  lede: "Duas rodas dentadas ficam lado a lado num mesmo eixo, e um peso tenta girá-las. Um meio disco no eixo oscilante de um balanço fica no caminho delas. Ele deixa passar um dente de cada vez, primeiro de uma roda e depois da outra.",
  alt: "Uma roda grande vista de frente, com dentes longos em gancho em toda a volta, e uma segunda roda igual bem atrás dela, com os dentes aparecendo nos vãos. Abaixo das rodas, um eixo fino vai da esquerda para a direita. No meio do eixo, sob os dentes mais baixos, há uma pequena placa em pé, que é um meio disco visto de lado. Um balanço em forma de anel, com uma mola enrolada, fica na ponta direita do eixo.",
  parts: {
    front: { name: "Roda da frente", note: "Uma das duas rodas de escape. Um peso, que não aparece, tenta girar as duas. Cada dente termina num pequeno pé. Observe o dente vermelho." },
    back: { name: "Roda de trás", note: "A segunda roda de escape, presa no mesmo eixo. Os dentes dela ficam na metade do caminho entre os dentes da roda da frente." },
    pallet: { name: "Meio disco", note: "Um meio disco preso no eixo do balanço, entre as duas rodas. Os lados planos dele param os dentes. A borda reta de cima é cortada em declive, e os dentes deslizam sobre ela. Ele se chama palheta." },
    balance: { name: "Balanço", note: "Um anel com pesos num eixo comprido. Ele oscila para lá e para cá e balança o meio disco junto." },
    spring: { name: "Mola do balanço", note: "Uma mola fina e enrolada. Ela sempre puxa o balanço de volta para o meio, então ele continua oscilando." }
  },
  controls: { ib: { label: "Pesos no balanço", presets: { "0.5": "Leves", "1": "Médios", "2": "Pesados" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "Os dentes mais baixos das duas rodas correm da direita para a esquerda, logo acima do eixo do balanço. O meio disco fica atravessado no caminho deles. Quando o balanço gira para um lado, o canto da frente do meio disco fica em cima e o de trás fica embaixo. Um dente da roda da frente bate no lado plano do disco e para. Ele aperta ao longo do eixo, então não consegue girar o balanço.",
    "O balanço volta e o canto da frente desce. Quando a borda de cima fica abaixo do dente, o dente passa por cima dela. A borda é inclinada, então o dente a empurra mais para baixo ao deslizar. Esse empurrão mantém o balanço oscilando. Quando o dente passa, as duas rodas saltam para a frente até um dente da roda de trás bater no lado plano, onde agora o canto de trás está em cima. No balanço seguinte, acontece o mesmo com a roda de trás.",
    "O balanço e a mola dele marcam o ritmo. Pesos grandes deixam o balanço lento para girar, então as batidas ficam mais espaçadas. Experimente Leves e depois Pesados, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir dos dois desenhos e da descrição de Brown. Brown mostra as rodas, o eixo e o meio disco. O balanço, a mola do balanço e o poste dela, os postes, a base, o declive do meio disco e todos os tamanhos foram inventados. O peso que gira as rodas foi deixado de fora. O atrito entre um dente parado e o disco foi deixado de fora, e o atrito que mantém o balanço regular é um palpite simples.",
  values: { " a min": " por min" },
  text: "Um escape de relógio de parede ou de bolso; o 300 é uma vista frontal e o 301, uma vista lateral. A palheta é acionada pelos dentes de uma e de outra das duas rodas de escape, alternadamente."
});
