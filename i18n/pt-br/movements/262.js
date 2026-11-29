M507.tr(262, {
  title: "Cone excêntrico e rolete, vista de ponta",
  lede: "Um cone é fixado fora do centro num parafuso, e um pequeno rolete é apertado contra ele. Conforme o parafuso gira, o rolete acelera e desacelera uma vez a cada volta. O parafuso também avança, então o rolete vai descendo pelo cone e gira cada vez mais devagar.",
  alt: "Visto de ponta: uma grande face redonda de cone com um cubo redondo menor, mais embaixo, por onde passa o parafuso. Um pequeno rolete fica em cima do cone, preso por um garfo numa haste com mola, que sai de um braço fixo. Atrás, a porca sobre o seu pedestal.",
  parts: {
    screw: { name: "Eixo do parafuso", note: "Gira com velocidade constante. A rosca passa por uma porca fixa, então cada volta também o move um pouco para a frente." },
    cone: { name: "Cone", note: "Fixo no parafuso, mas fora do centro, então balança ao girar. A linha escura é o caminho que o rolete já percorreu nele." },
    roller: { name: "Rolete", note: "Apertado contra o cone e girado por ele. Observe a faixa escura na face dele para ver quando acelera e desacelera." },
    holder: { name: "Suporte do rolete e mola", note: "Um garfo que leva o eixo do rolete. A haste dele desliza para cima e para baixo numa guia, e a mola o aperta para baixo." },
    nut: { name: "Porca", note: "Fica parada. O parafuso gira por dentro dela, o que move o eixo e o cone para a frente." }
  },
  controls: { e: { label: "Cone fora do centro por", presets: { 0: "Centrado", 9: "Como no desenho", 14: "Mais" } } },
  readouts: { roll: "Rolete", h: "Altura", mv: "Cone andou" },
  viewLabels: { "3d": "Ponta", front: "Lado", side: "3D" },
  how: [
    "Visto de ponta, o cone parece um círculo grande, e o parafuso passa por ele abaixo do meio. Quando ele gira, o lado que está sob o rolete se afasta mais, depois volta. O rolete sobe e desce junto.",
    "O rolete é girado pela superfície em que toca. Quando o lado distante do cone está sob ele, essa superfície está longe do parafuso e anda depressa, então o rolete gira depressa. Meia volta depois, o lado próximo está sob ele e o rolete gira devagar. A rosca do parafuso passa por uma porca fixa, então o cone também anda um pouco a cada volta. O rolete acaba numa parte mais fina e gira mais devagar no total.",
    "Observe os indicadores Rolete e Altura subirem e descerem juntos uma vez a cada volta. Cada descida é um pouco maior que cada subida, porque o cone fica mais fino sob o rolete. Experimente Centrado, e o rolete gira com velocidade constante, que diminui só bem de leve."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O garfo, a haste, a mola e o poste e o braço que os seguram foram inventados; Brown diz apenas que uma mola ou um peso aperta o rolete para baixo. Brown diz que o rolete também muda de sentido. Com o cone só um pouco fora do centro, como ele desenha, o rolete nunca gira para trás; o que vai e volta é o próprio rolete, subindo e descendo, com cada descida maior que cada subida. Quando o rolete chega perto da ponta pequena, o modelo recomeça o percurso.",
  values: {},
  text: "A primeira destas figuras é uma vista de ponta, e a segunda uma vista lateral, de um arranjo de mecanismo para obter uma série de mudanças de velocidade e de sentido. D é um parafuso no qual está colocado, excentricamente, o cone B, e C é um rolete de atrito que é apertado contra o cone por uma mola ou um peso. O movimento giratório contínuo, em velocidade uniforme, do parafuso D, que leva o cone excêntrico, dá uma série de mudanças de velocidade e de sentido ao rolete C. Entende-se que, a cada volta do cone, o rolete pressionaria uma parte diferente do cone, e que descreveria nele uma espiral do mesmo passo que o parafuso D. O rolete C receberia um movimento de vaivém, sendo o movimento num sentido mais curto que o do outro."
});
