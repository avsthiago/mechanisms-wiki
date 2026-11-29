M507.tr(332, {
  title: "Movimento paralelo de alavanca lateral",
  lede: "Numa máquina de alavanca lateral, uma alavanca comprida balança embaixo, ao lado do cilindro. Uma haste lateral liga a ponta dela ao alto da haste do pistão. A ponta da alavanca anda numa curva, mas a haste do pistão precisa andar em linha reta. Algumas hastes leves a mantêm reta.",
  alt: "Uma alavanca comprida balançando num eixo embaixo, à esquerda. Uma haste lateral sobe da ponta dela até uma cruzeta no alto da haste do pistão, que sai de um cilindro transparente. Uma haste em pé fica sobre a alavanca, uma barra curta liga o topo dela à cruzeta e uma barra de raio segura o meio dela a partir de um pino fixo à direita.",
  parts: {
    lever: { name: "Alavanca lateral", note: "Uma alavanca comprida que balança num eixo lá embaixo. A ponta mais distante anda numa curva." },
    side: { name: "Haste lateral", note: "Liga a ponta da alavanca à cruzeta no alto da haste do pistão. Ela leva o empurrão entre o pistão e a alavanca." },
    links: { name: "Elos paralelos", note: "Uma haste em pé fica sobre a alavanca, e uma barra liga o topo dela à cruzeta. Com a haste lateral e a alavanca, elas formam uma caixa cujos lados opostos ficam sempre paralelos." },
    radius: { name: "Barra de raio", note: "Balança num pino fixo e segura o meio da haste em pé, para que esse ponto não siga a curva da alavanca." },
    rod: { name: "Haste do pistão", note: "Leva uma peça atravessada no alto, chamada cruzeta. Observe que o rastro vermelho dela fica reto." }
  },
  controls: { swing: { label: "Balanço da alavanca", presets: { 6: "Curto", 12: "Normal", 18: "Longo" } } },
  readouts: { lever: "Alavanca", off: "Desvio da reta", worst: "Pior" },
  closed: "Cilindro",
  how: [
    "Observe a ponta da alavanca. Ela anda por parte de um círculo, e o rastro cinza dela é curvo. A cruzeta no alto da haste do pistão fica pendurada nessa ponta pela haste lateral, mas o rastro vermelho dela é uma linha reta.",
    "A haste em pé é empurrada pelo pé dela pela alavanca, cuja curva se dobra para um lado. Perto do meio ela é segurada pela barra de raio, cuja curva se dobra para o outro lado. Um ponto entre os dois anda quase em linha reta. A caixa de hastes copia o movimento desse ponto para a cruzeta, só que maior.",
    "A leitura Desvio da reta mostra quanto a haste se afasta para o lado, em milímetros. Ela fica bem pequena. Experimente um balanço curto, depois um longo, e veja o pior erro crescer. Escolha Fechado para ver o cilindro como ele é visto por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra uma alavanca e um conjunto de hastes; uma máquina de verdade tem um par, um de cada lado do cilindro. O mancal do eixo, o poste do pino fixo, o suporte embaixo do cilindro e o chão foram acrescentados. O cilindro foi feito um pouco mais fundo do que no desenho, para o pistão ter espaço. O pino fixo foi movido um pouco do lugar onde Brown o desenhou, para a linha ficar o mais reta possível. A alavanca balança de modo regular, como a manivela da máquina a balançaria.",
  text: "Um movimento paralelo usado para a haste do pistão de máquinas marítimas de alavanca lateral. F, C é a barra de raio, e E a cruzeta à qual a barra paralela, E, D, está ligada."
});
