M507.tr(342, {
  title: "Máquina de balancim atmosférica",
  lede: "Uma antiga máquina de bombear água que funciona fazendo vácuo. O vapor enche o cilindro, depois um jato de água fria o transforma de novo em água e quase nada fica lá dentro. O ar de fora empurra o pistão para baixo, e o balancim levanta a pesada haste da bomba na outra ponta.",
  alt: "Um longo balancim de madeira balança num pivô no alto de uma parede. Na ponta esquerda, uma cabeça de ferro curva e ranhurada pende embaixo do balancim, segurada por dois tirantes cruzados presos a uma coluna sobre o pivô. A ponta direita tem uma cabeça curva mais simples. Uma corrente pende da cabeça esquerda até um pistão num cilindro aberto em cima. Uma corrente pende da cabeça direita até uma pesada haste de bomba que desce para dentro de uma bomba.",
  parts: {
    beam: { name: "Balancim e cabeças em arco", note: "Um balancim comprido que balança num pivô na parede. As bordas curvas das cabeças nas pontas dele são partes de um mesmo círculo em volta do pivô. Dois tirantes cruzados e uma coluna sobre o pivô mantêm a cabeça esquerda firme." },
    chains: { name: "Correntes", note: "Cada corrente é presa ao topo de uma cabeça em arco e fica ao longo da curva dela. Observe o elo vermelho rolar para dentro e para fora da curva." },
    piston: { name: "Pistão", note: "Desliza no cilindro, que é aberto em cima. O ar acima o pressiona para baixo o tempo todo." },
    pump: { name: "Haste da bomba e peso", note: "Uma haste pesada que aciona a bomba lá embaixo, na mina. O peso dela puxa o pistão de volta para cima." },
    steam: { name: "Vapor", note: "Enche o cilindro embaixo do pistão. Fica pálido quando sobra pouco dele." }
  },
  controls: { spray: { label: "Jato de água fria", options: { on: "Ligado", off: "Desligado" } } },
  speed: { label: "Velocidade", unit: " golpes/min" },
  readouts: { ph: "Fase", p: "Embaixo do pistão", n: "Golpes" },
  closed: "Cilindros",
  keep: ["kPa"],
  values: { "Steam in": "Entra vapor", "No spray": "Sem jato", "Air pushes": "O ar empurra", "Cold spray": "Jato frio" },
  how: [
    "Primeiro, entra vapor embaixo do pistão, com mais ou menos a mesma pressão do ar. Agora o ar empurra o pistão por cima e o vapor empurra por baixo, e os dois se anulam. A pesada haste da bomba desce e puxa o pistão para cima.",
    "Depois, um jato de água fria é lançado dentro do cilindro. O vapor vira de novo umas poucas gotas de água e quase nada sobra embaixo do pistão. O ar em cima continua pressionando, então empurra o pistão para baixo com força. O balancim balança e levanta a pesada haste da bomba, e a bomba tira água da mina.",
    "As cabeças curvas mantêm as duas correntes pendendo retas para baixo, então as hastes sobem e descem em linha reta. Observe a leitura embaixo do pistão. Depois desligue o jato de água fria e veja o que acontece. Escolha Fechado para ver o cilindro e a bomba como eles são vistos por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só a ponta do balancim do lado do cilindro, com a cabeça ranhurada, a coluna e os tirantes. A outra ponta, a parede e os mancais, a bomba, o peso, os canos, o chão e todos os tamanhos foram inventados, e as forças que definem o ritmo também. A válvula de vapor e o ralo da água foram deixados de fora. O cilindro é desenhado transparente para o pistão e o vapor aparecerem.",
  text: "Antiga máquina de balancim de efeito simples para bombear, no princípio atmosférico, com ligação por corrente entre a haste do pistão e um segmento na ponta do balancim. O cilindro é aberto em cima. Vapor de pressão muito baixa é admitido embaixo do pistão, e o peso da haste da bomba, etc., na outra ponta do balancim, ajuda a levantar o pistão. O vapor é então condensado por injeção, e assim se produz um vácuo embaixo do pistão, que é então empurrado para baixo pela pressão atmosférica, puxando assim a haste da bomba para cima."
});
