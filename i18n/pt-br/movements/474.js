M507.tr(474, {
  title: "Eolípila de Hero",
  lede: "Uma bola oca gira sobre dois canos, acima de uma panela de água fervendo. O vapor enche a bola e sai com força por braços dobrados, e a bola gira para o lado contrário. Foi feita no Egito antigo há mais de 2000 anos e muitas vezes é chamada de primeira máquina a vapor.",
  alt: "Uma panela redonda com tampa, sobre quatro pernas curvas, em cima de um pequeno fogo. Dois canos verticais sobem da tampa e seguram uma bola entre eles. Quatro braços dobrados saem em volta da bola, e o vapor sopra das pontas deles.",
  parts: {
    pot: { name: "Caldeira", note: "Uma panela fechada com água sobre o fogo. O vapor não tem para onde ir a não ser para cima pelos dois canos." },
    ball: { name: "Bola", note: "Oca e livre para girar nas pontas dos dois canos. O vapor a enche dos dois lados." },
    arms: { name: "Braços dobrados", note: "Canos curtos com uma dobra em ângulo reto na ponta. Cada um esguicha vapor de lado, ao longo do círculo. Observe o anel vermelho num deles para contar as voltas." },
    fire: { name: "Fogo", note: "Aquece a água. Um fogo maior faz vapor mais rápido, então o vapor lá dentro empurra mais forte." }
  },
  controls: { fire: { label: "Fogo", options: { low: "Baixo", high: "Alto" } } },
  speed: false,
  readouts: { w: "Bola", p: "Vapor" },
  how: [
    "O fogo ferve a água na panela fechada. O vapor sobe pelos dois canos e entra na bola. A única saída é pelos braços dobrados, então ele sai em quatro jatos pelas pontas deles.",
    "Quando um jato de vapor é empurrado para fora de um braço, o braço é empurrado para o lado contrário. Esse empurrão se chama reação. Os quatro jatos apontam para o mesmo lado ao redor, então os quatro empurrões giram a bola no sentido oposto. A bola acelera até o ar e o atrito nos canos a segurarem tão forte quanto os jatos empurram.",
    "Observe-a sair do repouso enquanto o vapor se acumula. Depois experimente um fogo baixo e um alto, e compare a velocidade com que o anel vermelho dá a volta."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O fogo sob a panela, o número de braços e todos os tamanhos foram inventados. Os números do vapor são só uma indicação. O modo como a bola acelera é simplificado: um empurrão constante dos jatos contra uma resistência que cresce com a velocidade.",
  values: { " rpm": " rpm", " kPa": " kPa" },
  keep: ["kPa"],
  text: "Eolípila ou brinquedo a vapor de Hero, descrito por Hero de Alexandria, 130 anos a.C., e hoje considerado a primeira máquina a vapor, de cuja forma rotativa se pode considerar uma representação. Do vaso de baixo, ou caldeira, sobem dois canos que conduzem o vapor ao vaso globular de cima e formam os pivôs sobre os quais o dito vaso é feito girar, no sentido das setas, pela saída do vapor por vários braços dobrados. Funciona pelo mesmo princípio do moinho de Barker, 438 desta tabela."
});
