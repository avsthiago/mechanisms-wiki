M507.tr(395, {
  title: "Torneira de quatro vias",
  lede: "Um tampão redondo gira dentro de uma caixa com quatro tubos. Duas passagens curvas, abertas no tampão, ligam os tubos em pares. Um quarto de volta troca os pares, e o vapor passa a ir para a outra ponta do cilindro.",
  alt: "Um corte de um tampão redondo encaixado numa caixa quadrada. Quatro tubos saem da caixa, em cima, embaixo, à esquerda e à direita. Duas passagens curvas no tampão ligam tubos vizinhos, e elas são coloridas para mostrar o vapor que entra e o vapor usado que sai.",
  parts: {
    plug: { name: "Tampão", note: "A peça redonda que gira. O ponto vermelho mostra quanto ela girou. As duas passagens curvas são abertas através dela." },
    steam: { name: "Vapor novo", note: "Entra pelo tubo de cima, passa por uma passagem do tampão e sai para uma ponta do cilindro." },
    exhaust: { name: "Vapor usado", note: "Volta da outra ponta do cilindro, passa pela outra passagem e sai pelo tubo de baixo." }
  },
  controls: { pos: { label: "Posição do tampão", options: { "1": "Vapor para a esquerda", "2": "Vapor para a direita" } } },
  closed: "Caixa",
  readouts: { in: "O vapor vai para", out: "O escape sai de" },
  how: [
    "O vapor entra pelo tubo de cima. Os tubos da esquerda e da direita vão para as duas pontas de um cilindro a vapor. O tubo de baixo deixa o vapor usado escapar. O tampão tem duas passagens curvas. Cada uma liga dois tubos que ficam lado a lado.",
    "Na primeira posição, uma passagem liga o tubo de cima ao tubo da esquerda. O vapor novo empurra o pistão pela esquerda. A outra passagem liga o tubo da direita ao tubo de baixo, e assim o vapor do lado direito é expulso.",
    "Gire o tampão um quarto de volta e as passagens passam para o par de tubos seguinte. Agora o vapor novo vai para a ponta da direita e a ponta da esquerda faz o escape. Escolha cada posição e observe as cores. Escolha Fechado para ver a torneira como ela é vista por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que mostra as duas posições lado a lado. Aqui um só tampão gira entre elas. A caixa, a placa de trás e o comprimento dos tubos foram inventados. O tampão e a caixa são cortados para você ver as passagens. O cilindro para onde os tubos levam não é desenhado. Na vida real o tampão é girado por uma alavanca de mão, que foi deixada de fora.",
  values: { "Left end": "Ponta esquerda", "Right end": "Ponta direita", "Shut": "Fechado" },
  text: "Torneira de quatro vias, usada há muitos anos nas máquinas a vapor para admitir e expulsar o vapor do cilindro. As duas posições representadas são produzidas por um quarto de volta do tampão. Supondo que o vapor entre por cima, na figura de cima o escape é pela ponta direita do cilindro e, na figura de baixo, o escape é pela ponta esquerda, entrando o vapor, naturalmente, pela abertura oposta."
});
