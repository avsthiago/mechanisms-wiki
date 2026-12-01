M507.tr(166, {
  title: "Manivela y varilla con ranura",
  lede: "Un disco hace girar una clavija en círculo. La clavija está en una ranura larga en el extremo de una varilla. La varilla tira de un molde de ida y vuelta, pero al final de cada recorrido la clavija se desliza por la ranura y el molde espera. Una prensa de ladrillos lo usa para dar tiempo a que caiga la arcilla.",
  alt: "Un disco redondo grande con una clavija roja cerca del borde. Una varilla plana cruza el disco con un lazo redondeado con ranura alrededor de la clavija, y llega hacia la derecha hasta un molde verde sobre una mesa.",
  parts: {
    disc: { name: "Disco de la manivela y eje", note: "Un disco redondo en un eje. Lleva la clavija, así que la clavija da vueltas en círculo cuando el disco gira." },
    pin: { name: "Muñequilla", note: "La clavija roja fija en el disco. Fíjate en cómo se desliza por la ranura al final de cada recorrido." },
    rod: { name: "Varilla con ranura", note: "Una varilla con una ranura larga en su extremo. La clavija tira de ella o la empuja solo cuando llega a un extremo de la ranura. Entre medio, la varilla espera." },
    mould: { name: "Molde de ladrillos", note: "El bloque en el extremo lejano de la varilla. Se desliza sobre una mesa y se queda quieto al final de cada recorrido." }
  },
  controls: { w: { label: "Longitud de la ranura", options: { 10: "Corta", 23: "Como en el dibujo", 45: "Larga" } } },
  readouts: { x: "Posición del molde", s: "Recorrido" },
  how: [
    "El disco gira y la clavija roja da vueltas en círculo. La varilla tiene una ranura larga en su extremo, y la clavija está dentro. El extremo lejano de la varilla está unido con una clavija a un molde que se desliza sobre una mesa.",
    "Hacia el medio del recorrido, la clavija presiona un extremo de la ranura y arrastra la varilla y el molde. Cerca de cada extremo del recorrido, la clavija se mueve más de lado que a lo largo, así que simplemente se desliza por la ranura y el molde se queda quieto. En una prensa de ladrillos, el molde espera en un extremo mientras cae la arcilla, y en el otro mientras se saca el ladrillo.",
    "Prueba Corta, luego Larga. Una ranura corta da un recorrido largo y descansos cortos. Una ranura larga da un recorrido corto y descansos largos. Mira cómo cambia la lectura del recorrido entre En movimiento y En reposo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La mesa, el molde, la placa detrás del disco y todas las medidas son inventados. Las ranuras corta y larga se añadieron para comparar.",
  values: { "Moving": "En movimiento", "Resting": "En reposo" },
  text: "La rotación del disco que lleva la muñequilla da un movimiento de vaivén a la biela, y la ranura permite que la varilla permanezca en reposo al final de cada carrera; se ha usado en una prensa de ladrillos, en la que la biela arrastra un molde hacia atrás y hacia delante, y le permite reposar al final de cada carrera, para que se pueda depositar en él la arcilla y extraer el ladrillo."
});
