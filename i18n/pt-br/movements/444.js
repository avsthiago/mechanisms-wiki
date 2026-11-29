M507.tr(444, {
  title: "Aríete hidráulico",
  lede: "A água que desce de um tanque é parada de repente, de novo e de novo. Cada vez, o empurrão dela força um pouco de água para dentro de um vaso cheio de ar. O ar espremido lança um jato mais alto que o tanque de onde tudo veio, sem bomba e sem motor.",
  alt: "Desenho em corte. Um tanque em cima à esquerda alimenta um cano que desce e segue pelo fundo até uma caixa. Na caixa há duas válvulas: à direita uma válvula de descarga com um peso em forma de bola, e à esquerda uma válvula que abre para um vaso redondo com ar em cima da água. Um cano fino sobe da água, atravessa o topo do vaso e lança um jato. Tudo fica numa bacia rasa de água.",
  parts: {
    body: { name: "Tanque e cano de alimentação", note: "A água cai do tanque por este cano comprido. A água em movimento nele é que faz o trabalho." },
    waste: { name: "Válvula de descarga", note: "Fica aberta pelo próprio peso e deixa a água correr para a bacia. Quando a água corre rápido o bastante, é arrastada para cima e bate fechando. Observe a bola vermelha." },
    delivery: { name: "Válvula de entrega", note: "Deixa a água subir para o vaso de ar, mas nunca voltar. Abre logo depois que a válvula de descarga bate." },
    vessel: { name: "Vaso de ar e cano do jato", note: "O ar preso em cima é espremido como uma mola. Ele continua empurrando a água pelo cano do jato entre as batidas." }
  },
  controls: { w: { label: "Peso na válvula de descarga", options: { light: "Leve", medium: "Médio", heavy: "Pesado" } } },
  speed: { label: "Velocidade do tempo" },
  closed: "Aríete",
  readouts: { jet: "Topo do jato", v: "Vazão no cano", b: "Batidas" },
  how: [
    "O tanque fica acima da bacia. A água desce pelo cano comprido e sai pela válvula de descarga à direita. Ela vai ficando cada vez mais rápida. Quando corre rápido o bastante, arrasta a válvula de descarga para cima e a fecha com uma batida.",
    "A água que se move no cano não consegue parar de uma vez. Ela segue empurrando, abre a outra válvula e força um pouco de água para dentro do vaso de ar. Isso espreme o ar. Depois a água para, volta um pouco, e o peso faz a válvula de descarga abrir de novo. Uma nova batida começa.",
    "O ar espremido empurra água pelo cano fino o tempo todo, então o jato fica constante. O topo dele fica mais alto que a água do tanque. Experimente um peso leve, depois um pesado, e observe as batidas e o jato. Escolha Fechado para ver o aríete como ele é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os canos e a caixa das válvulas são desenhados quadrados, cortados ao meio, e a guia da válvula, a calha e as medidas das peças foram inventadas. O movimento é calculado a partir da queda, do comprimento do cano e da pressão do ar no vaso. A água de verdade para numa onda de pressão muito mais depressa do que aparece; aqui a água do cano é tratada como um bloco sólido só.",
  values: { " a min": " por min" },
  text: "Aríete hidráulico de Montgolfier. Uma pequena queda de água é feita para lançar um jato a grande altura ou fornecer uma alimentação num nível alto. Estando a válvula da direita mantida aberta por um peso ou por uma mola, a corrente que flui pelo cano na direção da seta escapa por ela até que a sua pressão, vencendo a resistência do peso ou da mola, a feche. Com o fechamento dessa válvula, o momento da corrente vence a pressão sobre a outra válvula, abre-a e joga uma quantidade de água na câmara de ar globular, pela força de expansão do ar da qual se mantém o jato ascendente do bico. Ao se estabelecer o equilíbrio, a válvula da direita se abre e a da esquerda se fecha. Assim, pela ação alternada das válvulas, uma quantidade de água é elevada à câmara de ar a cada batida, e a elasticidade do ar dá uniformidade ao escoamento."
});
