M507.tr(287, {
  title: "Regulador de molas",
  lede: "Duas bolas estão presas no meio de duas molas de aço arqueadas, que giram com um eixo. Quando a velocidade aumenta, as bolas puxam as molas mais para fora. As molas ficam mais curtas de ponta a ponta, então levantam uma luva que pode acionar a válvula de vapor da máquina.",
  alt: "Um eixo em pé com um colar perto do alto e uma luva deslizante perto da base. Duas molas chatas se arqueiam para fora entre o colar e a luva, como as laterais de um barril. Uma bola achatada fica no meio de cada mola. Um anel, numa ranhura da luva, move uma alavanca num poste.",
  parts: {
    drive: { name: "Eixo e colar de cima", note: "A máquina gira o eixo. O colar de cima está preso a ele e segura as pontas de cima das molas." },
    springs: { name: "Molas", note: "Tiras chatas de aço, arqueadas para fora. Elas se dobram mais quando as bolas puxam, e voltam quando a puxada diminui." },
    balls: { name: "Bolas", note: "Presas no meio de cada mola. Observe-as irem para fora e para cima quando a velocidade aumenta." },
    sleeve: { name: "Luva deslizante", note: "Ela desliza para cima e para baixo no eixo e segura as pontas de baixo das molas. Gira junto com elas." },
    lever: { name: "Anel e alavanca", note: "O anel fica na ranhura da luva e não gira. Ele move a alavanca, que iria até a válvula de vapor." }
  },
  controls: { k: { label: "Molas", options: { soft: "Moles", mid: "Médias", stiff: "Duras" } } },
  speed: { label: "Velocidade da máquina", unit: " rpm" },
  readouts: { out: "Bolas para fora", lift: "Luva para cima" },
  how: [
    "A máquina gira o eixo. As molas e as bolas giram junto. Coisas que giram tentam ir para fora, então as bolas puxam o meio de cada mola para longe do eixo.",
    "Uma mola não consegue ficar mais comprida. Então, quando o meio dela se arqueia mais para fora, as duas pontas precisam se aproximar. A ponta de cima é fixa, então a luva de baixo é puxada para cima. Quando a máquina desacelera, as molas se endireitam e empurram a luva de volta para baixo. O anel e a alavanca passam esse sobe e desce para a válvula de vapor.",
    "Mova o controle de velocidade para cima e para baixo e observe as bolas e a luva. Depois experimente molas moles. Elas deixam as bolas irem para fora numa velocidade menor. Molas duras seguram as bolas até a máquina andar mais rápido."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra duas molas, então há duas aqui. O chão, o mancal, o anel, a alavanca e o poste dela foram inventados. Cada mola é desenhada como meia onda de comprimento sempre igual. A dureza dela é calculada como se ela só se dobrasse, o que é bom o bastante para pequenas mudanças no arqueamento. Os pesos das bolas e da luva, a força das molas e o atrito que acalma o movimento foram escolhidos para ficar com boa aparência. Batentes impedem as molas de ficarem retas ou de se arquearem demais.",
  values: {},
  text: "Regulador de Pickering. As bolas estão presas a molas, cuja ponta de cima está presa a um colar fixo no eixo, e a de baixo a um colar na luva deslizante. As molas cedem na medida certa à força centrífuga das bolas e levantam a luva; e, à medida que a força centrífuga diminui, elas puxam as bolas para o eixo e abaixam a luva."
});
