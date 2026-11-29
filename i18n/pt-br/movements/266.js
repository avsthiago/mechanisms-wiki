M507.tr(266, {
  title: "Parafuso diferencial",
  lede: "Um eixo leva dois parafusos com roscas de espaçamentos diferentes. Girar o eixo move um mancal deslizante apenas pela pequena diferença entre elas. Isso dá um empurrão muito fino, lento e forte, a partir de uma manivela comum.",
  alt: "Um eixo horizontal com uma manivela na ponta esquerda. Um parafuso perto da esquerda passa por um mancal alto preso a uma base. Um segundo parafuso perto da direita passa por um mancal menor, solto sobre a base, que pode deslizar.",
  parts: {
    shaft: { name: "Eixo e parafusos", note: "Um eixo com dois parafusos. A rosca da esquerda tem espaçamento um pouco maior que a da direita. A faixa escura mostra o giro." },
    fixed: { name: "Mancal fixo", note: "Uma porca presa à base. Conforme o eixo gira nela, o eixo todo se rosqueia para a frente." },
    slide: { name: "Mancal deslizante", note: "Uma porca que pode deslizar na base, mas não pode girar. Observe a linha vermelha no pé dela avançar aos poucos." },
    crank: { name: "Manivela", note: "O cabo que gira o eixo." }
  },
  controls: { p2: { label: "Parafuso da direita", options: { "14": "Mesma rosca", "12": "Um pouco mais fina", "8": "Bem mais fina" } } },
  readouts: { s: "Eixo andou", b: "Mancal andou", t: "Por volta" },
  how: [
    "Gire a manivela e o eixo se rosqueia pelo mancal fixo, então o eixo todo desliza para a frente. O parafuso da direita gira dentro do mancal deslizante ao mesmo tempo. O mancal deslizante também anda, mas bem menos que o eixo.",
    "A cada volta, o parafuso da esquerda leva o eixo para a frente por um espaço largo de rosca. Na mesma volta, o parafuso da direita puxa o mancal deslizante para trás por um espaço estreito de rosca. O que sobra é a pequena diferença entre os dois, então o mancal avança aos poucos.",
    "Experimente Mesma rosca e o mancal deslizante fica parado enquanto o eixo anda. Depois experimente Um pouco mais fina e Bem mais fina, e observe a linha vermelha."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os espaçamentos das roscas e os tamanhos foram inventados. Brown não mostra como o mancal deslizante é impedido de girar; aqui ele apenas repousa na base. Um eixo de verdade só pode se rosquear até certo ponto, então o modelo gira a manivela para o outro lado em cada ponta do percurso.",
  values: {},
  text: "O eixo tem dois parafusos de passos diferentes cortados nele, um rosqueando num mancal fixo e o outro num mancal livre para ir e vir. O movimento giratório do eixo dá movimento retilíneo ao mancal móvel, numa distância igual à diferença dos passos, a cada revolução."
});
