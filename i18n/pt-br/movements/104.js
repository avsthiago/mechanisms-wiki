M507.tr(104, {
  title: "Rosca sem-fim, roda e corrediça",
  lede: "Um parafuso comprido, chamado rosca sem-fim, fica atravessado sobre uma engrenagem. Gire a rosca e a engrenagem gira devagar. Gire a engrenagem e ela anda ao longo da rosca, levando sua corrediça junto. É assim que os tornos movem uma ferramenta de corte em passos pequenos e exatos.",
  alt: "Um parafuso horizontal comprido, preso nas duas pontas. Embaixo dele, uma roda dentada com um dente vermelho fica sobre um suporte vertical. O suporte está preso a um bloco que pode deslizar ao longo de uma bancada comprida marcada com pequenas linhas.",
  parts: {
    screw: { name: "Rosca sem-fim", note: "Um parafuso comprido com um volante numa ponta. A sua rosca fica nos vãos entre os dentes da roda da rosca sem-fim." },
    wheel: { name: "Roda da rosca sem-fim", note: "Uma engrenagem embaixo da rosca. Observe o dente vermelho para ver quanto ela girou." },
    slide: { name: "Corrediça", note: "Um bloco com um suporte que segura a roda. Corre ao longo da bancada. O ponteiro vermelho mostra onde ela está nas marcas." }
  },
  controls: { drive: { label: "Girar", options: { screw: "A rosca sem-fim", wheel: "A roda da rosca sem-fim" } } },
  readouts: { in: "Rosca sem-fim", wh: "Roda da rosca sem-fim", sl: "Corrediça" },
  speed: { label: "Velocidade de giro" },
  values: { " turns": " voltas" },
  how: [
    "Gire a rosca sem-fim. A sua rosca desliza de lado sob a roda, e cada fio da rosca empurra um dente. A roda gira, mas só um dente a cada volta da rosca. A corrediça não anda.",
    "Agora gire a roda em vez disso. A rosca não consegue girar, então a roda precisa subir pela rosca, como uma engrenagem rolando numa cremalheira. A corrediça vai junto. Uma volta completa da roda move a corrediça o comprimento da sua borda.",
    "Experimente girar a rosca e depois a roda, e observe a corrediça e o dente vermelho a cada vez. Quando a corrediça chega ao fim do parafuso, o giro vai para o outro lado."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A bancada, os dois suportes que seguram a rosca, o volante, as marcas na bancada, as medidas e o número de dentes foram inventados. Brown não diz qual peça fica parada; aqui a corrediça é segurada quando a rosca gira, e a rosca é segurada quando a roda gira. A roda tem dentes retos simples, como no desenho. Uma de verdade tem dentes inclinados e côncavos.",
  text: "Aqui, o movimento rotativo é comunicado à roda pela rotação do parafuso, ou o movimento retilíneo da corrediça pela rotação da roda. Usado em máquinas de cortar roscas e em tornos de corrediça."
});
