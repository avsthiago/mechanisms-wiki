M507.tr(440, {
  title: "Calha basculante",
  lede: "Uma calha dividida em duas metades balança num pino como uma gangorra. Um fio constante de água enche uma metade até o peso dela virar a calha. A água sai e a outra metade vai para baixo do fio. A calha continua balançando sozinha e pode ser usada para contar água.",
  alt: "Uma calha comprida dividida no meio, equilibrada num pino entre dois postes numa base. A água cai de uma bica na metade de cima enquanto a metade de baixo despeja a sua água.",
  parts: {
    frame: { name: "Armação", note: "A base e dois postes que seguram o pino em que a calha gira. Ela não se mexe." },
    trough: { name: "Calha", note: "Duas caixas abertas unidas pelas pontas. Ela vira para um lado, depois para o outro, e cada metade despeja a água quando fica baixa." },
    ridge: { name: "Divisória", note: "A borda de cima da parede entre as metades. Observe-a balançar: a água cai de um lado dela ou do outro." }
  },
  controls: { flow: { label: "Água despejada", presets: { 1: "Um fio", 2: "Constante", 4: "Bastante" } } },
  readouts: { t: "Inclinação", n: "Viradas", o: "Água que saiu" },
  how: [
    "A água cai da bica na metade de cima da calha. A metade tem uma ponta fechada ao lado do pino, então a água se junta ali. Enquanto enche, o peso dela puxa esse lado para baixo.",
    "Quando o peso vence, a calha vira e para num bloco. A metade cheia agora está embaixo e a água sai pela ponta aberta. No mesmo instante a divisória balança para o outro lado, então o fio cai na outra metade, que agora está em cima.",
    "Essa metade enche e vira por sua vez, e assim por diante. Cada virada despeja cerca da mesma quantidade de água, então contar as viradas mede a água. Experimente um fio, depois bastante, e compare quantas vezes ela vira."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A base, os postes, os blocos que param a calha e a bica foram inventados para ela ficar de pé. A parede da frente da calha foi feita transparente para você ver a água. O peso da calha e a quantidade de água necessária para virá-la foram escolhidos para o balanço funcionar. O nível da água é calculado a partir de como a água se acomoda nas metades inclinadas.",
  text: "Representa uma calha dividida transversalmente em partes iguais e apoiada num eixo por uma armação embaixo. Com a queda de água enchendo um lado da divisão, a calha vibra no seu eixo e, ao mesmo tempo que despeja a água, o lado oposto é trazido para baixo do fio e enchido, o que do mesmo modo produz a vibração da calha de volta. Foi usada como medidor de água."
});
