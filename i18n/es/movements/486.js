M507.tr(486, {
  title: "Molino de viento vertical",
  lede: "Un molino que gira tumbado, como un tiovivo, en un eje vertical. Sus aspas se balancean en pasadores, así que cogen el viento por un lado y vuelven a través de él de canto por el otro.",
  alt: "Visto desde arriba: seis brazos en un eje cuadrado vertical. En el extremo de cada brazo, un aspa plana cuelga de un pasador. Rayas muestran el viento soplando hacia la parte alta de la imagen.",
  parts: {
    sails: { name: "Aspas", note: "Tablas planas que se balancean en pasadores verticales. Cada una vuelve al viento su cara o su canto." },
    arms: { name: "Brazos", note: "Seis brazos, arriba y abajo, que sujetan los pasadores de las aspas. Fíjate en el brazo con la franja roja." },
    shaft: { name: "Eje", note: "Un eje cuadrado vertical fijado a los brazos. Abajo movería la maquinaria del molino." }
  },
  controls: { mode: { label: "Aspas", options: { pivot: "Articuladas", fixed: "Fijas" } } },
  readouts: { r: "Molino", s: "Aspa del brazo rojo" },
  speed: { label: "Viento", unit: " de 30" },
  how: [
    "El viento sopla hacia la parte alta de la imagen. A la derecha, las aspas se mueven en el mismo sentido que el viento. Están de frente a él, así que las empuja, como una mano empujando una puerta.",
    "A la izquierda, las aspas vuelven contra el viento. Aquí cada aspa está girada de canto, y pasa por el aire casi sin recibir empuje. El empuje de la derecha es mucho mayor que el de la izquierda, así que el molino sigue girando.",
    "Prueba las aspas fijas. Ahora no pueden balancearse. Las aspas de la izquierda son empujadas hacia atrás con tanta fuerza como las de la derecha son empujadas hacia delante, y el molino se detiene."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los brazos de abajo, la base y los tamaños son inventados. Aquí una regla fija con exactitud el ángulo de cada aspa. Un molino real usaría topes en los brazos y dejaría que el viento balanceara las aspas.",
  values: { "Fixed": "Fija", "Face on": "De frente", "Edge on": "De canto", "Swinging": "Balanceándose" },
  text: "Planta de un molino de viento vertical. Las aspas están articuladas de modo que presentan sus bordes al volver hacia el viento, pero presentan sus caras a la acción del viento, cuya dirección se supone la indicada por la flecha."
});
