M507.tr(162, {
  title: "Regulador de roda d'água",
  lede: "Duas bolas giram num fuso em pé. Quando a roda anda depressa demais, elas se afastam, e um conjunto de engrenagens levanta uma comporta para deixar entrar menos água. Quando anda devagar demais, a comporta desce para deixar entrar mais.",
  alt: "Um fuso em pé com um anel no alto tem dois braços articulados em losango. Uma bola redonda pende de cada lado. Uma luva desliza no fuso, abaixo delas. Um eixo horizontal com engrenagens cônicas move o fuso pela esquerda. Duas engrenagens cônicas soltas ficam de frente uma para a outra, mais abaixo, com um eixo horizontal entre elas que vai até uma pequena comporta numa armação.",
  parts: {
    drive: { name: "Fuso e engrenagens do alto", note: "A máquina gira o eixo de acionamento. Duas engrenagens cônicas passam o giro para o fuso em pé." },
    balls: { name: "Bolas e braços", note: "As bolas se afastam quando o fuso gira mais rápido. Os braços têm articulações, então a luva sobe quando elas sobem." },
    pin: { name: "Luva e pino", note: "A luva desliza no fuso e gira com ele. Observe o pino. Ele sobe e desce com as bolas." },
    loose: { name: "Engrenagens soltas", note: "Duas engrenagens ficam soltas no fuso. Cada uma tem um pequeno pino. Elas ficam paradas até o pino da luva empurrar um desses pinos." },
    gate: { name: "Eixo de baixo e comporta", note: "As engrenagens soltas giram este eixo para um lado ou para o outro. Um parafuso e uma roda o deixam mais lento, e uma corda levanta ou baixa a comporta." }
  },
  controls: { load: { label: "Peso na luva", options: { light: "Leve", drawn: "Como no desenho", heavy: "Pesado" } } },
  speed: { label: "Velocidade da máquina", unit: " rpm" },
  readouts: { ang: "Ângulo das bolas", gate: "Comporta acima" },
  how: [
    "A máquina gira o eixo de acionamento. Duas engrenagens cônicas passam o giro para baixo, até o fuso em pé. O fuso leva duas bolas em braços articulados, e as bolas se afastam quando ele gira.",
    "Quando a máquina acelera, as bolas se afastam e puxam a luva para cima. O pino vermelho da luva então pega um pino da engrenagem solta de cima. Essa engrenagem gira com o fuso e move o eixo de baixo, que levanta a comporta. Quando a máquina desacelera, o pino desce e pega a engrenagem de baixo. Ela gira o eixo para o outro lado, e a comporta desce. No meio, o pino não toca nenhum dos pinos e a comporta fica parada.",
    "Mova o controle de velocidade de lento para rápido e observe o pino e a comporta. Depois experimente uma luva pesada. As bolas precisam de mais velocidade para subir."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O suporte, a parede, a comporta com suas guias e corda, e o parafuso e a roda que deixam a comporta mais lenta foram inventados. O pino é ligado à luva por uma haste escondida dentro do fuso. As bolas sobem e descem por uma regra simples de mola e peso, e não por uma máquina de verdade. A velocidade da máquina é definida pelo controle, então a comporta não a desacelera como aconteceria na vida real. No fim do curso, a corda escorrega no tambor.",
  values: {},
  text: "Regulador de roda d'água que age pelo mesmo princípio do 161, mas por outros meios. O regulador é movido pelo eixo horizontal de cima e pelas engrenagens cônicas, e as engrenagens de baixo controlam a subida e a descida da comporta ou adufa pela qual ou sobre a qual a água corre para a roda. A ação é a seguinte: as duas engrenagens cônicas da parte de baixo do fuso central, que têm pinos, são montadas soltas no dito fuso e ficam em repouso enquanto o regulador tem a velocidade adequada; mas, assim que a velocidade aumenta, as bolas, afastando-se mais, puxam para cima o pino preso a uma luva solta que desliza para cima e para baixo no fuso, e esse pino, entrando em contato com o pino da engrenagem cônica de cima, faz essa engrenagem girar com o fuso e dar movimento ao eixo horizontal de baixo num sentido tal que levante a adufa ou comporta, reduzindo assim a quantidade de água que passa para a roda. Ao contrário, se a velocidade do regulador diminui abaixo da necessária, o pino desce e dá movimento à engrenagem cônica de baixo, que move o eixo horizontal no sentido oposto e produz um efeito contrário."
});
