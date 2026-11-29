M507.tr(265, {
  title: "Tambor cônico e rolete deslizante",
  lede: "Um tambor de lados curvos e inclinados gira com velocidade constante. Um rolete repousa nele e é girado por ele. Deslize o rolete para a ponta grande e ele gira mais rápido; para a ponta pequena, mais devagar.",
  alt: "Um tambor com formato de sino de trombeta deitado, com a ponta grande para a esquerda, num eixo entre dois mancais. Um braço comprido e inclinado, articulado à direita, leva uma roda que repousa em cima do tambor.",
  parts: {
    drum: { name: "Tambor", note: "Gira com velocidade constante. Os lados dele se curvam para dentro, então ele é largo numa ponta e fino na outra. A faixa vermelha mostra o giro." },
    roller: { name: "Rolete", note: "Repousa no tambor e é girado por ele. Pode deslizar ao longo do braço. Observe a faixa vermelha na face dele." },
    arm: { name: "Braço", note: "Uma haste articulada à direita. O rolete desliza ao longo dela e a gira. O braço sobe e desce para manter o rolete no tambor." }
  },
  controls: { pos: { label: "Rolete ao longo do tambor", presets: { 0: "Ponta grande", 50: "Meio", 100: "Ponta pequena" } } },
  readouts: { roll: "Rolete", rad: "Raio do tambor" },
  viewLabels: { "3d": "Frente", side: "Ponta", top: "Cima" },
  how: [
    "O tambor gira com velocidade constante. O rolete repousa em cima e é girado por ele, do jeito que uma roda gira outra ao roçar. O braço em que ele desliza é articulado à direita, então pode subir e descer com o contorno do tambor.",
    "A cada volta do tambor, a superfície sob o rolete dá uma volta em torno dele. Perto da ponta grande, isso é um caminho longo; perto da ponta pequena, um caminho curto. A borda do rolete precisa andar a mesma distância, então a velocidade dele segue o tamanho do tambor no ponto onde toca.",
    "Deslize o rolete da ponta grande para a pequena e observe o indicador Rolete cair. Experimente o meio, depois a ponta pequena, e compare. Note como o braço se inclina conforme o rolete anda."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não mostra como o rolete é seguro nem como é movido ao longo; aqui ele desliza numa haste articulada na ponta direita, e o controle o move. O rolete é um pouco arredondado na borda para tocar o tambor curvo num só ponto. Os mancais, a articulação e a base foram inventados.",
  values: {},
  text: "Movimento variável. Se o tambor cônico tem um movimento circular regular, e o rolete de atrito é feito para percorrê-lo no sentido do comprimento, obtém-se um movimento giratório variável do rolete de atrito."
});
