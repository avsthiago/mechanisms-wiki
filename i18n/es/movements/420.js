M507.tr(420, {
  title: "Martillo de campana",
  lede: "Un tirón de un alambre lanza un martillo contra una campana. Un resorte bajo el martillo lo levanta después y lo aparta. Con el martillo lejos del metal, la campana puede seguir sonando.",
  alt: "Un martillo en un brazo corto gira sobre una placa vertical fija a una base de madera. Un alambre va desde una manivela corta bajo el pivote hacia la izquierda. Un resorte de lámina curvo sube desde la base bajo el brazo del martillo. Una campana cuelga a la derecha de una viga.",
  parts: {
    hammer: { name: "Martillo", note: "Oscila sobre una clavija. Su cabeza golpea el lado de la campana cerca del borde. Fíjate en la cara roja que golpea la campana." },
    spring: { name: "Resorte", note: "Una tira curva de acero flexible bajo el brazo del martillo. Empuja el martillo hacia arriba y lo aparta de la campana." },
    wire: { name: "Alambre de tirar", note: "Atado a una manivela corta bajo la clavija. Un tirón seco lanza el martillo contra la campana." },
    bell: { name: "Campana", note: "Cuelga de una viga. Suena durante mucho tiempo si nada la toca." }
  },
  controls: { k: { label: "Fuerza del resorte", presets: { "1.5": "Demasiado débil", "8": "Como en el dibujo", "20": "Demasiado duro" } } },
  readouts: { gap: "Hueco hasta la campana", ring: "Campana sonando" },
  how: [
    "Cada pocos segundos el alambre recibe un tirón seco. El martillo vuela hacia la campana y la golpea. Luego rebota, y el resorte lo atrapa y lo mantiene un poco apartado.",
    "Una campana suena porque su metal vibra después del golpe. Cualquier cosa que se apoye en ella detiene la vibración, igual que una mano sobre una copa que suena. El martillo es pesado y su peso lo tira hacia la campana. El resorte lo mantiene arriba, así que la cabeza no queda apoyada contra el metal.",
    "Prueba un resorte débil. El martillo se hunde sobre la campana, y el sonido se apaga de inmediato. Prueba un resorte duro. El tirón ya no basta para llegar a la campana. El resorte como en el dibujo deja que el martillo golpee y se aparte."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no dice cómo se tira del alambre; aquí recibe un tirón seco cada tres segundos. La viga de la que cuelga la campana, el tope sobre el martillo, los pesos y la fuerza del tirón son inventados. El sonido se muestra con ondas que se desvanecen cuando la campana se calla.",
  text: "Disposición de un martillo para golpear campanas. Un resorte bajo el martillo lo levanta y lo separa de la campana después de golpear, y así evita que estorbe la vibración del metal de la campana."
});
