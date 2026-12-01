M507.tr(280, {
  title: "Torno accionado por palanca",
  lede: "Una manera de hacer girar un torno pesado balanceando una palanca de mano larga. Una palanca corta agarra el borde de la rueda, la empuja un poco, luego suelta y se desliza hacia atrás para el siguiente empujón. Lo único con dientes es el trinquete que impide que la rueda retroceda.",
  alt: "Una rueda grande con un borde ancho está delante de un armazón de madera. Un bloque abraza el lado derecho del borde, y una palanca corta roja, sobre un pasador del bloque, toca el exterior del borde. Una varilla larga sube de la palanca corta a una palanca de mano alta, articulada arriba del poste de la derecha. Dos uñas de sujeción cuelgan del poste del medio y descansan sobre una rueda dentada detrás de la rueda grande.",
  parts: {
    hand: { name: "Palanca de mano", note: "La palanca larga que una persona balancea de un lado a otro. Su brazo corto de arriba sube y baja la varilla." },
    link: { name: "Varilla", note: "Une la palanca de mano con el extremo exterior de la palanca corta." },
    lever: { name: "Palanca corta", note: "Gira un poco sobre un pasador del bloque. Su extremo redondo aprieta el exterior del borde. Fíjate en cómo se abre y se cierra el pequeño hueco." },
    block: { name: "Bloque de agarre", note: "Un bloque de hierro fundido con dos mordazas, una a cada lado del borde. Un reborde de cada mordaza pasa por debajo del borde y toca su interior." },
    wheel: { name: "Rueda", note: "La rueda del torno, con un borde ancho para ser agarrado. Solo gira en un sentido." },
    ratchet: { name: "Rueda de trinquete y uñas de sujeción", note: "Una rueda con dientes de sierra sobre el mismo eje, detrás de la rueda grande. Dos ganchos, llamados uñas de sujeción, descansan sobre ella e impiden que retroceda." }
  },
  controls: { sw: { label: "Oscilación de la palanca de mano", presets: { "5": "Corta", "12": "Como en el dibujo", "16": "Larga" } } },
  speed: { label: "Movimientos", unit: " por min" },
  readouts: { st: "Palanca corta", per: "Último movimiento", tot: "Rueda" },
  how: [
    "Balancea la palanca de mano y la varilla sube y baja. Al subir, la palanca corta gira primero sobre su pasador hasta que su extremo redondo toca el borde. Entonces el borde queda atrapado entre ese extremo y los rebordes del interior. El bloque, la palanca corta y la rueda giran juntos.",
    "Al bajar, la palanca corta gira hacia atrás y su extremo se separa del borde. Ahora nada agarra, así que el bloque se desliza hacia abajo por el borde. La rueda se queda quieta, porque las uñas de sujeción de detrás caen entre los dientes del trinquete. Cuanto más fuerte levantas, más se aprieta el borde, así que no resbala.",
    "La primera parte de cada subida se gasta en cerrar el pequeño hueco del extremo redondo. Solo el resto de la subida hace girar la rueda. Prueba una oscilación corta y mira lo poco que se mueve la rueda. Luego prueba una larga."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown menciona el trinquete y las uñas de sujeción, pero no muestra el trinquete; aquí está detrás de la rueda, y las dos varillas dibujadas en el poste del medio se interpretan como las uñas de sujeción. El tambor y la cuerda del torno se han dejado fuera, como en el dibujo. El cojinete del eje de la rueda, los pernos, los tamaños y la holgura de la palanca corta son inventados.",
  values: { "Gripping": "Agarrando", "Sliding back": "Deslizándose atrás", "Turning on pin": "Girando sobre el pasador" },
  text: "Un modo de accionar un torno. Con el movimiento alternativo de la larga palanca de mano de la derecha, se comunica movimiento a la palanca corta, cuyo extremo está en contacto directo con el borde de la rueda. La palanca corta tiene un movimiento muy limitado sobre un pasador, que está fijado en un bloque de hierro fundido, hecho con dos mordazas, cada una con un reborde que sobresale hacia dentro en contacto con la superficie interior del borde de la rueda. Con el movimiento hacia arriba del extremo exterior de la palanca corta, el borde de la rueda queda aprisionado entre el extremo de la palanca y los rebordes del bloque, de modo que se produce el rozamiento suficiente para hacer girar la rueda con el movimiento ascendente posterior de la palanca. El movimiento hacia atrás de la rueda lo impide una rueda de trinquete corriente con sus uñas; cuando la palanca corta es empujada hacia abajo, libera la rueda y se desliza libremente sobre ella."
});
