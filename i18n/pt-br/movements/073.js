M507.tr(73, {
  title: "Acionamento de catraca por mola",
  lede: "Uma roda gira o tempo todo, mas a roda dentada na frente dela avança só um dente a cada volta. Um dedo elástico na roda que gira é pressionado contra os dentes por uma mola forte e fixa. Isso dá um passo pequeno e seguro uma vez por volta.",
  alt: "Um disco redondo grande com uma roda dentada menor na frente, no mesmo eixo. Uma mola fina e curva é fixa no disco perto da borda, com a ponta em gancho. Uma mola curva mais forte sobe de um bloco fixo, embaixo à esquerda, e a ponta dela repousa nos dentes.",
  parts: {
    drive: { name: "Roda motora", note: "O disco grande. Ele gira solto no eixo e leva o dedo elástico em volta com ele." },
    wheel: { name: "Roda de catraca", note: "Uma roda com dentes inclinados, chamada catraca. Ela é fixa no eixo. Observe o dente vermelho avançar." },
    finger: { name: "Dedo elástico", note: "Uma mola fina e dobrada, fixa na roda motora. Sozinha, ela fica longe dos dentes. Observe a ponta em gancho." },
    spring: { name: "Mola forte", note: "Fixa no bloco. Ela aperta o dedo contra os dentes quando ele passa. A ponta dela também descansa nos dentes, para a roda não voltar." }
  },
  controls: { dir: { label: "Girar a roda motora", options: { fwd: "Para a frente", back: "Para trás" } } },
  readouts: { turns: "Roda motora", teeth: "Roda de catraca" },
  how: [
    "O disco grande gira o tempo todo e leva o dedo elástico fino em volta com ele. Na maior parte da volta, a ponta em gancho do dedo fica longe dos dentes. A roda de catraca fica parada.",
    "Do lado esquerdo, o dedo desliza por baixo da mola forte. A mola forte é bem mais rígida, então ela aperta a ponta do dedo para dentro de um vão entre os dentes. Agora a ponta empurra um dente, e a roda de catraca gira com o disco. Assim que a ponta passa do fim da mola forte, o dedo volta para fora com um salto e a roda de catraca para. A ponta da mola forte cai entre os dentes e a segura ali.",
    "Assim, a roda de catraca anda um dente a cada volta do disco. Experimente Para trás. A ponta ainda é apertada contra os dentes, mas agora ela desliza pelas rampas, e a roda de catraca não se mexe nada."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A placa, a base, os tamanhos e o número de dentes foram inventados. A ponta da mola forte é dobrada um pouco mais para dentro que no desenho, para poder descansar entre os dentes. A ponta do dedo é larga, para a mola forte poder apertá-la enquanto o resto do dedo passa por trás.",
  values: { " turn": " volta", " turns": " voltas", " tooth": " dente", " teeth": " dentes" },
  text: "À roda motora, D, está presa uma mola dobrada, B; outra mola, C, está presa a um suporte fixo. Quando a roda D gira, a mola B passa por baixo da mola forte C, que a pressiona contra um dente da roda de catraca A, a qual é assim obrigada a girar. A mola de trava B, sendo solta ao escapar da mola forte C, deixa a roda A em repouso até D dar outra revolução. A mola C serve de trava."
});
