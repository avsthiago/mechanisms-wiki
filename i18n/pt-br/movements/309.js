M507.tr(309, {
  title: "Escape de gravidade de Mudge",
  lede: "Um peso tenta girar a roda dentada. Dois braços com pesos, chamados palhetas, se revezam para pará-la. A roda levanta cada braço um pouco, e o braço empurra o pêndulo com o próprio peso quando cai de volta. A roda nunca toca o pêndulo, então todo empurrão é igual.",
  alt: "Uma roda com trinta dentes pontudos. Acima dela, dois braços descem inclinados para a esquerda e para a direita a partir de dois pinos lado a lado, como um telhado sobre a roda. Cada braço leva um peso redondo numa haste curta e tem embaixo um pequeno bloco entalhado que descansa nos dentes. De cada pino pende uma cauda longa e fina, que desce pela roda até um pino perto da parte de baixo. Um pêndulo pende pelo meio, com uma barra curta atravessada entre os dois pinos das caudas.",
  parts: {
    wheel: { name: "Roda de escape", note: "Um peso, que não aparece, tenta girá-la no sentido horário. Os dentes dela levantam as palhetas e depois são parados por elas. Observe o dente vermelho." },
    pallets: { name: "Palhetas", note: "Dois braços, cada um girando no seu próprio pino. Embaixo de cada braço há uma rampa que termina num gancho. Uma cauda longa pende de cada um até um pino ao lado do pêndulo." },
    weights: { name: "Pesos", note: "Uma bola em cada braço da palheta. O peso dela puxa o braço para baixo, na direção da roda, e é isso que empurra o pêndulo." },
    pend: { name: "Pêndulo", note: "Balança entre os dois pinos das caudas. Ele levanta cada palheta para fora do dente e é empurrado de volta pelo peso da palheta." }
  },
  controls: { drive: { label: "Força do peso na roda", presets: { "0.5": "Fraca", "1": "Média", "2": "Forte" } } },
  readouts: { beat: "Batidas", swing: "Balanço", jump: "Tempo do passo" },
  how: [
    "Cada palheta é um braço com um peso redondo, girando no seu próprio pino no alto. Embaixo do braço há uma face inclinada que termina num pequeno gancho. Um dente da roda desliza pela rampa e levanta o braço. Depois o dente bate no gancho, e a roda para.",
    "Uma cauda longa pende de cada palheta até um pino ao lado do pêndulo. O pêndulo balança para fora, encontra o pino e levanta o braço um pouco mais. O gancho sai da frente do dente. A roda dá um salto e levanta o outro braço. Então o pêndulo balança de volta e o primeiro braço cai com ele. Nenhum dente o segura agora, então ele cai mais do que foi levantado. Essa queda extra é o empurrão que mantém o pêndulo balançando.",
    "O empurrão vem do peso da palheta, não da roda. Experimente Fraca, depois Forte. A roda salta mais rápido, mas o pêndulo balança tão longe quanto antes. Um relógio assim marca bem o tempo mesmo quando a força na roda muda."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não desenha o pêndulo, então a haste, a barra atravessada que encontra os dois pinos das caudas e o peso foram inventados. As caudas pendem mais juntas do que no desenho. O formato exato das rampas e dos ganchos, a placa de trás, os pinos de apoio, a base e todas as medidas foram inventados. O peso que gira a roda foi deixado de fora. Nada sofre atrito neste modelo. Só o ar freia o pêndulo e a roda.",
  values: { " a min": " por min" },
  text: "Escape de gravidade de Mudge. As palhetas, A e B, em vez de estarem num único eixo, estão em dois, como mostrado em C. O pêndulo se move entre os pinos de garfo, P e Q, e assim levanta uma das palhetas com peso para fora da roda a cada oscilação. Quando o pêndulo volta, a palheta cai com ele, e o peso da palheta dá o impulso."
});
