M507.tr(239, {
  title: "Travas para uma engrenagem de dentes retos",
  lede: "Duas barras que balançam se apoiam nos dentes de uma engrenagem. Cada uma deixa a engrenagem girar num sentido e a impede de voltar. São duas maneiras de construir o mesmo tipo de trinco.",
  alt: "Uma engrenagem com dentes quadrados gira num eixo numa placa em pé. Um braço curvo preso por dobradiça à esquerda e uma barra reta presa por dobradiça à direita passam por cima da engrenagem, e cada um tem um nariz pontudo que cai num vão entre os dentes. Uma manivela na frente gira a engrenagem.",
  parts: {
    wheel: { name: "Engrenagem", note: "Uma engrenagem comum com dentes quadrados. A listra escura mostra quanto ela girou." },
    pull: { name: "Braço curvo", note: "Preso por dobradiça à esquerda. O nariz dele se prende num vão e é puxado quando a engrenagem tenta voltar. Fica vermelho enquanto segura." },
    push: { name: "Barra reta", note: "Presa por dobradiça à direita. O nariz dela é empurrado de volta para a dobradiça quando a engrenagem tenta voltar. Fica vermelha enquanto segura." },
    crank: { name: "Manivela", note: "Faz o papel de uma mão. Gira a engrenagem num sentido por um tempo, depois tenta girá-la de volta." }
  },
  controls: { use: { label: "Travas apoiadas na engrenagem", options: { both: "Ambas", pull: "Braço curvo", push: "Barra reta" } } },
  readouts: { hand: "Mão tenta", gear: "Engrenagem gira" },
  how: [
    "A manivela gira a engrenagem no sentido anti-horário. Cada dente levanta os narizes das duas travas ao passar, e eles caem no vão seguinte com um estalo. Depois a mão tenta girar a engrenagem de volta, no sentido horário. Ela para quase na hora. As leituras mostram um sinal de menos para o sentido horário.",
    "As duas travas seguram de jeitos diferentes. O braço curvo está preso por dobradiça abaixo e à esquerda do nariz. Quando a engrenagem tenta voltar, um dente arrasta o nariz para longe da dobradiça, e isso só puxa o nariz mais fundo no vão. A barra reta está presa à direita. Um dente empurra o nariz dela direto de volta para a dobradiça, e uma barra não consegue encurtar, então ela trava.",
    "No sentido anti-horário é diferente. Um dente empurra cada nariz para o outro lado, e o nariz pode subir e passar por cima. Experimente só o braço curvo, depois só a barra reta. Cada um segura a engrenagem sozinho."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só a engrenagem e as duas travas. A placa em pé, os pinos das dobradiças, a manivela e o número de dentes foram inventados, e o formato dos narizes foi ajustado para cada um ficar assentado num vão. Uma trava que está desligada é simplesmente retirada.",
  values: {},
  text: "Um arranjo de travas para uma engrenagem de dentes retos."
});
