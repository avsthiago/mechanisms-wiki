M507.tr(504, {
  title: "Paradoxo de Ferguson",
  lede: "Três engrenagens finas ficam num mesmo pino e são acionadas pela mesma engrenagem grossa. Quando o braço as leva em volta, uma anda devagar para a frente, uma anda devagar para trás e uma não gira nada. Parece impossível, e por isso se chama paradoxo.",
  alt: "Visto de lado: um pedestal baixo com uma engrenagem fixa em cima. Um braço chato sai do pedestal para a direita. No braço ficam uma engrenagem grossa, ao lado da engrenagem fixa, e, mais adiante, três engrenagens finas empilhadas num mesmo pino.",
  parts: {
    arm: { name: "Braço", note: "Gira em torno do alto do pedestal e leva dois pinos na vertical. A velocidade dele é definida pelo controle de velocidade." },
    fixed: { name: "Engrenagem fixa", note: "Presa ao pedestal. Nunca gira." },
    thick: { name: "Engrenagem grossa", note: "Rola em volta da engrenagem fixa enquanto o braço a leva. É grossa o bastante para acionar as três engrenagens finas de uma vez." },
    top: { name: "Engrenagem de cima", note: "Tem um dente a mais que a engrenagem fixa. Observe o dente vermelho dela andar devagar no mesmo sentido do braço." },
    mid: { name: "Engrenagem do meio", note: "Tem o mesmo número de dentes da engrenagem fixa. O dente vermelho dela sempre aponta para o mesmo lado, como a agulha de uma bússola." },
    low: { name: "Engrenagem de baixo", note: "Tem um dente a menos que a engrenagem fixa. O dente vermelho dela anda devagar para trás." }
  },
  readouts: { e: "Engrenagem de cima", f: "Engrenagem do meio", g: "Engrenagem de baixo" },
  speed: { label: "Velocidade do braço" },
  how: [
    "O braço gira em torno do pedestal. A engrenagem grossa rola na engrenagem fixa, então ela gira no próprio pino. Ela passa esse giro para as três engrenagens finas, girando-as para trás no pino enquanto o braço as leva para a frente.",
    "A engrenagem fixa tem 20 dentes. A engrenagem do meio também tem 20, então o giro dela para trás cancela exatamente a volta do braço para a frente. O dente vermelho dela continua apontando para o mesmo lado. A engrenagem de cima tem 21 dentes, então gira para trás um pouco devagar demais e acaba andando devagar para a frente. A de baixo tem 19, gira para trás um pouco rápido demais e anda devagar para trás.",
    "Os três dentes vermelhos começam quase alinhados. Deixe o braço dar algumas voltas e veja eles se afastarem. A engrenagem de cima precisa de 21 voltas do braço para dar uma volta, e a de baixo precisa de 19 para dar uma volta no outro sentido."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, com os números de dentes que ele dá. As três engrenagens finas têm todas o mesmo tamanho, então os dentes delas são um pouco diferentes em tamanho. O brinquedo de verdade era feito do mesmo jeito. O número de dentes da engrenagem grossa, os dentes e listras vermelhos e os tamanhos foram inventados.",
  values: {},
  text: "\"O paradoxo mecânico de Ferguson\", feito para mostrar uma propriedade curiosa do trem epicicloidal. A roda, A, é fixada num pino imóvel em torno do qual gira o braço, C, D. Neste braço há dois pinos, M, N, e num deles está ajustada solta uma roda grossa, B, que engrena com A, e no outro há três rodas soltas, E, F, G, todas engrenando com B. Quando o braço, C, D, é girado sobre o pino, dá-se movimento às três rodas, E, F, G, em seu eixo comum, a saber, o pino, N; as três formam, com a roda intermediária, B, e a roda, A, três trens epicicloidais distintos. Suponha-se que A tenha vinte dentes, F vinte, E vinte e um e G dezenove; ao se girar o braço, E, C, D, F parecerá não girar em seu eixo, pois qualquer ponto de sua circunferência apontará sempre numa só direção, enquanto E parecerá girar devagar num sentido e G no outro, o que, um aparente paradoxo, deu origem ao nome do aparelho."
});
