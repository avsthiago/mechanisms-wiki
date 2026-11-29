M507.tr(263, {
  title: "Cone excêntrico e rolete, vista lateral",
  lede: "Um parafuso leva um cone, fixo fora do centro, e avança devagar por uma porca. Um pequeno rolete apertado contra o cone é girado por ele. A velocidade do rolete sobe e desce a cada volta, e cai aos poucos conforme o cone anda por baixo dele.",
  alt: "Visto de lado: um cone deitado, com a ponta grande para a esquerda, num parafuso comprido. O parafuso vai para a direita por uma porca sobre um pedestal. Um pequeno rolete, num garfo com mola, repousa em cima do cone, perto da ponta grande.",
  parts: {
    screw: { name: "Eixo do parafuso", note: "Gira com velocidade constante. A rosca passa por uma porca fixa, então cada volta também o move um pouco para a frente." },
    cone: { name: "Cone", note: "Fixo no parafuso, mas fora do centro, então balança ao girar. A linha escura é o caminho que o rolete já percorreu nele." },
    roller: { name: "Rolete", note: "Apertado contra o cone e girado por ele. Observe a faixa escura na face dele para ver quando acelera e desacelera." },
    holder: { name: "Suporte do rolete e mola", note: "Um garfo que leva o eixo do rolete. A haste dele desliza para cima e para baixo numa guia, e a mola o aperta para baixo." },
    nut: { name: "Porca", note: "Fica parada. O parafuso gira por dentro dela, o que move o eixo e o cone para a frente." }
  },
  controls: { e: { label: "Cone fora do centro por", presets: { 0: "Centrado", 9: "Como no desenho", 14: "Mais" } } },
  readouts: { roll: "Rolete", h: "Altura", mv: "Cone andou" },
  viewLabels: { "3d": "Lado", front: "Ponta", side: "3D" },
  how: [
    "De lado você vê o parafuso, o cone e a porca em fila. O parafuso gira com velocidade constante. A rosca passa pela porca, que fica parada, então o parafuso e o cone andam um pouco para a esquerda a cada volta.",
    "O rolete fica sempre no mesmo lugar sobre o cone. Então, conforme o cone anda para a esquerda, o rolete toca numa parte mais fina dele a cada volta. Uma parte mais fina anda mais devagar, então o rolete gira mais devagar. O caminho dele no cone é uma espiral, mostrada pela linha escura, com o mesmo espaçamento da rosca do parafuso.",
    "O cone também é fixado fora do centro, então balança. A cada volta o rolete sobe e desce, e sua velocidade sobe e desce. Observe o indicador Rolete mudar durante cada volta enquanto cai aos poucos. Experimente Centrado para parar o balanço, depois Mais para aumentá-lo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O garfo, a haste, a mola e o poste e o braço que os seguram foram inventados; Brown diz apenas que uma mola ou um peso aperta o rolete para baixo. Brown diz que o rolete também muda de sentido. Com o cone só um pouco fora do centro, como ele desenha, o rolete nunca gira para trás; o que vai e volta é o próprio rolete, subindo e descendo, com cada descida maior que cada subida. Quando o rolete chega perto da ponta pequena, o modelo recomeça o percurso.",
  values: {},
  text: "A primeira destas figuras é uma vista de ponta, e a segunda uma vista lateral, de um arranjo de mecanismo para obter uma série de mudanças de velocidade e de sentido. D é um parafuso no qual está colocado, excentricamente, o cone B, e C é um rolete de atrito que é apertado contra o cone por uma mola ou um peso. O movimento giratório contínuo, em velocidade uniforme, do parafuso D, que leva o cone excêntrico, dá uma série de mudanças de velocidade e de sentido ao rolete C. Entende-se que, a cada volta do cone, o rolete pressionaria uma parte diferente do cone, e que descreveria nele uma espiral do mesmo passo que o parafuso D. O rolete C receberia um movimento de vaivém, sendo o movimento num sentido mais curto que o do outro."
});
