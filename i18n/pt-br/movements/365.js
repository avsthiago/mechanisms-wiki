M507.tr(365, {
  title: "Barra entre roletes cruzados",
  lede: "Uma barra redonda é presa entre dois roletes que se cruzam em diagonal. Quando os roletes giram, a barra desliza e gira ao mesmo tempo. Empurrar uma barra assim dá a ela um movimento parecido com o de um parafuso, sem precisar abrir rosca nela.",
  alt: "Uma barra redonda em pé, apertada entre dois roletes compridos, um na frente e outro atrás. Os roletes são inclinados em sentidos opostos e se cruzam como um X estreito. Uma marca vermelha na barra mostra que ela desliza e gira.",
  parts: {
    front: { name: "Rolete da frente", note: "Um rolete comprido apertado contra a frente da barra. Ele é inclinado, então sua superfície roça a barra na diagonal." },
    back: { name: "Rolete de trás", note: "Apertado contra as costas da barra e inclinado para o outro lado. Gira ao contrário do rolete da frente, como um par de roletes que apertam." },
    rod: { name: "Barra", note: "Presa só pelos dois roletes. Observe a marca vermelha: ela sobe ou desce e dá a volta ao mesmo tempo." }
  },
  controls: { d: { label: "Inclinação dos roletes", presets: { "0": "Reto", "15": "Como no desenho", "45": "Forte" } } },
  readouts: { v: "Barra desliza", w: "Barra gira" },
  how: [
    "Os dois roletes giram em sentidos opostos. Onde cada um toca a barra, a superfície dele se move em ângulo reto com o próprio eixo. Como os eixos são inclinados, esse movimento é na diagonal sobre a barra.",
    "Um empurrão na diagonal tem duas partes. A parte para cima ou para baixo faz a barra deslizar. A parte para o lado faz a barra rolar. O rolete da frente empurra a frente da barra para um lado e o de trás empurra as costas dela para o outro, então os dois ajudam a girá-la. A barra não escorrega em nenhum rolete. Assim, a superfície dela se move como a superfície dos roletes, e a marca vermelha segue um caminho em forma de parafuso.",
    "No modelo, os roletes giram para trás cada vez que a barra chega ao fim do curso. Experimente Reto, em que a barra só desliza. Depois experimente Forte, em que ela gira rápido e desliza devagar."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só os roletes e a barra. Os suportes inclináveis, os postes e os pés foram inventados para segurá-los, e os tamanhos também. Roletes de verdade precisariam de molas para apertar a barra e de um acionamento para girá-los. Aqui os roletes simplesmente giram para trás em cada ponta do curso da barra, para ela nunca acabar.",
  values: {},
  text: "Barra cilíndrica colocada entre dois roletes, cujos eixos são oblíquos entre si. A rotação dos roletes produz na barra um movimento longitudinal e um movimento de rotação."
});
