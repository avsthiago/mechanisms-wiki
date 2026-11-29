M507.tr(22, {
  title: "Polias penduradas, cada uma na sua corda",
  lede: "Várias polias ficam penduradas uma sobre a outra, cada uma numa laçada de corda própria. Cada polia divide a puxada pela metade, então três delas deixam você levantar oito vezes o que puxa. Em troca, o peso sobe bem devagar.",
  alt: "Uma viga com uma polia fixa na ponta direita. Abaixo dela, três polias penduradas numa linha inclinada, cada uma numa laçada de corda amarrada na viga e na polia de cima. Um peso fica pendurado na polia mais baixa, e a ponta solta da corda vai da polia fixa até um guincho com manivela.",
  parts: {
    frame: { name: "Polia de cima", note: "Fixa embaixo da viga. Ela só vira a corda, para você puxar para baixo em vez de para cima." },
    pulleys: { name: "Polias móveis", note: "Cada uma fica pendurada na sua própria laçada de corda. Cada uma sobe metade da velocidade da que está acima dela." },
    rope: { name: "Cordas", note: "Cada laçada é amarrada na viga numa ponta e na polia de cima na outra. Observe a marca vermelha para ver quanto a ponta solta é puxada." },
    weight: { name: "Peso", note: "100 kg, pendurados na polia mais baixa. Ele sobe mais devagar que todos." },
    winch: { name: "Guincho", note: "Um tambor girado por uma manivela. Ele recolhe a ponta solta da corda, para você ver quanta corda é puxada." }
  },
  controls: { n: { label: "Polias móveis" } },
  readouts: { r: "Corda puxada", l: "Peso levantado" },
  how: [
    "Olhe a polia mais baixa. Ela fica pendurada numa laçada de corda. Uma ponta é amarrada na viga e a outra na polia de cima. Então duas cordas a seguram, e cada uma carrega metade do peso.",
    "A polia de cima faz o mesmo. Ela só precisa segurar essa metade, e as duas cordas dela dividem de novo. Com 3 polias, 100 kg viram 50, depois 25, depois 12,5 kg na sua mão. São 2 × 2 × 2 = 8 vezes menos.",
    "Agora observe as velocidades. Cada polia sobe metade da velocidade da que está acima. Puxe 8 cm de corda e as polias sobem 4 cm, 2 cm e 1 cm. Experimente 2 polias, depois 4, e compare quanto o peso anda."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que mostra 3 polias móveis; o controle também deixa você experimentar 2 ou 4. Brown deixa a ponta da corda pendurada; aqui ela desce reta até um guincho. O guincho, as armações em volta das polias, os anéis e o peso foram inventados. Polias de verdade esfregam nos pinos e têm peso próprio, então uma puxada real é um pouco maior.",
  text: "São diferentes arranjos de polias. A seguinte regra se aplica a essas polias: num sistema de polias em que cada polia é abraçada por um cordão preso numa ponta a um ponto fixo e na outra ao centro da polia móvel, o efeito do conjunto será igual ao número 2, multiplicado por si mesmo tantas vezes quantas forem as polias móveis do sistema."
});
