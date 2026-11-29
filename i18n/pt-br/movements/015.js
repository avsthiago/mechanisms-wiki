M507.tr(15, {
  title: "Polias de White",
  lede: "Dois cadernais, cada um com uma roda cortada com três sulcos de tamanhos diferentes. Uma só corda vai e volta entre eles, então seis cordas dividem o peso. Os sulcos têm tamanhos tais que cada roda gira inteira, como uma peça só, e a corda nunca esfrega.",
  alt: "Dois cadernais, um pendurado numa viga e outro carregando um peso. Cada um tem uma roda com três sulcos que diminuem de tamanho. Uma só corda vai e volta entre os sulcos e desce até um pequeno guincho.",
  parts: {
    upper: { name: "Cadernal de cima", note: "Fica pendurado na viga e não se mexe. A ponta da corda é amarrada embaixo dele." },
    lower: { name: "Cadernal de baixo", note: "Segura o peso e sobe junto com ele." },
    sheaves: { name: "Rodas com sulcos", note: "Cada roda tem três sulcos. A de baixo tem os tamanhos 1, 3 e 5, a de cima 2, 4 e 6. A faixa escura mostra que elas giram." },
    rope: { name: "Corda", note: "Uma corda comprida, da ponta amarrada até o guincho. Cada trecho tem uma marca vermelha: quanto mais perto do guincho, mais rápido ele anda." },
    weight: { name: "Peso", note: "100 kg, divididos entre as seis cordas que seguram o cadernal de baixo." },
    winch: { name: "Guincho", note: "Enrola a corda. Faz o trabalho de uma mão puxando." }
  },
  controls: { k: { label: "Cada cadernal tem", options: { solid: "Uma roda com sulcos", loose: "Polias soltas" } } },
  readouts: { r: "Corda puxada", l: "Peso levantado" },
  how: [
    "Conte as cordas entre os dois cadernais. São seis, e as seis seguram o cadernal de baixo. Então o guincho só precisa puxar um sexto do peso.",
    "Agora levante o peso um pouco, digamos 1 cm. Todas as cordas entre os cadernais precisam ficar 1 cm mais curtas. Comece pela ponta amarrada. A primeira corda precisa de 1 cm, então 1 cm de corda passa pelo primeiro sulco de baixo. A corda seguinte também precisa do 1 cm dela, então 2 cm passam pelo primeiro sulco de cima. Depois 3, 4, 5 e 6 cm. É por isso que o guincho recolhe 6 cm.",
    "Um sulco com o dobro do tamanho leva o dobro de corda numa volta. Então sulcos de tamanhos 1, 3 e 5 embaixo, e 2, 4 e 6 em cima, deixam cada roda girar como uma peça sólida, sem esfregar. Experimente as polias soltas: todas têm o mesmo tamanho, então cada uma precisa girar na sua própria velocidade."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown dá a força como 1 para 7. Contando as cordas no desenho dele, seis seguram o cadernal de baixo, o que dá 1 para 6, e é isso que o modelo mostra. Brown deixa a ponta da corda solta; um pequeno guincho foi acrescentado para puxá-la. O peso, os tamanhos e o lugar onde a ponta da corda é amarrada foram inventados. Rodas de verdade ainda esfregam um pouco nos pinos.",
  text: "Representa o que se conhece como polias de White, que podem ser feitas com polias soltas separadas, ou com uma série de sulcos cortados num bloco maciço, sendo os diâmetros proporcionais à velocidade da corda; isto é, 1, 3 e 5 para um bloco, e 2, 4 e 6 para o outro. Força como 1 para 7."
});
