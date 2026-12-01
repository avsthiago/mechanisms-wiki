M507.tr(226, {
  title: "Aumento de velocidad con engranajes cónicos iguales",
  lede: "Seis engranajes cónicos, todos del mismo tamaño, hacen que un engranaje gire más rápido que el eje que lo mueve. Un armazón lleva un engranaje alrededor del eje movido, y ese engranaje gira sobre su propio pasador mientras avanza. Los dos movimientos se suman.",
  alt: "Un eje horizontal con un eje vertical encima. El engranaje cónico del eje vertical mueve dos engranajes cónicos del eje largo. A la izquierda, un armazón rectangular en el eje largo lleva un engranaje cónico en un pasador, que engrana con un engranaje cónico a cada lado.",
  parts: {
    top: { name: "Eje motriz", note: "El eje vertical con un volante de mano. Su engranaje mueve dos engranajes que tiene debajo, uno a cada lado, así que esos dos giran en sentidos opuestos." },
    main: { name: "Eje movido", note: "El eje largo horizontal, movido por el vertical. El engranaje de la derecha, bajo el eje motriz, está fijo a él, así que gira tan rápido como el eje motriz." },
    hollow: { name: "Eje hueco", note: "Un tubo que gira suelto alrededor del eje movido, en sentido contrario. Tiene un engranaje en cada extremo." },
    frame: { name: "Armazón", note: "Está fijo al eje movido por el pasador sobre el que gira el engranaje del medio. Lleva el engranaje del medio alrededor del eje." },
    middle: { name: "Engranaje del medio", note: "Gira sobre un pasador del armazón. El armazón lo lleva alrededor y el engranaje del eje hueco lo hace girar, las dos cosas a la vez." },
    end: { name: "Engranaje final", note: "Gira suelto en el eje movido y lo mueve el engranaje del medio. Fíjate en la marca roja del extremo de su tubo para contar sus vueltas." }
  },
  controls: { hollow: { label: "Eje hueco", options: { in: "En su sitio", out: "Fuera, engranaje del medio sujeto" } } },
  readouts: { top: "Motriz", main: "Movido", end: "Final" },
  how: [
    "Gira el eje motriz. Su engranaje mueve dos engranajes del eje movido, uno a cada lado, así que giran en sentidos opuestos. El de la derecha está fijo al eje movido. El de la izquierda va en un eje hueco que gira suelto alrededor del eje movido.",
    "El armazón está fijo al eje movido y lleva consigo el engranaje del medio. Eso solo haría dar una vuelta al engranaje final por cada vuelta del eje motriz. Pero el eje hueco gira al revés, así que su engranaje también hace girar el engranaje del medio sobre su pasador. Ese giro hace dar otras dos vueltas al engranaje final.",
    "Así, el engranaje final da tres vueltas por cada vuelta del eje motriz. Saca el eje hueco y sujeta quieto el engranaje del medio, y el engranaje final solo gira con el armazón. Prueba las dos cosas y compara las lecturas."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dice que el engranaje final da dos vueltas por cada vuelta del eje motriz. Siguiendo los engranajes salen tres vueltas: una con el armazón y dos por el giro del engranaje del medio. Así que gira el doble de rápido que el armazón que lo lleva, y tres veces más rápido que los ejes. Los cojinetes, el soporte, el pasador que atraviesa el eje movido, el volante de mano y el número de dientes están inventados.",
  values: {},
  text: "Este movimiento está ideado para duplicar la velocidad con engranajes de iguales diámetros y números de dientes, resultado que antes se suponía generalmente imposible. Se emplean seis engranajes cónicos. El engranaje del eje B engrana con otros dos: uno en el eje F y el otro en el mismo eje hueco que C, que gira suelto sobre F. El engranaje D lo lleva el armazón A que, estando fijo al eje F, es obligado a girar y, por lo tanto, arrastra consigo a D. E está suelto en el eje F y engrana con D. Ahora bien, supongamos que se quitan los dos engranajes del eje hueco C y que se impide que D gire sobre su eje; una revolución dada al engranaje de B haría que el armazón A también recibiera una revolución, y como este armazón lleva consigo el engranaje D, que engrana con E, se comunicaría una revolución a E; pero si se volvieran a colocar los engranajes del eje hueco C, D recibiría además una revolución sobre su eje durante la única revolución de B, y así produciría dos revoluciones de E."
});
