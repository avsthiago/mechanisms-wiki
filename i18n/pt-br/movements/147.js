M507.tr(147, {
  title: "Regulador de aletas",
  lede: "Um braço que gira leva duas aletas grandes e planas. Quanto mais depressa ele gira, mais forte o ar empurra as aletas de volta, e mais o braço fica para trás e sobe. Isso levanta uma alavanca que fecha o vapor, e a máquina mantém uma velocidade constante.",
  alt: "Uma cruzeta nivelada, com duas aletas altas e planas nas pontas, gira num eixo em pé. Uma bola redonda e pesada fica em cima dela, com um anel acima. Dois roletes pequenos sob os braços se apoiam em degraus inclinados numa placa redonda presa ao eixo. Uma alavanca comprida, do alto da bola, termina num poste à direita, com uma haste curta pendurada nela.",
  parts: {
    drive: { name: "Eixo motor e planos inclinados", note: "A máquina gira este eixo em pé. Uma placa redonda nele tem dois degraus inclinados, chamados planos inclinados, que empurram a cruzeta em volta." },
    cross: { name: "Cruzeta e bola", note: "Ela fica solta no eixo. Os roletes dela se apoiam nos planos inclinados. É pesada, então desce de volta quando a velocidade cai." },
    fans: { name: "Aletas", note: "Tábuas planas nas pontas dos braços. O ar as empurra de volta. Observe-as ficarem para trás do eixo quando ele acelera." },
    out: { name: "Alavanca e haste", note: "Um colar no alto da bola levanta uma ponta da alavanca. A haste na alavanca vai até a válvula de vapor da máquina." }
  },
  controls: { weight: { label: "Peso da cruzeta", options: { light: "Leve", drawn: "Médio", heavy: "Pesado" } } },
  speed: { label: "Velocidade da máquina" },
  readouts: { lag: "Atraso das aletas", lift: "Cruzeta para cima" },
  how: [
    "A máquina gira o eixo. Uma placa redonda no eixo tem dois degraus inclinados. A cruzeta fica solta no eixo, e dois roletes sob os braços dela se apoiam nas inclinações. Então as inclinações empurram a cruzeta em volta. Duas aletas grandes e planas estão presas aos braços dela.",
    "O ar empurra as aletas de volta, e quanto mais depressa elas andam, mais forte ele empurra. Em baixa velocidade o empurrão é pequeno, e o peso mantém os roletes no pé das inclinações. Em velocidade maior, as aletas ficam para trás do eixo, e os roletes sobem. Isso levanta a cruzeta e a bola. A alavanca então puxa a haste para cima, o que fecha um pouco a válvula de vapor. Quando a máquina desacelera, o peso a puxa de volta para baixo e a válvula abre.",
    "Mova o controle de velocidade de lento para rápido e observe o atraso e a subida. Depois experimente uma cruzeta pesada. Ela precisa de uma velocidade maior para começar a subir."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown desenha os roletes em planos inclinados curvos sob os braços. Aqui os planos inclinados são dois degraus inclinados numa placa redonda no eixo. A base, a placa comprida do chão, o poste e o pivô da alavanca, a haste pendurada, as medidas e a força do empurrão do ar foram inventados. A cruzeta sobe suavemente quando a velocidade aumenta. As escolhas de peso foram acrescentadas para comparar.",
  text: "Regulador de máquina a vapor. O funcionamento é o seguinte: quando a máquina parte, o eixo gira e leva em volta a cruzeta à qual estão presas as aletas, e na qual também estão montados dois roletes de atrito que se apoiam em dois planos inclinados circulares presos firmemente ao eixo central, estando a cruzeta solta no eixo. A cruzeta é feita pesada, ou tem uma bola ou outro peso preso a ela, e é movida pelos planos inclinados circulares. À medida que a velocidade do eixo central aumenta, a resistência do ar às asas tende a retardar a rotação da cruzeta; os roletes de atrito, por isso, sobem pelos planos inclinados e levantam a cruzeta, à parte de cima da qual está ligada uma alavanca que atua sobre a válvula reguladora da máquina."
});
