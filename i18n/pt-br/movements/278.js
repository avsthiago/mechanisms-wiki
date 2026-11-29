M507.tr(278, {
  title: "Trava de segurança do elevador",
  lede: "Uma plataforma de elevador sobe e desce entre dois postes com dentes de serra. Se a corda se romper, duas travas, chamadas linguetas de apoio, saltam para dentro dos dentes. A plataforma cai só um pouco e fica presa com segurança.",
  alt: "Dois postes altos com dentes de serra nas bordas de dentro. Entre eles, uma armação de plataforma pende de uma corda por um pino comprido. Uma mola curva fica sob o alto da armação, e duas alavancas dobradas (alavancas angulares) ligam o pino a duas barras curtas voltadas para os dentes.",
  parts: {
    platform: { name: "Plataforma", note: "A parte de cima da plataforma do elevador. Ela desliza para cima e para baixo entre os postes." },
    posts: { name: "Postes dentados", note: "Dois postes fixos com dentes de serra ao longo das bordas de dentro. Cada dente tem o topo plano para uma trava pousar." },
    pin: { name: "Corda e pino", note: "A corda é amarrada a um pino comprido que passa pelo alto da plataforma. Enquanto a corda puxa, o pino fica no alto." },
    spring: { name: "Mola", note: "Uma tira de aço dobrada sob o alto da plataforma. Ela empurra o pino para baixo o tempo todo." },
    levers: { name: "Alavancas angulares", note: "Cada uma é uma alavanca dobrada num canto, chamada alavanca angular. Ela gira num pino. Uma ponta é movida pelo pino e a outra move uma trava." },
    pawls: { name: "Linguetas de apoio", note: "Duas barras curtas que seguram a plataforma no alto. Elas deslizam em fendas nos lados da plataforma. Observe-as quando a corda se romper." }
  },
  controls: { rope: { label: "Corda", options: { whole: "Inteira", cut: "Rompida" } } },
  speed: { label: "Sobe e desce", unit: " por min" },
  readouts: { c: "Travas", d: "Queda" },
  how: [
    "A corda sustenta a plataforma por um pino. O pino puxa para cima contra uma mola curva. A ponta de baixo dele segura as pontas de dentro de duas alavancas angulares. Assim as pontas de fora mantêm as duas linguetas de apoio recolhidas, longe dos dentes.",
    "Se a corda se rompe, nada mais puxa o pino para cima. A mola o empurra para baixo. As alavancas giram, e as pontas de baixo delas empurram as linguetas de apoio para os lados, para dentro dos dentes. A plataforma começa a cair, mas cada lingueta pousa no topo plano do dente seguinte, mais abaixo.",
    "A queda nunca é maior que o vão entre dois dentes. Experimente romper a corda em momentos diferentes e leia quanto a plataforma cai. Depois conserte a corda e as linguetas de apoio se recolhem."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O piso da plataforma, os suportes que levam as alavancas e o chão foram acrescentados. Os tamanhos, o espaço entre os dentes e o quanto a plataforma anda foram inventados. No desenho, as pontas das alavancas apenas encostam no pino. Aqui elas correm em dois pinos transversais pequenos, dentro de fendas, para poderem girar.",
  values: { "pulled in": "recolhidas", "pulling in": "recolhendo", "holding": "segurando", "pushed out": "para fora", " cm": " cm" },
  text: "Trava de segurança de C. R. Otis para a plataforma de um aparelho de elevação. A são os montantes fixos, e B é a parte de cima da plataforma, que trabalha entre eles. A corda, a, pela qual a plataforma é içada, está presa por um pino, b, e uma mola, c, e o pino está ligado, por duas alavancas em cotovelo, a duas linguetas, d, que trabalham em catracas fixadas aos montantes, A. O peso da plataforma e a tensão da corda mantêm as linguetas fora das catracas ao se içar ou baixar a plataforma, mas, no caso de rompimento da corda, a mola, c, empurra para baixo o pino, b, e as pontas presas das alavancas, e assim empurra as linguetas contra as catracas e detém a descida da plataforma."
});
