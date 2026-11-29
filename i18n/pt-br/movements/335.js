M507.tr(335, {
  title: "Movimento paralelo de máquina de balancim",
  lede: "A ponta de um balancim anda numa curva, mas a haste do pistão precisa subir e descer em linha reta. Este conjunto de elos liga as duas coisas. Ele transforma a curva numa linha muito próxima da reta.",
  alt: "A ponta de um balancim com dois elos curtos pendurados e uma barra ligando as pontas de baixo deles. Uma haste comprida vai de um pino fixo à esquerda até o canto de trás. A haste do pistão pende do canto da frente para dentro de um cilindro transparente.",
  parts: {
    beam: { name: "Balancim", note: "Uma barra pesada que balança num pino perto do meio. A ponta dela anda numa curva, não numa reta." },
    links: { name: "Elos paralelos", note: "Dois elos pendem do balancim e uma barra curta liga as pontas de baixo deles. Com o balancim, eles formam uma caixa cujos lados opostos ficam sempre paralelos." },
    radius: { name: "Haste de raio", note: "Uma haste que balança num pino fixo. Ela segura o canto de trás da caixa, para que esse canto não siga a curva do balancim." },
    rod: { name: "Haste do pistão", note: "Presa ao canto da frente da caixa e ligada ao pistão. Observe que o rastro vermelho dela fica reto." }
  },
  controls: { swing: { label: "Balanço do balancim", presets: { 10: "Curto", 20: "Normal", 25: "Longo" } } },
  readouts: { beam: "Balancim", off: "Desvio da reta", worst: "Pior" },
  closed: "Cilindro",
  how: [
    "Observe a ponta do balancim. Ela sobe e desce por parte de um círculo, e o rastro cinza dela é curvo. Agora observe a haste vermelha do pistão. O rastro dela é uma linha reta.",
    "Olhe o elo de trás, o que fica mais perto do meio do balancim. O topo dele é levado pela curva do balancim, que se dobra para um lado. A parte de baixo é segurada pela haste de raio, cuja curva se dobra para o outro lado. Um ponto no meio desse elo anda quase em linha reta. A caixa de elos copia o movimento desse ponto para a haste do pistão, só que maior.",
    "Nenhum conjunto de hastes consegue fazer uma reta perfeita assim. A leitura Desvio da reta mostra quanto a haste se afasta para o lado, em milímetros. Experimente um balanço curto, depois um longo, e compare o pior erro. Escolha Fechado para ver o cilindro como ele é visto por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só a ponta do balancim e os elos. O resto da metade do balancim, a coluna dele, o poste do pino fixo, o cilindro e o chão foram acrescentados para o conjunto ficar de pé. Os elos são desenhados só na frente do balancim; as máquinas de verdade tinham um par, um de cada lado. Os comprimentos foram medidos no desenho, e depois o elo de trás foi movido um pouco para a linha ficar o mais reta possível. O balancim balança de modo regular, como uma manivela e um volante o balançariam.",
  text: "Um movimento paralelo comumente usado em máquinas de balancim fixas."
});
