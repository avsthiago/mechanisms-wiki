M507.tr(426, {
  title: "Máquina rotativa com pistões deslizantes",
  lede: "O vapor gira um cubo redondo dentro de uma carcaça com dois ressaltos. Dois pistões planos deslizam para dentro e para fora do cubo, para sempre alcançarem a parede. O vapor empurra os dois pistões ao mesmo tempo, então o eixo é puxado de modo uniforme.",
  alt: "Uma carcaça sobre um pé, sem a tampa da frente. Um cubo redondo azul no meio toca a carcaça à esquerda e à direita. Duas barras laranjas saem do cubo, uma para cima numa sala curva e outra para baixo em outra. Dois canos entram de cada lado.",
  parts: {
    case: { name: "Cilindro", note: "A carcaça. Ela se alarga em cima e embaixo do cubo, e se fecha para tocar o cubo à esquerda e à direita. Esses dois pontos de contato ficam parados e bloqueiam o vapor." },
    hub: { name: "Cubo", note: "Um bloco redondo preso ao eixo. Observe a faixa vermelha. Dois sulcos cortados nele seguram os pistões." },
    vane: { name: "Pistões deslizantes", note: "Duas barras planas que deslizam em sulcos no cubo. Cada uma sai para alcançar a parede e volta para passar pelos pontos de contato." }
  },
  controls: { steam: { label: "O vapor de cima entra pelo", options: { left: "Cano da esquerda", right: "Cano da direita" } } },
  readouts: { rpm: "Eixo", out: "Pistão para fora" },
  closed: "Cilindro",
  how: [
    "Olhe as duas salas curvas, uma em cima do cubo e outra embaixo. Um pistão laranja fica atravessado em cada sala como uma porta. O vapor entra atrás do pistão, mostrado como pontos azuis escuros, e o empurra. Os pontos claros na frente dele são vapor usado a caminho da saída.",
    "À esquerda e à direita a carcaça se fecha até tocar o cubo. O vapor não passa por ali. Mas os pistões precisam passar, então voltam a deslizar para dentro do cubo. Depois de passar, saem de novo para a sala seguinte.",
    "Cada sala tem o seu próprio cano de entrada e o seu de saída. Assim os dois pistões são empurrados ao mesmo tempo, em lados opostos do eixo. Veja quanto um pistão sai enquanto gira. Depois troque os canos e o eixo gira para o outro lado. Escolha Fechado para ver a máquina como ela é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A tampa da frente foi deixada de fora, e o vapor é desenhado como bolinhas azuis para você ver ele se mover. Brown não mostra o que empurra os pistões contra a parede, então aqui eles simplesmente a acompanham. Por um instante, enquanto um pistão cruza a boca de um cano, nada separa os dois canos daquela sala. Os canos retos, a curva exata da parede, as medidas e a escolha do cano foram inventados.",
  text: "Outra forma de máquina rotativa, em que há dois encostos fixos, D, D, dentro do cilindro, e os dois pistões, A, A, para poderem passar pelos encostos, deslizam radialmente em sulcos no cubo C do eixo principal B. O vapor atua nos dois pistões ao mesmo tempo, para produzir a rotação do cubo e do eixo. A entrada e a saída são indicadas por setas."
});
