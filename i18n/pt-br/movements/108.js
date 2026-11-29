M507.tr(108, {
  title: "Cilindro de ranhuras cruzadas",
  lede: "Um cilindro tem duas ranhuras que o contornam em sentidos opostos, então se cruzam. Um pequeno ponteiro corre na ranhura e desliza por uma haste. O cilindro só gira para um lado, mas o ponteiro sobe e depois desce de volta numa velocidade constante.",
  alt: "Um cilindro vertical entre uma placa de cima e uma de baixo, com ranhuras escuras que se cruzam na superfície formando losangos. Uma engrenagem fica embaixo dele. Uma haste à esquerda leva um bloco deslizante com um braço que termina num ponteiro vermelho tocando o cilindro.",
  parts: {
    cyl: { name: "Cilindro ranhurado", note: "A peça que move tudo. As ranhuras escuras o contornam nos dois sentidos e se juntam nas pontas, formando uma única pista fechada e comprida. A engrenagem embaixo o faz girar." },
    shoe: { name: "Ponteiro", note: "Uma sapata pontuda que corre na ranhura. Observe-o: ele é empurrado para cima num sentido, depois para baixo no outro. É comprido o bastante para não pegar o caminho errado onde as ranhuras se cruzam." },
    carriage: { name: "Bloco deslizante", note: "Um bloco que desliza pela haste vertical e leva o ponteiro. Só consegue andar direto para cima e para baixo." }
  },
  controls: { turns: { label: "Ranhuras", options: { "2": "Bem afastadas", "3": "Médias", "4": "Bem juntas" } } },
  readouts: { t: "Cilindro", s: "Ponteiro" },
  values: { " turns": " voltas" },
  how: [
    "Observe o ponteiro vermelho. Ele fica numa ranhura do cilindro, e o bloco a que está preso só consegue deslizar para cima e para baixo pela haste. Conforme o cilindro gira, a ranhura empurra o ponteiro.",
    "Uma ranhura sobe pelo cilindro como a rosca de um parafuso. Quando chega à ponta, ela faz uma curva e sobe de volta no outro sentido. Assim o ponteiro é levado até o alto e depois de volta até embaixo, na mesma velocidade constante. Onde as duas ranhuras se cruzam, o ponteiro segue em frente.",
    "O cilindro nunca muda de sentido. Experimente Bem afastadas, depois Bem juntas. Ranhuras juntas pedem mais voltas a cada trajeto, então o ponteiro anda mais devagar."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A armação, a haste, o bloco deslizante, a engrenagem e todas as medidas foram inventados. Brown mostra ranhuras cortadas. Aqui elas são desenhadas como faixas escuras em relevo, com o ponteiro apoiado nelas. As ranhuras têm cantos arredondados nas pontas para o ponteiro virar de forma suave. A escolha de quanto as ranhuras ficam afastadas foi acrescentada.",
  text: "Movimento retilíneo alternado uniforme a partir do movimento rotativo uniforme de um cilindro, no qual são cortadas roscas ou ranhuras invertidas, que necessariamente se cruzam duas vezes a cada revolução. Um ponto inserido na ranhura percorrerá o cilindro de ponta a ponta."
});
