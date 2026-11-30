M507.tr(366, {
  title: "Taladradora",
  lede: "Una manivela hace girar un engranaje cónico grande, que hace girar uno pequeño, llamado piñón, en un eje vertical de taladro, así que la broca gira rápido. El eje del taladro puede deslizarse a través del engranaje pequeño, y un pedal empuja el eje hacia abajo contra la pieza mientras gira.",
  alt: "Un armazón sujeta un engranaje cónico grande en un eje horizontal con una manivela, que engrana con un engranaje cónico pequeño en un eje vertical de taladro. La broca cuelga bajo el armazón. Un pedal largo en la parte de abajo está unido por una varilla y una palanca acodada con lo alto del eje del taladro.",
  parts: {
    big: { name: "Manivela y engranaje motriz", note: "Tú giras la manivela. El engranaje motriz del mismo eje tiene el doble de dientes que el pequeño." },
    small: { name: "Piñón", note: "Da dos vueltas por cada vuelta del engranaje motriz. Hace girar el eje del taladro, pero le deja deslizarse hacia arriba y hacia abajo." },
    drill: { name: "Eje del taladro", note: "Gira con el engranaje pequeño y se desliza hacia abajo a través de él. Una ranura a lo largo del eje sujeta una chaveta en el engranaje. Mira cómo baja." },
    levers: { name: "Pedal y palancas", note: "Al pisar el extremo del pedal se levanta la varilla, y la palanca acodada de arriba empuja el taladro hacia abajo." }
  },
  controls: { p: { label: "Pedal pisado", presets: { "0": "Arriba", "50": "A la mitad", "100": "Abajo" } } },
  speed: { label: "Velocidad de la manivela" },
  readouts: { c: "Manivela", d: "Broca", p: "Broca bajada" },
  how: [
    "Gira la manivela. El engranaje motriz gira con ella, y sus dientes empujan los dientes del engranaje pequeño. El engranaje pequeño tiene la mitad de dientes, así que gira el doble de rápido. Está en el eje vertical del taladro, así que la broca gira al doble de velocidad que la manivela.",
    "El eje del taladro pasa por el engranaje pequeño. Una ranura a lo largo del eje hace que el engranaje y el eje giren juntos, pero el eje es libre de deslizarse. Pisa el pedal y las palancas empujan el eje hacia abajo, mientras los engranajes siguen haciéndolo girar.",
    "Prueba a pisar el pedal hasta la mitad, luego hasta abajo del todo, y mira cómo baja la broca mientras gira."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El armazón, el suelo y el soporte del pedal se añadieron para que se sostenga en pie. El número de dientes, los tamaños y cuánto puede bajar la broca se inventaron. La ranura y la chaveta dentro del engranaje pequeño están ocultas, así que solo una franja en el eje muestra la ranura.",
  values: {},
  text: "Taladradora. Por el engranaje cónico grande se da movimiento giratorio al eje vertical del taladro, que se desliza a través del engranaje cónico pequeño pero es obligado a girar con él mediante una lengüeta y una ranura, y es empujado hacia abajo por un pedal conectado con la palanca superior."
});
