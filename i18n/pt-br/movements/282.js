M507.tr(282, {
  title: "Barra com fenda, setor e cremalheiras",
  lede: "Um disco que gira balança uma barra comprida, em pé, de um lado para o outro. A ponta de baixo desliza uma barra dentada para a frente e para trás. A ponta de cima puxa um cordão que levanta e baixa um peso. Um giro constante vira dois vaivéns ao mesmo tempo.",
  alt: "Uma armação com dois montantes e uma peça curva no alto. Na frente, uma barra comprida, articulada perto da base, tem uma fenda. Um pino num disco atrás dela corre na fenda. Os dentes de um leque, na parte de baixo da barra, engrenam numa barra dentada deitada na base da armação. Um cordão, saindo do alto da barra, passa por uma polia à direita até um peso pendurado.",
  parts: {
    disc: { name: "Disco", note: "Gira com velocidade constante no eixo. Tem três furos para o pino, a distâncias diferentes do centro." },
    pin: { name: "Pino", note: "Sai do disco e corre para cima e para baixo na fenda da barra enquanto dá a volta. Observe-o empurrar a barra de um lado para o outro." },
    bar: { name: "Barra com fenda", note: "Balança num pino perto da base. O leque de dentes na ponta de baixo é chamado setor. Um pino perto do alto corre na fenda curva da armação para firmá-la." },
    rack: { name: "Barra dentada", note: "Uma barra com dentes no alto, chamada cremalheira. O setor rola sobre ela e a desliza para a frente e para trás pelas guias." },
    weight: { name: "Cordão e peso", note: "O cordão é amarrado no alto da barra. Quando a barra se inclina para longe da polia, o peso sobe, e quando ela se inclina de volta, o peso desce." }
  },
  controls: { r: { label: "Furo do pino", options: { "30": "De dentro", "45": "Do meio", "60": "De fora" } } },
  readouts: { tilt: "Barra", rack: "Cremalheira" },
  how: [
    "O pino do disco anda num círculo. Ele fica numa fenda comprida da barra, então pode deslizar ao longo da barra, mas não de lado. Cada vez que ele vai para um lado, empurra a barra junto. A barra balança de um lado para o outro no pino perto da base.",
    "As duas pontas da barra se movem em sentidos opostos. Quando o alto se inclina para a esquerda, o leque de dentes de baixo vai para a direita e rola a cremalheira para a direita. Ao mesmo tempo, a ponta de cima puxa o cordão para longe da polia e o peso sobe. O alto está bem mais longe do pivô que os dentes, então anda bem mais.",
    "O disco gira sempre na mesma velocidade, mas a barra não. Ela anda mais rápido quando o pino passa pelo meio e vai parando até zero em cada ponta. Experimente o furo de dentro e depois o de fora, e compare quanto a cremalheira e o peso andam."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os trilhos que levam o eixo do disco e o pivô da barra, as guias da cremalheira e o suporte da polia foram inventados. Brown mostra só um furo para o pino no disco. Os outros dois foram acrescentados para o controle. A fenda curva no alto da armação é lida como uma guia para um pino da barra. O peso pende um pouco mais baixo que no desenho, para nunca chegar à polia.",
  values: {},
  text: "Pela rotação do disco, no qual está fixado um pino que trabalha numa fenda da barra vertical, que gira sobre um centro perto da base, as duas pontas da barra são levadas a percorrer um trajeto, e o setor dentado produz um movimento retilíneo alternado na barra horizontal de baixo, e também um movimento vertical alternado do peso."
});
