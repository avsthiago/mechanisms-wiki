M507.tr(86, {
  title: "Roda de bomba com trava",
  lede: "Um eixo que gira o tempo todo move uma bomba que precisa subir e descer. Uma vez a cada volta, uma trava prende a roda ao eixo e levanta o balde da bomba. Depois ela solta, e o balde cai de volta com o próprio peso.",
  alt: "Uma roda de raios num suporte em forma de A, com uma corda pendendo do lado esquerdo até um balde de bomba dentro de um barril. Uma alavanca vermelha está presa por um pino à roda. Um braço no eixo a prende, e um bloco embaixo da viga acima a solta com uma batida.",
  parts: {
    cam: { name: "Eixo motor e came", note: "O eixo gira o tempo todo. O braço fixo nele, chamado came, passa uma vez a cada volta e puxa a trava." },
    wheel: { name: "Roda", note: "Gira solta no eixo. A corda é amarrada na borda dela, então girá-la levanta o balde." },
    catch: { name: "Trava", note: "Uma alavanca com gancho presa por um pino à roda. Observe o gancho agarrar a came e depois escapar quando a cauda bate no batente." },
    stop: { name: "Batente", note: "Um bloco fixo embaixo da viga. Ele bate na cauda da trava para o gancho soltar." },
    rope: { name: "Corda", note: "Amarrada na borda da roda. Ela se enrola enquanto a roda é arrastada e se desenrola quando o balde cai." },
    pump: { name: "Haste e balde da bomba", note: "Desliza para cima e para baixo dentro do barril da bomba. O peso dela é o que gira a roda de volta." }
  },
  controls: { stop: { label: "Batente", options: { left: "Mais à esquerda", drawn: "Como no desenho", right: "Mais à direita" } } },
  closed: "Bomba",
  readouts: { c: "Trava", b: "Balde", n: "Cursos" },
  how: [
    "O eixo e o braço nele, chamado came, giram o tempo todo. A roda grande é solta no eixo, então não precisa acompanhá-lo. Quando a came chega, ela encontra o gancho da trava vermelha e arrasta a roda. A roda enrola a corda e levanta o balde.",
    "Enquanto a roda gira, a cauda da trava sobe até o batente embaixo da viga. O batente empurra a cauda para trás, então o gancho se inclina para fora e escorrega da ponta da came. Agora a roda está livre. O balde pesado cai e gira a roda de volta, até o balde descansar embaixo. A came continua e agarra de novo na volta seguinte.",
    "Experimente mover o batente mais para a esquerda, depois mais para a direita. Observe até onde o balde sobe antes de a trava soltar. Escolha Fechada para ver a bomba como ela é vista por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O barril da bomba, o segundo suporte atrás da roda e o formato da came foram inventados. Brown desenha cordas dos dois lados da roda; aqui uma corda pende do lado esquerdo da borda. Uma mola leve, que não aparece, mantém a trava para trás contra um pino pequeno da roda. A máquina que gira o eixo foi deixada de fora. A escolha da posição do batente foi acrescentada para mostrar o que ela muda.",
  values: { "Hooked": "Presa", "Free": "Livre", "Waiting": "Esperando" },
  text: "Um método de acionar uma bomba alternativa por movimento rotativo. Uma corda, que leva a haste da bomba, é presa à roda A, que corre solta sobre o eixo. O eixo leva uma came, C, e tem um movimento rotativo contínuo. A cada revolução a came agarra a trava em gancho B, presa à roda, e a arrasta, junto com a roda, e levanta a corda até que, ao bater a extremidade da trava no batente fixo acima, a trava é solta e a roda é devolvida pelo peso do balde da bomba."
});
