M507.tr(461, {
  title: "Calhas oscilantes",
  lede: "Uma armação de canos pende como um pêndulo com o pé na água. A cada oscilação, a água lá dentro sobe um degrau. Depois de algumas oscilações ela despeja no alto, sem bomba e sem roda.",
  alt: "Seis canos na horizontal, empilhados um acima do outro, cada um com uma caixa na ponta direita. Canos longos e inclinados cruzam por trás deles e ligam as caixas em dois caminhos em zigue-zague. As pontas mais baixas mergulham num poço e a água cai de um bico no alto, à esquerda.",
  parts: {
    pipe: { name: "Canos", note: "Seis canos na horizontal e seis inclinados, ligados em dois caminhos em zigue-zague. São desenhados abertos para você ver a água dentro." },
    box: { name: "Caixas", note: "Há uma caixa em cada canto do zigue-zague. A água espera ali até o próximo cano inclinar para baixo." },
    flap: { name: "Válvulas de aba", note: "Uma portinha na entrada de cada caixa. A água a empurra para entrar. Depois ela cai fechada, e a água não consegue voltar. Observe-as abrir." },
    scoop: { name: "Conchas", note: "Copos abertos nas duas pontas de baixo. Cada um mergulha no poço, enche e sai da água na oscilação." },
    bar: { name: "Barra do pêndulo", note: "A barra que leva todos os canos. Pende de um pino e oscila de um lado para o outro." }
  },
  controls: { swing: { label: "Tamanho da oscilação", presets: { "14": "Pequena demais", "26": "Suficiente", "32": "Grande" } } },
  speed: { label: "Oscilações", unit: " por min" },
  readouts: { tilt: "Inclinação", out: "Água levantada" },
  how: [
    "Os canos formam dois caminhos em zigue-zague que sobem do poço até o alto. Quando a armação pende parada, todo cano sobe em ladeira, então a água lá dentro fica onde está.",
    "Quando a armação oscila para um lado, os canos na horizontal inclinam para baixo, para a esquerda. A água corre por eles até as caixas da esquerda. Quando ela volta, os canos inclinados é que ficam em declive, e a água segue para as caixas da direita. Uma aba em cada caixa impede que ela volte. Assim, cada oscilação completa levanta a água dois canos mais alto.",
    "Experimente Pequena demais. Os canos nunca passam da horizontal, então nenhuma água sobe. Depois experimente Grande e veja as abas abrirem."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra a armação numa ponta da oscilação, e o modelo começa do mesmo jeito. O pino de onde ela pende, o suporte, as duas bandejas de captação, o poço e o tamanho da oscilação foram inventados. Uma mão teria de empurrar a armação para ela continuar oscilando, e isso não é mostrado. Os canos e as caixas são cortados abertos na frente, e a água é desenhada como pontos.",
  values: { " L": " L" },
  text: "Pêndulos ou calhas oscilantes para elevar água por seus movimentos pendulares. As terminações de baixo são conchas, e as de cima, canos abertos; os ângulos intermediários são formados com caixas (e válvula de aba), cada uma ligada a dois ramos de cano."
});
