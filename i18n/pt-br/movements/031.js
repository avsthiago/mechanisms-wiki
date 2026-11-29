M507.tr(31, {
  title: "Rosca sem-fim e roda da rosca",
  lede: "Um parafuso num eixo deitado gira uma roda dentada logo abaixo dele. A cada volta do parafuso, a roda anda só um dente. Isso transforma um eixo rápido num eixo muito lento e forte, em ângulo reto com o primeiro.",
  alt: "Uma engrenagem grande, em pé, vista de frente. Acima dela, um parafuso curto num eixo deitado encaixa o filete num vão entre os dentes de cima. Uma manivela gira o parafuso, e um dente da roda é vermelho.",
  parts: {
    worm: { name: "Rosca sem-fim", note: "Um parafuso curto preso ao eixo deitado, também chamado de parafuso sem-fim. Observe a faixa vermelha no eixo para contar as voltas." },
    wheel: { name: "Roda da rosca", note: "Uma engrenagem, chamada de roda da rosca, cujos dentes de cima ficam no filete da rosca. Observe o dente vermelho andar devagar, um dente a cada volta da rosca." },
    crank: { name: "Manivela", note: "O cabo que gira a rosca. Numa máquina de verdade, um motor faria isso." }
  },
  controls: { starts: { label: "Rosca", options: { 1: "Um filete", 2: "Dois filetes" } } },
  readouts: { in: "Rosca", out: "Roda" },
  how: [
    "Gire a manivela e o parafuso, chamado de rosca sem-fim, gira no eixo. O filete parece deslizar de lado ao longo do eixo. Ele fica num vão entre dois dentes da roda, então empurra um dente para a frente.",
    "Em uma volta da rosca, o filete anda a distância de um filete até o próximo. Essa distância é igual à de um dente até o próximo. Então uma volta move a roda um dente. A roda não consegue girar a rosca de volta, porque empurrar um dente só o trava contra o filete.",
    "Algumas roscas têm dois filetes enrolados lado a lado. Aí cada volta move a roda dois dentes, e ela anda duas vezes mais rápido. Experimente Um filete, depois Dois filetes, e observe o dente vermelho."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A manivela, a placa e os mancais que seguram os eixos, os tamanhos e o número de dentes foram inventados. A roda tem dentes retos e simples, como no desenho. Uma roda de rosca de verdade tem dentes inclinados e côncavos, para o filete apertar o dente inteiro. A rosca de dois filetes foi acrescentada para comparação.",
  values: {},
  text: "Rosca sem-fim (ou parafuso sem-fim) e roda da rosca. Isso produz o mesmo resultado que a 29; e, como é mais fácil de construir, é usada com mais frequência."
});
