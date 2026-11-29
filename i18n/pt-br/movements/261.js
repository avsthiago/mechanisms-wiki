M507.tr(261, {
  title: "Peso com descida curta",
  lede: "Um disco que gira faz um peso subir e descer numa corda. A corda também é enrolada num tambor no disco. Então cada subida é maior que cada descida, e o peso sobe um pouco a cada volta.",
  alt: "Um disco gira num suporte preso a uma parede. Um elo liga um pino do disco a um braço que balança num pivô no alto da parede. Uma polia na ponta do braço leva uma corda. Uma ponta da corda pende até um peso, e a outra desce até um tambor no disco.",
  parts: {
    disc: { name: "Disco", note: "Gira num suporte preso à parede. Um pino de manivela nele move o elo." },
    link: { name: "Elo", note: "Liga o pino da manivela ao braço oscilante, então o braço balança para cima e para baixo uma vez a cada volta." },
    arm: { name: "Braço oscilante e polia", note: "Gira num pivô no alto da parede e leva a polia na ponta de lá. A corda passa pela polia." },
    drum: { name: "Tambor", note: "Um tambor pequeno na frente do disco. Ele enrola a corda enquanto gira. Observe a faixa vermelha na borda dele." },
    cord: { name: "Cordão", note: "Amarrado ao tambor, passa pela polia e desce até o peso." },
    w: { name: "Peso", note: "Pende do cordão. Observe quanto ele sobe e quanto ele desce." }
  },
  controls: { end: { label: "Ponta do cordão", options: { drum: "No tambor que gira", still: "Presa e parada" } } },
  readouts: { u: "Última subida", d: "Última descida" },
  how: [
    "Gire o disco e o elo balança o braço para cima e para baixo. A polia no braço levanta o cordão e o solta de novo. O peso sobe e desce, muito mais do que a polia se move.",
    "Quando a polia sobe, ela recolhe cordão dos dois lados ao mesmo tempo. Então o peso sobe o dobro do que a polia. Ao mesmo tempo, o tambor continua enrolando um pouco de cordão a cada volta. Isso soma a cada subida e tira de cada descida, então o peso vai subindo aos poucos.",
    "Experimente \"Presa e parada\": o tambor para, como se o cordão estivesse amarrado num prego. Agora a subida e a descida são iguais. Depois volte para \"No tambor que gira\" e compare os indicadores."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os tamanhos, a parede e os suportes foram inventados. Presa e parada para o tambor, o que é o mesmo que a ideia de Brown de amarrar o cordão num ponto fixo. Enrolado no tambor, o peso logo chegaria à polia, então o modelo gira o disco para trás quando ele chega perto. Aí as descidas ficam maiores que as subidas até o peso estar baixo de novo.",
  values: {},
  text: "Um movimento combinado, em que o peso W se move na vertical com movimento de vaivém, sendo a descida mais curta que a subida. B é um disco giratório, que leva um tambor que enrola em si mesmo o cordão D. Um braço C está articulado ao disco e ao braço de cima A, de modo que, quando o disco gira, o braço A sobe e desce, oscilando no ponto G. Esse braço leva consigo a polia E. Suponha que soltemos o cordão do tambor e o amarremos a um ponto fixo, e então movamos o braço A para cima e para baixo: o peso W se moverá a mesma distância e, além disso, o movimento que o cordão lhe dá, isto é, o movimento será dobrado. Agora prendamos o cordão ao tambor e giremos o disco B, e o peso se moverá na vertical com o movimento de vaivém, no qual a descida será mais curta que a subida, porque o tambor está sempre recolhendo o cordão."
});
