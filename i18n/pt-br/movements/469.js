M507.tr(469, {
  title: "Movimento rotativo com água morna",
  lede: "Uma velha ideia francesa para tirar movimento giratório da água morna. Um parafuso num tanque frio empurra ar por um cano, e as bolhas sobem sob uma roda num tanque morno e a giram. A roda gira o parafuso, e como o ar quente ocupa mais espaço que o frio, supõe-se que isso o mantenha funcionando.",
  alt: "Dois tanques de água lado a lado. No tanque da esquerda, um parafuso inclinado dentro de um tubo desce até um sino. Um cano vai do sino, sobe por cima dos dois tanques e desce sob uma roda de pás no tanque da direita. Engrenagens ligam a roda ao topo do parafuso.",
  parts: {
    wheel: { name: "Roda de ar", note: "Fica no tanque morno. As bolhas que sobem do cano são presas sob as pás de um lado dela e levantam esse lado. Observe a pá vermelha dar a volta." },
    screw: { name: "Parafuso", note: "Uma lâmina em espiral que gira dentro de um tubo fixo no tanque frio. Girando neste sentido, leva bolsões de ar para baixo, até o sino no fundo." },
    gears: { name: "Engrenagens e eixos", note: "Um anel dentado na roda move uma engrenagem pequena. O eixo dela gira o parafuso por duas engrenagens cônicas no alto." },
    pipe: { name: "Sino, tubo e cano", note: "O ar se junta no sino, sobe pelo cano, atravessa e sai sob a roda." },
    mark: { name: "Pá vermelha", note: "Uma pá da roda, para você acompanhar enquanto ela gira." }
  },
  speed: false,
  controls: { tw: { label: "Tanque morno", presets: { "15": "Igual ao frio", "60": "Morno", "95": "Quase fervendo" } } },
  readouts: { w: "Roda", g: "Ar cresce" },
  closed: "Tubo",
  how: [
    "Siga as bolhas brancas. O parafuso no tanque frio empurra bolsões de ar para baixo, até o sino. O ar sobe pelo cano, atravessa e borbulha sob a roda no tanque morno. Ele fica preso sob as pás da esquerda e faz esse lado flutuar, então a roda gira. A roda move o parafuso pelas engrenagens.",
    "Por que ele poderia continuar funcionando? O ar incha quando esquenta. O parafuso empurra ar frio para baixo, mas a roda é levantada pelo mesmo ar depois de ele esquentar e crescer. Bolhas maiores levantam com mais força, então a roda recebe de volta um pouco mais do que gasta. Na verdade é uma máquina de calor, como a máquina a vapor, e só funciona enquanto um tanque se mantém mais quente que o outro. Brown aponta que ninguém diz como isso é feito. O atrito nas peças gasta quase todo o pequeno ganho.",
    "Experimente um tanque quase fervendo, depois deixe-o igual ao frio. Sem diferença de temperatura, o ar não cresce e a roda vai parando até ficar parada. Escolha Fechado para ver o tubo e o sino como eles são por fora."
  ],
  note: "Este modelo foi refeito a partir da descrição e do desenho de Brown. Os apoios dos eixos, os pés do sino, o formato das pás e todos os tamanhos foram inventados. A máquina é desenhada como Brown a mostra; a velocidade em que ela se firma não é calculada a partir de forças reais. Aqui ela simplesmente anda mais rápido quanto mais o ar quente cresce, depois de tirar uma parte inventada para o atrito, e para quando sobra pouco. Quando ela parou e o tanque é esquentado de novo, o modelo dá uma volta no parafuso à mão para ligá-la, como Brown diz que é preciso.",
  values: { " rpm": " rpm" },
  text: "Invenção francesa para obter movimento rotativo a partir de temperaturas diferentes em dois corpos de água. Dois reservatórios contêm água: o da esquerda em temperatura natural e o da direita em temperatura mais alta. No da direita há uma roda d'água engrenada com um parafuso de Arquimedes no da esquerda. Da espiral do parafuso deste último sai um cano que passa para o lado de baixo da roda. A máquina é posta em marcha girando-se o parafuso em sentido contrário ao usado para elevar água, forçando assim ar para baixo, o qual sobe pelo tubo, atravessa e desce, e dá movimento à roda; e, aumentando o seu volume com a mudança de temperatura, diz-se que mantém a máquina em movimento. Não nos informam como se deve manter a diferença de temperatura."
});
