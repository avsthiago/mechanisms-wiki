M507.tr(384, {
  title: "Helicógrafo",
  lede: "Uma rodinha anda em volta de um pino fincado no papel e desenha uma espiral. A rodinha fica num parafuso, então, cada vez que rola, também avança pelo parafuso. Isso a afasta devagar do pino, ou a aproxima dele.",
  alt: "Um pino de cabeça chata fincado numa folha de papel. Uma barra roscada é presa a uma placa no pino e fica deitada acima do papel. Perto da outra ponta, uma rodinha de borda serrilhada, presa por uma porca, se apoia no papel.",
  parts: {
    pin: { name: "Pino central", note: "Fincado no papel, não se mexe. Todo o resto gira em volta dele." },
    arm: { name: "Barra roscada", note: "Uma barra com rosca de parafuso, presa a uma placa que gira no pino. Ela não gira em torno do próprio comprimento." },
    wheel: { name: "Rodinha e porca", note: "A rodinha é rosqueada na barra. Ela rola no papel e, ao girar, anda ao longo da rosca. Observe a listra vermelha para vê-la girar." },
    paper: { name: "Papel", note: "Um papel de transferência colorido fica de face para baixo sobre ele, então a rodinha que aperta deixa uma linha." }
  },
  controls: { pitch: { label: "Rosca da barra", options: { "3": "Fina", "6": "Grossa" } } },
  speed: { label: "Velocidade do giro" },
  readouts: { n: "Voltas", r: "Distância do pino", g: "Espaço entre linhas" },
  viewLabels: { top: "Papel" },
  how: [
    "Empurre a barra em volta do pino e a rodinha rola no papel. A rodinha é rosqueada na barra como uma porca num parafuso. Então, enquanto rola, ela também anda ao longo da barra. A linha que deixa não é um círculo, mas uma espiral.",
    "Quanto mais longe do pino a rodinha está, mais longa é a volta dela, e mais vezes ela gira. Mais giros significam mais rosca, então ela se afasta mais a cada vez. Por isso os espaços entre as linhas ficam maiores para fora. Gire a barra para o outro lado e a rodinha volta pela mesma espiral.",
    "A rosca define quanto a rodinha anda a cada giro. Experimente Fina, depois Grossa, e compare quão juntas ficam as linhas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os tamanhos da rodinha, da barra e da rosca foram inventados. A barra é girada para você, até a ponta da rosca e depois de volta. A linha desenhada aparece onde a rodinha toca; o papel de transferência em si foi deixado de fora.",
  values: {},
  text: "Helicógrafo, ou instrumento para descrever hélices. A rodinha, ao girar em torno do ponto central fixo, descreve uma voluta ou espiral movendo-se ao longo do eixo roscado para qualquer lado, e a transmite ao papel de desenho, sobre o qual se põe papel de transferência com o lado colorido para baixo."
});
