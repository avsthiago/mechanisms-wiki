M507.tr(161, {
  title: "Regulador centrífugo",
  lede: "Um eixo em pé que gira leva duas bolas pesadas em braços. Quanto mais rápido ele gira, mais as bolas se afastam e mais alto sobe a luva abaixo delas. A luva move uma alavanca que fecha um pouco a válvula de vapor, e assim a máquina mantém uma velocidade constante.",
  alt: "Um eixo horizontal com uma engrenagem cônica no alto gira um fuso em pé. Dois braços pendem do alto do fuso, cada um com uma bola pesada. Dois elos ligam os braços a uma luva no fuso. Uma alavanca embaixo da luva alcança a esquerda e levanta uma placa redonda diante da abertura de um cano.",
  parts: {
    drive: { name: "Engrenagens e fuso", note: "A máquina gira o eixo horizontal. Duas engrenagens cônicas passam o giro para o fuso em pé." },
    arms: { name: "Braços e elos", note: "Os braços pendem do alto do fuso. Os elos ligam os braços à luva embaixo." },
    balls: { name: "Bolas", note: "Bolas pesadas nos braços. Observe como elas se afastam quando a velocidade aumenta." },
    sleeve: { name: "Luva e alavanca", note: "A luva sobe pelo fuso quando as bolas se afastam. Ela levanta uma alavanca que não gira." },
    valve: { name: "Válvula", note: "Uma placa redonda desliza diante do cano de vapor. Quanto mais alto ela vai, menos vapor passa." }
  },
  controls: { load: { label: "Peso da luva", options: { light: "Leve", mid: "Médio", heavy: "Pesado" } } },
  speed: { label: "Velocidade da máquina", unit: " rpm" },
  readouts: { ang: "Ângulo dos braços", lift: "Luva acima", open: "Válvula aberta" },
  how: [
    "A máquina gira um eixo horizontal. Duas engrenagens cônicas giram o fuso em pé. As bolas giram junto com ele. Coisas que giram tentam escapar para fora, então as bolas se afastam do fuso e levantam os braços.",
    "Os elos ligam os braços a uma luva que desliza no fuso. Quando as bolas se afastam, a luva sobe. Uma alavanca embaixo dela levanta uma placa redonda diante do cano de vapor. Chega menos vapor à máquina, então ela desacelera. Quando desacelera, as bolas descem, a placa cai e passa mais vapor.",
    "Mova o controle de velocidade de lento para rápido e observe o ângulo dos braços e a válvula. Depois experimente uma luva pesada. Ela segura as bolas para baixo, então elas precisam de mais velocidade para subir."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra as engrenagens cônicas de frente, com a face dentada virada para quem olha. Aqui a face dentada fica virada para o outro lado, para você ver as engrenagens se encaixando. O suporte, a parede, os mancais, a alavanca no apoio, o elo até a luva, o cano e a placa redonda foram inventados. O peso das bolas, o comprimento dos braços e a força da gravidade foram escolhidos para o resultado parecer certo. As opções de peso da luva foram acrescentadas para comparação.",
  values: {},
  text: "Regulador centrífugo para máquinas a vapor. O fuso central e os braços e bolas presos a ele são movidos pela máquina por meio das engrenagens cônicas no alto, e as bolas se afastam do centro pela força centrífuga. Se a velocidade da máquina aumenta, as bolas se afastam mais do centro, e assim levantam a corrediça embaixo e, com isso, reduzem a abertura da válvula reguladora ligada a essa corrediça. Uma diminuição da velocidade produz o efeito contrário."
});
