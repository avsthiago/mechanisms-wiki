M507.tr(222, {
  title: "Engrenagem excêntrica e pinhão com elo",
  lede: "Uma engrenagem redonda gira num eixo fora do centro, então oscila. Uma engrenagem pequena, chamada de pinhão, anda num braço que balança e fica encaixada nela, presa por um elo ao centro da engrenagem. O pinhão move uma segunda engrenagem que gira com velocidade variável.",
  alt: "Três engrenagens de dentes retos. Uma engrenagem no alto à esquerda, um pinhão menor à direita dela e, abaixo delas, uma engrenagem cujo eixo fica ao lado do centro. Um braço liga o centro dessa engrenagem ao centro do pinhão, e um elo liga o centro do pinhão ao centro da engrenagem de baixo.",
  parts: {
    drive: { name: "Engrenagem motora", note: "A engrenagem que move. Ela é redonda, mas o eixo passa ao lado do centro, então o centro dela anda num círculo pequeno." },
    pinion: { name: "Pinhão", note: "A engrenagem pequena entre as outras duas. Encaixa nas duas e passa o giro para a engrenagem movida." },
    wheel: { name: "Engrenagem movida", note: "A engrenagem que é movida. O eixo dela não se mexe. Observe a marca vermelha: ela se apressa e atrasa." },
    arm: { name: "Braço oscilante", note: "Fica pendurado no eixo da engrenagem movida e leva o pinhão. Ele mantém o pinhão encaixado na engrenagem movida." },
    link: { name: "Elo", note: "Uma barra do eixo do pinhão até um pino no centro da engrenagem motora. Ela mantém o pinhão encaixado nessa engrenagem." }
  },
  controls: { off: { label: "Eixo fora do centro", unit: "% do raio", presets: { 0: "Centrado", 20: "Um pouco", 40: "Como desenhado" } } },
  readouts: { in: "Motora", out: "Movida" },
  how: [
    "A engrenagem motora é redonda, mas o eixo dela não está no centro. Enquanto ela gira, o centro anda num círculo pequeno e os dentes se aproximam e se afastam. O pinhão precisa acompanhar. Ele anda num braço que balança em volta do eixo da engrenagem movida.",
    "Um elo liga o centro do pinhão a um pino no centro da engrenagem motora. O elo nunca muda de comprimento, então as duas engrenagens ficam sempre na distância certa. Os dentes não entram fundo demais nem se soltam. Quando o lado distante da engrenagem encontra o pinhão, os dentes dela andam depressa e a engrenagem movida se apressa. No lado perto, ela atrasa.",
    "Mexa o controle do eixo fora do centro. Com Centrado, a engrenagem movida gira em velocidade constante. Experimente Um pouco, depois Como desenhado, e veja a leitura Movida variar mais."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A placa, os eixos, os tamanhos e o número de dentes foram inventados. O controle deslizante foi acrescentado. Ele muda o lugar do eixo na engrenagem para mostrar o que o desvio faz.",
  values: {},
  text: "Se, no lugar da roda excêntrica descrita na figura anterior, for colocada uma engrenagem de dentes retos comum, movendo-se sobre um centro de movimento excêntrico, um simples elo ligando o centro da roda ao do pinhão com o qual ela engrena manterá o engrenamento correto dos dentes de modo mais simples do que a ranhura."
});
