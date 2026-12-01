M507.tr(105, {
  title: "Prensa de tornillo",
  lede: "Un tornillo grande gira en una tuerca fija y baja al girar. Lleva un bloque pesado, llamado ariete, que cae sobre una pieza de metal y la aprieta. Con prensas así se estampan monedas y medallas.",
  alt: "Un armazón fuerte con forma de letra C está sobre una base. Un tornillo grueso baja por un anillo de su brazo superior. Una barra larga con una bola en cada extremo está fijada atravesada en lo alto del tornillo, y un bloque redondo cuelga de su pie sobre un disco plano.",
  parts: {
    bar: { name: "Barra y bolas", note: "La barra es el mango. Las bolas pesadas de sus extremos la mantienen girando una vez que se ha puesto en marcha, así que empuja con fuerza." },
    screw: { name: "Tornillo", note: "Un tornillo grueso con una rosca en espiral. Pasa por una tuerca fija del armazón, así que cada vuelta lo hace bajar un paso de la rosca." },
    ram: { name: "Ariete", note: "Un bloque redondo pesado en el pie del tornillo. Mira cómo baja recto y aprieta la pieza." },
    die: { name: "Base y pieza", note: "El bloque plano que no se mueve, y el disco de metal que está sobre él. El ariete aprieta la pieza contra la base." }
  },
  controls: { pitch: { label: "Rosca", options: { f: "Fina", c: "Gruesa" } } },
  readouts: { t: "Tornillo", h: "Altura del ariete" },
  how: [
    "Empuja la barra para que dé la vuelta. El tornillo gira con ella. Su rosca corre en una tuerca fija del armazón, así que el tornillo no puede limitarse a girar. Tiene que bajar por la tuerca, un paso de la rosca por cada vuelta.",
    "El ariete está en el pie del tornillo, así que baja recto sin girar. Se detiene sobre la pieza y la aprieta. Luego la barra se hace girar hacia atrás y el tornillo vuelve a subir el ariete. La barra es larga, así que un pequeño empujón sobre las bolas da un empujón muy grande sobre la pieza.",
    "El ariete siempre baja la misma distancia. Prueba Fina, luego Gruesa. Cuenta las vueltas que necesita el tornillo cada vez y fíjate en cómo está espaciada la rosca."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El armazón, la base, el yunque y la pieza, las medidas y el espaciado de la rosca son inventados. Brown dibuja la barra balanceándose de un lado a otro; aquí gira entera y vuelve para poder contar las vueltas. La rosca gruesa tiene dos hilos lado a lado. Se añadió una guía en el armazón para que el ariete se mantenga vertical.",
  values: { " turns": " vueltas" },
  text: "Prensa de estampar de tornillo. Movimiento rectilíneo a partir de un movimiento circular."
});
