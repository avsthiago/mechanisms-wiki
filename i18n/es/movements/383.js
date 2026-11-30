M507.tr(383, {
  title: "Rodillos para aprestar tela",
  lede: "La tela se enrolla de un rodillo a otro. Por el camino pasa sobre un cilindro giratorio cubierto de cepillos. Los cepillos aprestan la tela, es decir, la alisan y la terminan.",
  alt: "Un armazón arqueado que sujeta un rodillo arriba, un rodillo abajo y un cilindro de cepillos en el medio. Una tira de tela va desde el rodillo de arriba, rodea el lado izquierdo del cilindro, hasta el rodillo de abajo.",
  parts: {
    frame: { name: "Armazón", note: "Dos placas laterales arqueadas que sujetan los tres ejes. No se mueven." },
    roller: { name: "Rodillos", note: "El rodillo de arriba suelta la tela y el de abajo la recoge. Sus capas de tela se hacen más gruesas o más delgadas a medida que la tela se mueve." },
    cyl: { name: "Cilindro de cepillos", note: "Un tambor con cepillos por todo su borde. Fíjate en el único cepillo rojo mientras da vueltas." },
    cloth: { name: "Tela", note: "La tira de tela. Rodea el lado izquierdo del cilindro, así que los cepillos la tocan." }
  },
  controls: { ratio: { label: "Giro del cilindro de cepillos", options: { "1": "Con la tela", "2.5": "Más rápido", "-1.5": "Contra la tela" } } },
  speed: { label: "Velocidad de la tela" },
  readouts: { top: "Rodillo de arriba", cyl: "Cilindro", bot: "Rodillo de abajo" },
  how: [
    "La tela va desde el rodillo de arriba, rodea el lado izquierdo del cilindro y baja hasta el rodillo de abajo. Los cepillos la cepillan al pasar. Los dos rodillos giran en el mismo sentido mientras la tela se mueve.",
    "La tela se mueve a una velocidad constante. El rodillo del que sale se hace más delgado, así que tiene que girar cada vez más rápido para mantener esa velocidad. El rodillo en el que se enrolla se hace más grueso, así que gira cada vez más despacio. Cuando un rodillo está casi vacío, la tela corre hacia el otro lado.",
    "El cilindro de cepillos puede girar con la tela, más rápido que la tela o contra ella. Prueba cada uno. Las opciones más rápida u opuesta hacen que los cepillos froten la tela de lado a lado, y eso es lo que la apresta."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibuja un corte por el armazón. El arco, el grosor de la tela y los tamaños se inventaron. La tela se dibuja mucho más gruesa que la tela real para que los rodillos cambien de tamaño de forma visible. Cuando un rodillo está casi vacío, el modelo simplemente hace correr la tela hacia el otro lado. El cilindro se dibuja con bloques de cepillo por todo su borde.",
  values: {},
  text: "Representa los elementos principales de la maquinaria para aprestar tela y urdimbres, formada por dos rodillos, de uno a otro de los cuales se enrolla el hilo o la tela, y un cilindro interpuesto cuya periferia es lisa o está armada con cepillos, cardenchas u otros artificios, según la naturaleza del trabajo que se haga. Estos elementos se usan en máquinas para encolar urdimbres, en batanes de cardar para aprestar géneros de lana, y en la mayoría de las máquinas para el acabado de tejidos."
});
