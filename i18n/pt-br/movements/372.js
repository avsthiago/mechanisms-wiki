M507.tr(372, {
  title: "Dinamômetro de White",
  lede: "Um dinamômetro mede quanta potência uma máquina gasta para girar. Aqui, a potência passa por quatro engrenagens cônicas presas num aro. A força no aro mostra como a máquina é difícil de mover, e um peso pendurado a mede.",
  alt: "Um eixo deitado entre dois postes verticais. No meio, quatro engrenagens cônicas iguais formam um quadrado: duas no eixo e duas acima e abaixo dele. Um aro largo em volta delas leva as engrenagens de cima e de baixo. Uma cinta do aro sustenta uma pilha de pesos. À direita, um tambor fora do poste tem uma cinta de freio por cima, com um peso numa ponta.",
  parts: {
    shaft: { name: "Eixo motor", note: "Girado pela manivela. A engrenagem cônica da esquerda é presa a ele." },
    output: { name: "Engrenagem movida e tambor", note: "A engrenagem cônica da direita gira solta no eixo, com um tambor na luva dela. Ela gira ao contrário do eixo. Observe a marca vermelha no tambor." },
    hoop: { name: "Aro", note: "Uma armação que poderia girar livre no meio do eixo. Leva as engrenagens de cima e de baixo em pinos. O peso a mantém parada." },
    planets: { name: "Engrenagens do aro", note: "As engrenagens cônicas de cima e de baixo. Elas giram nos pinos e passam o giro da engrenagem da esquerda para a da direita." },
    weight: { name: "Cinta e pesos", note: "Uma cinta enrolada no aro. Os pesos nela mantêm o aro parado. Quanto mais peso é preciso, mais potência está passando." },
    brake: { name: "Freio", note: "Uma cinta que esfrega no tambor, apertada pelo próprio peso. Ela representa a máquina que está sendo movida." }
  },
  controls: { load: { label: "Peso do freio", options: { low: "Leve", mid: "Médio", high: "Pesado" } } },
  readouts: { rpm: "Eixo", w: "Peso no aro", p: "Potência" },
  how: [
    "Gire a manivela e o eixo gira a engrenagem cônica da esquerda. Essa engrenagem gira as de cima e de baixo, e elas giram a da direita no sentido oposto. A engrenagem da direita move o tambor, e o freio no tambor representa a máquina que está sendo testada.",
    "As engrenagens de cima e de baixo andam no aro. Quanto mais difícil é girar a máquina, mais forte elas empurram o aro junto com o eixo. A cinta e os pesos o seguram. Quando o aro fica parado, o peso nele mede o empurrão. Com engrenagens iguais, o empurrão no aro é o dobro da força de giro que está passando.",
    "Experimente um freio leve e depois um pesado, e veja os pesos do aro mudarem. Depois mude a velocidade. O peso continua o mesmo, mas a potência sobe, porque potência é o empurrão vezes a velocidade."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A manivela, o tambor e o freio, a cinta e os pesos, os pinos e o cubo dentro do aro, a base, os tamanhos e o número de dentes foram inventados. O aro de Brown fica mais justo em volta das engrenagens; aqui ele é um pouco maior para as engrenagens de cima e de baixo passarem sem tocá-lo ao girar. A leitura de potência usa um tamanho inventado para o aro e deixa de fora o atrito nas engrenagens.",
  values: {},
  text: "Dinamômetro de White, para determinar a quantidade de potência necessária para dar movimento rotativo a qualquer peça de mecanismo. As duas engrenagens cônicas horizontais ficam numa armação em forma de aro, que gira livremente no meio do eixo horizontal, no qual há duas engrenagens cônicas verticais que engrenam nas horizontais, uma fixa e a outra solta no eixo. Suponha que o aro seja mantido parado: o movimento dado a qualquer das engrenagens cônicas verticais será transmitido, pelas engrenagens horizontais, à outra vertical; mas se o aro puder girar, ele girará com a engrenagem vertical posta em movimento, e a quantidade de potência necessária para mantê-lo parado corresponderá à transmitida pela primeira engrenagem, e uma correia presa à sua periferia indicará essa potência pelo peso necessário para mantê-lo parado."
});
