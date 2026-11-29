M507.tr(267, {
  title: "Polia de atrito com braços excêntricos",
  lede: "Uma borda de polia que move seu eixo só num sentido. Girada para um lado, quatro braços dentro dela travam contra a borda e o eixo gira junto. Girada para o outro lado, os braços escorregam e o eixo fica parado.",
  alt: "Uma borda larga vista de frente, com um cubo quadrado no meio, no eixo. De cada canto do cubo sai um braço curvo, e a ponta larga dele repousa no lado de dentro da borda. Pequenas molas empurram os braços para fora. Uma seta no alto à direita da borda aponta no sentido horário.",
  parts: {
    rim: { name: "Borda", note: "A borda da polia. Ela gira solta no eixo e está sempre sendo movida." },
    hub: { name: "Cubo e eixo", note: "Fixo no eixo. Só gira quando os braços agarram a borda." },
    arms: { name: "Braços", note: "Cada um gira num pino num canto do cubo. A ponta curva tem uma forma tal que girar o braço para a frente o empurra com mais força contra a borda." },
    springs: { name: "Molas", note: "Pequenas molas que mantêm a ponta de cada braço levemente apertada na borda." }
  },
  controls: { dir: { label: "A borda gira", options: { against: "Contra a seta", with: "A favor da seta" } } },
  readouts: { rim: "Borda", shaft: "Eixo", arms: "Braços" },
  viewLabels: { "3d": "Frente", side: "Lado", top: "3D" },
  how: [
    "A borda gira solta no eixo. O cubo é fixo no eixo. Quatro braços pendem de pinos nos cantos do cubo, e molas apertam as pontas curvas deles no lado de dentro da borda.",
    "Cada braço fica um pouco inclinado para trás, em vez de reto para fora. Quando a borda gira contra a seta, ela arrasta a ponta do braço para a frente. Isso tenta endireitar o braço, o que pediria mais espaço do que existe. Então o braço trava firme, e a borda leva o cubo e o eixo junto. Quando a borda gira a favor da seta, ela arrasta a ponta do braço para trás. Isso só inclina o braço ainda mais, então ele não trava. A borda desliza e o eixo fica parado.",
    "Experimente contra a seta, depois a favor da seta, e observe o indicador Eixo. Os braços agarram num sentido e escorregam no outro, então o eixo só gira num sentido."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. As formas dos braços e do cubo seguem o desenho de forma aproximada. As pontas de trabalho dos braços têm uma forma tal que se inclinam para trás em relação à borda no mesmo ângulo pequeno, onde quer que toquem, que é menor que o ângulo em que escorregariam. As molas, a teia atrás da borda, o mancal e a base foram inventados. Quando os braços escorregam, supõe-se que uma carga no eixo o mantém parado.",
  values: { "Gripping": "Agarrando", "Slipping": "Escorregando" },
  text: "Polia de atrito. Quando a borda gira em sentido contrário ao da seta, ela dá movimento ao eixo por meio dos braços excêntricos articulados; mas quando gira no sentido da seta, os braços giram em seus pinos e o eixo fica em repouso. Os braços são mantidos contra a borda por molas."
});
