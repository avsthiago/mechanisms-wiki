M507.tr(49, {
  title: "Catracas que giram para um lado a partir de um eixo oscilante",
  lede: "Um eixo deitado balança para a frente e para trás, como o cabo de uma bomba. Duas catracas transformam esse balanço em giro constante de um eixo em pé. O eixo em pé sempre gira para o mesmo lado, não importa para onde o cabo balance.",
  alt: "Duas engrenagens cônicas ficam frente a frente num eixo deitado e as duas engrenam com uma engrenagem cônica num eixo em pé, acima delas. Do lado de fora de cada engrenagem lateral há uma roda de catraca, e um braço no eixo leva uma lingueta que se apoia nela. Um cabo pende do meio do eixo deitado.",
  parts: {
    shaft: { name: "Eixo oscilante", note: "O cabo balança este eixo para um lado e depois para o outro. Os dois braços estão presos a ele e balançam junto." },
    gears: { name: "Engrenagens laterais e catracas", note: "Duas engrenagens soltas no eixo oscilante. Cada uma tem uma roda de dentes inclinados presa a ela, chamada de roda de catraca." },
    pawl: { name: "Linguetas", note: "Uma lingueta é um dedo que se apoia nos dentes da catraca. Ela empurra para um lado e escorrega para o outro. Observe a que fica vermelha: é a que está empurrando." },
    top: { name: "Eixo movido", note: "O eixo em pé, girado pelas duas engrenagens laterais, uma de cada vez. O ponteiro escuro mostra que ele sempre vai para o mesmo lado." }
  },
  controls: { swing: { label: "Balanço do cabo", presets: { 15: "Minúsculo", 40: "Pequeno", 90: "Largo" } } },
  speed: { label: "Velocidade do balanço", unit: " por min" },
  readouts: { in: "Cabo", out: "Em pé" },
  how: [
    "O cabo balança o eixo deitado para um lado e depois para o outro. Duas engrenagens inclinadas ficam soltas nesse eixo, frente a frente. As duas se encaixam numa terceira engrenagem no eixo em pé. Cada engrenagem solta tem uma roda de dentes inclinados presa a ela, chamada de roda de catraca.",
    "Um braço em cada ponta do eixo oscilante leva um dedo chamado de lingueta. Quando o eixo balança para um lado, uma lingueta pega um dente da catraca e empurra a engrenagem dela. A outra lingueta sobe pelos dentes inclinados e estala por cima deles. Quando o eixo volta, as linguetas trocam de trabalho. As duas engrenagens ficam em lados opostos da engrenagem em pé, então os dois empurrões a giram para o mesmo lado.",
    "A lingueta que está empurrando fica vermelha. Depois de cada mudança de sentido há uma pequena espera, enquanto a lingueta cai de novo sobre um dente. Experimente o balanço Minúsculo. As linguetas não alcançam mais o dente seguinte, então o eixo em pé para. Depois experimente Largo e compare."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não mostra cabo, então um foi acrescentado para balançar o eixo. A armação, a barra que segura o alto do eixo em pé, o disco com o ponteiro escuro, os tamanhos e o número de dentes foram inventados. Um eixo em pé de verdade continuaria a girar um pouco entre os empurrões. Aqui ele para na hora.",
  values: { " turns": " voltas" },
  text: "O movimento circular alternado do eixo horizontal produz um movimento rotativo contínuo do eixo vertical, por meio das rodas de catraca presas às engrenagens cônicas, estando os dentes de catraca das duas rodas dispostos em sentidos opostos e as linguetas agindo em sentidos opostos. As engrenagens cônicas e as rodas de catraca são soltas no eixo, e as linguetas estão presas a braços firmemente fixados no eixo."
});
