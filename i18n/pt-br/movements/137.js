M507.tr(137, {
  title: "Excêntrico de expansão",
  lede: "Uma came irregular gira num eixo entre dois roletes pequenos. Os roletes ficam num braço em forquilha, então o braço é levantado e solto enquanto a came dá a volta. Uma haste no braço move a válvula de gaveta de uma máquina a vapor.",
  alt: "Um disco irregular num eixo fica entre duas rodinhas nas pontas de um braço em forma de C. Um braço comprido vai do C para a direita e termina num anel, com uma haste pendurada. Uma segunda haste pende da rodinha de baixo.",
  parts: {
    cam: { name: "Came no eixo", note: "Um disco irregular preso ao eixo. Ele é mais largo em algumas direções que em outras. O pino vermelho marca um lado. Observe-o dar a volta." },
    arm: { name: "Braço em forquilha", note: "Um braço em forma de C com um braço comprido para a direita. Ele só se move para cima e para baixo, porque as hastes embaixo deslizam em guias." },
    rollers: { name: "Roletes", note: "Duas rodinhas nas pontas do C. Uma rola em cima da came e outra embaixo. Elas nunca a largam." },
    rod: { name: "Haste da válvula", note: "Pende do anel na ponta do braço comprido. Numa máquina, ela moveria a válvula de gaveta para cima e para baixo." }
  },
  controls: { a: { label: "Forma da came", options: { "1.5": "Suave", "2.67": "Topo plano", "5.5": "Cheia de calombos" } } },
  readouts: { y: "Altura do braço", v: "Velocidade do braço" },
  how: [
    "O eixo gira a came. A came não é redonda, então empurra os dois roletes quando passa. Observe o pino vermelho.",
    "Um rolete fica em cima da came e outro embaixo. O vão entre eles é exatamente tão largo quanto a came, então os dois roletes a tocam o tempo todo. Quando a parte larga sobe, ela levanta o braço. Quando desce, o braço cai. As hastes embaixo deslizam em guias, então o braço vai reto para cima e para baixo e nunca para os lados.",
    "Os calombos fazem o braço acelerar e desacelerar pelo caminho. Experimente Suave, Topo plano e Cheia de calombos, e observe a velocidade do braço."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. As guias, o suporte atrás do eixo, a segunda haste sob o rolete de baixo, a base e as medidas foram inventados. A haste da válvula de Brown sai pela borda do desenho. A came tem uma forma tal que a largura dela nunca muda, o que mantém os dois roletes encostados. As três formas de came foram acrescentadas para comparar.",
  text: "Excêntrico de expansão usado na França para mover a válvula de gaveta de uma máquina a vapor. O excêntrico é fixado no eixo da manivela e comunica movimento ao braço oscilante em forquilha, em cuja parte de baixo está presa a haste da válvula."
});
