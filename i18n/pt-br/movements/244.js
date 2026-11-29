M507.tr(244, {
  title: "Dinamômetro de atrito",
  lede: "Um dinamômetro mede quanta força uma máquina entrega. Uma roda no eixo da máquina gira dentro de uma braçadeira. A braçadeira fica numa alavanca comprida, e pesos pendem da ponta da alavanca. Os pesos que mantêm a alavanca na horizontal mostram com que força a roda puxa.",
  alt: "Uma roda num eixo gira dentro de uma caixa pendurada numa alavanca horizontal comprida. Três parafusos ficam em cima da alavanca. Dois pequenos blocos ficam acima e abaixo da alavanca, perto da ponta direita. Da ponta direita da alavanca, um prato pende de cordas e leva alguns pesos.",
  parts: {
    pulley: { name: "Polia", note: "Fixa no eixo da máquina que está sendo testada. Ela gira o tempo todo. Observe a faixa vermelha." },
    blocks: { name: "Blocos de aperto", note: "Uma caixa em volta da polia. Os parafusos a apertam, então ela roça na polia e tenta girar junto com ela." },
    lever: { name: "Alavanca", note: "Uma barra comprida presa à caixa. Ela é arrastada junto com a polia, e os pesos a puxam de volta." },
    scale: { name: "Prato e pesos", note: "Pende da ponta da alavanca. Ponha pesos até a alavanca ficar na horizontal entre os dois batentes." }
  },
  controls: { w: { label: "Pesos no prato", presets: { 3: "Leve demais", 5: "Equilibrado", 7: "Pesado demais" } } },
  speed: { label: "Velocidade da polia", unit: "rpm" },
  readouts: { l: "Alavanca", p: "Potência" },
  how: [
    "A polia gira dentro da caixa e roça nela. O roçar arrasta a caixa, e a alavanca junto, no sentido em que a polia gira. Os pesos no prato puxam a alavanca para o outro lado.",
    "Se os pesos são leves demais, o roçar vence e a alavanca sobe até bater no batente de cima. Se são pesados demais, a alavanca desce até o batente de baixo. Quando combinam, a alavanca fica na horizontal entre os batentes. Então os pesos mostram a força do roçar. Multiplique pela rapidez com que a polia gira e você tem a potência.",
    "Experimente Leve demais, depois Equilibrado, depois Pesado demais, e observe a alavanca. Depois mude a velocidade da polia com a alavanca na horizontal e veja a potência mudar."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown desenha a polia, a caixa, a alavanca, os dois batentes e o prato. A parede em que tudo pende, os parafusos, o número de pesos e o comprimento da alavanca foram inventados. Os parafusos são ajustados para que um número fixo de pesos equilibre o roçar. A alavanca se inclina só um pouco, como os batentes permitem. A potência é calculada como peso vezes comprimento da alavanca vezes velocidade de giro.",
  values: { "Level": "Na horizontal", "Up": "Subindo", "Down": "Descendo" },
  text: "Um dinamômetro, ou instrumento usado para saber a quantidade de efeito útil dada por qualquer força motriz. É usado assim: A é uma polia de superfície bem lisa, fixada num eixo o mais perto possível da força motriz. Dois blocos de madeira são ajustados a essa polia, ou um bloco de madeira e uma série de cintas presas a uma banda ou corrente, como no desenho, no lugar de um bloco comum. Os blocos, ou o bloco e as cintas, são arranjados de modo que possam ser feitos para morder ou apertar a polia por meio dos parafusos e porcas no alto da alavanca D. Para estimar a quantidade de força transmitida pelo eixo, basta saber a quantidade de atrito do tambor A quando está em movimento, e o número de rotações feitas. Na ponta da alavanca D pende um prato B, no qual se colocam pesos. Os dois batentes, C e C', servem para manter a alavanca o mais próximo possível da horizontal. Ora, suponha que o eixo esteja em movimento: apertam-se os parafusos e acrescentam-se pesos em B até que a alavanca tome a posição mostrada no desenho, no número de rotações desejado. Assim, o efeito útil seria igual ao produto dos pesos pela velocidade com que giraria o ponto de suspensão dos pesos, se a alavanca estivesse presa ao eixo."
});
