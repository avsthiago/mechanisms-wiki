M507.tr(389, {
  title: "Macaco de levantar com excêntrico",
  lede: "Um macaco para levantar coisas pesadas aos poucos. Cada balanço da manivela empurra uma barra dentada para cima por um dente. Um segundo gancho, chamado lingueta de trava, segura a barra no alto enquanto a manivela volta.",
  alt: "Um suporte alto, desenhado cortado ao meio, com uma barra vertical deslizando numa fenda no meio dele. A barra tem dentes de serra na borda da direita e um copo em cima. À direita, um disco redondo num eixo leva um braço curvo cuja ponta fica sob um dente. Acima dele, uma pequena lingueta de trava curva também se apoia nos dentes.",
  parts: {
    stand: { name: "Manivela e disco", note: "A manivela gira um eixo. O disco redondo é preso no eixo fora do centro, então balança para cima e para baixo. Esse disco fora do centro se chama excêntrico." },
    bar: { name: "Barra dentada", note: "Desliza para cima pela fenda do suporte e leva a carga no copo. Observe o dente vermelho subir." },
    pawl: { name: "Lingueta", note: "Um anel em volta do disco com um braço curvo. A ponta empurra para cima, sob um dente de cada vez. Um gancho que empurra assim se chama lingueta." },
    stop: { name: "Lingueta de trava", note: "Gira num pino fixo. Escorrega sobre os dentes na subida e cai sob um deles, então a barra não volta a afundar." }
  },
  controls: { swing: { label: "Balanço da manivela", options: { "35": "Curto", "75": "Longo" } } },
  speed: { label: "Velocidade da manivela", unit: " por min" },
  readouts: { n: "Passadas", y: "Levantado" },
  how: [
    "Balance a manivela para cima e o disco levanta o anel e o braço curvo. A ponta do braço está sob um dente, então a barra e a carga sobem também. Perto do alto, a lingueta de trava escorrega por um dente.",
    "Balance a manivela para baixo e o braço desce. Agora a barra também afundaria, mas a lingueta de trava está sob um dente, então a barra se apoia nela. A ponta do braço desliza para baixo sobre os dentes e cai sob o próximo. Aí a manivela está pronta para levantar de novo.",
    "O disco fica perto do eixo, então um balanço longo da manivela move o braço só um pouco. É isso que dá força ao empurrão. Experimente Curto, depois Longo: um balanço curto levanta um dente, um longo levanta dois."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que mostra o suporte cortado ao meio. A manivela, a placa de trás que leva os eixos, o número de dentes e todos os tamanhos foram inventados. A gravidade, ou uma pequena mola, mantém as pontas das duas linguetas contra os dentes. Quando a barra chega perto do alto, as duas linguetas são levantadas e a barra é descida, para o levantamento recomeçar.",
  values: {},
  text: "Macaco de levantar movido por um excêntrico, uma lingueta e uma catraca. A lingueta de cima é uma trava."
});
