M507.tr(226, {
  title: "Multiplicação de velocidade com engrenagens cônicas iguais",
  lede: "Seis engrenagens cônicas, todas do mesmo tamanho, fazem uma engrenagem girar mais depressa do que o eixo que a move. Uma armação leva uma engrenagem em volta do eixo movido, e essa engrenagem gira no próprio pino enquanto anda. Os dois movimentos se somam.",
  alt: "Um eixo deitado com um eixo em pé acima dele. A engrenagem cônica do eixo em pé move duas engrenagens cônicas no eixo comprido. À esquerda, uma armação retangular no eixo comprido leva uma engrenagem cônica num pino, que se encaixa numa engrenagem cônica de cada lado dela.",
  parts: {
    top: { name: "Eixo motor", note: "O eixo em pé com um volante de mão. A engrenagem dele move duas engrenagens abaixo, uma de cada lado, então as duas giram em sentidos opostos." },
    main: { name: "Eixo movido", note: "O eixo comprido deitado, movido pelo eixo em pé. A engrenagem da direita sob o eixo motor está presa a ele, então gira tão depressa quanto o eixo motor." },
    hollow: { name: "Eixo oco", note: "Um tubo que gira solto em volta do eixo movido, em sentido contrário. Tem uma engrenagem em cada ponta." },
    frame: { name: "Armação", note: "Presa ao eixo movido pelo pino em que a engrenagem do meio gira. Leva a engrenagem do meio em volta do eixo." },
    middle: { name: "Engrenagem do meio", note: "Gira num pino da armação. É levada em volta pela armação e girada ao mesmo tempo pela engrenagem do eixo oco." },
    end: { name: "Engrenagem da ponta", note: "Gira solta no eixo movido e é movida pela engrenagem do meio. Observe a manivela no tubo dela para contar as voltas." }
  },
  controls: { hollow: { label: "Eixo oco", options: { in: "No lugar", out: "Fora, engrenagem do meio presa" } } },
  readouts: { top: "Motor", main: "Movido", end: "Ponta" },
  how: [
    "Gire o eixo motor. A engrenagem dele move duas engrenagens no eixo movido, uma de cada lado, então elas giram em sentidos opostos. A da direita está presa ao eixo movido. A da esquerda está num eixo oco que gira solto em volta do eixo movido.",
    "A armação está presa ao eixo movido e leva a engrenagem do meio junto. Só isso já levaria a engrenagem da ponta uma volta para cada volta do eixo motor. Mas o eixo oco gira no sentido contrário, então a engrenagem dele também faz a engrenagem do meio girar no pino. Esse giro dá mais duas voltas à engrenagem da ponta.",
    "Assim, a engrenagem da ponta dá três voltas para cada volta do eixo motor. Tire o eixo oco e segure a engrenagem do meio parada, e a engrenagem da ponta só anda com a armação. Experimente as duas e compare as leituras."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown diz que a engrenagem da ponta dá duas voltas para cada volta do eixo motor. Seguindo as engrenagens, o resultado são três voltas: uma com a armação e duas do giro da engrenagem do meio. Então ela gira duas vezes mais depressa do que a armação que a leva, e três vezes mais depressa do que os eixos. Os mancais, o suporte, o pino que atravessa o eixo movido, a manivela na engrenagem da ponta, o volante de mão e o número de dentes foram inventados.",
  values: {},
  text: "Este movimento foi feito para dobrar a velocidade por engrenagens de diâmetros e números de dentes iguais, resultado que já foi geralmente considerado impossível. São empregadas seis engrenagens cônicas. A engrenagem do eixo, B, engrena com duas outras, uma no eixo, F, e a outra no mesmo eixo oco que C, que gira solto sobre F. A engrenagem, D, é levada pela armação, A, que, estando firme ao eixo, F, é obrigada a girar e, portanto, leva D consigo. E é solta sobre o eixo, F, e engrena com D. Ora, suponha que as duas engrenagens do eixo oco, C, fossem retiradas e D fosse impedida de girar sobre seu próprio eixo; uma revolução dada à engrenagem de B faria a armação, A, receber também uma revolução, e como essa armação leva consigo a engrenagem, D, engrenada com E, uma revolução seria comunicada a E; mas se as engrenagens do eixo oco, C, fossem recolocadas, D receberia também uma revolução sobre seu eixo durante a uma revolução de B, e assim produziria duas revoluções de E."
});
