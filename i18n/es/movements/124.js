M507.tr(124, {
  title: "Taladro de arco",
  lede: "Un arco se empuja de un lado a otro a lo largo de su cuerda. La cuerda da una vuelta alrededor de una rueda pequeña de un taladro, así que el taladro gira hacia un lado y luego hacia el otro. El empujar de ida y vuelta de una mano se convierte en un giro rápido.",
  alt: "Un arco curvo se inclina desde abajo a la izquierda hasta arriba a la derecha. Su cuerda recta toca un carrete redondo pequeño visto de frente, con una vuelta alrededor. Un husillo largo y fino con una broca puntiaguda atraviesa el carrete, hacia un bloque detrás.",
  parts: {
    bow: { name: "Arco", note: "Una vara curva y elástica que la mano empuja de un lado a otro a lo largo de su cuerda. Nunca gira." },
    string: { name: "Cuerda", note: "Atada entre las dos puntas del arco y enrollada una vez alrededor del carrete. Fíjate en las cuentas rojas que viajan con ella." },
    spindle: { name: "Husillo y carrete", note: "La varilla fina y la rueda pequeña que lleva. La cuerda hace girar el carrete, así que la varilla gira primero hacia un lado y luego hacia el otro. Fíjate en la franja roja del carrete." },
    bit: { name: "Broca", note: "Una punta afilada al final del husillo. Gira con el husillo y se apoya en el bloque de detrás." }
  },
  controls: { wheel: { label: "Carrete", options: { wide: "Ancho", narrow: "Estrecho" } } },
  readouts: { bow: "Arco", rpm: "Husillo" },
  speed: { label: "Golpes", unit: " por min" },
  how: [
    "Empuja el arco a lo largo de su cuerda y la cuerda se desliza junto al carrete. La cuerda no puede resbalar, así que arrastra el carrete con ella. Tira del arco hacia atrás y el carrete también gira hacia atrás.",
    "La cuerda da una vuelta al carrete, así que un lado sale por delante y el otro por detrás. El arco se mueve la misma distancia que la cuerda. Las cuentas rojas de la cuerda lo muestran. Al final de cada golpe el arco se detiene un momento, y el husillo también.",
    "La broca gira con el husillo y corta donde toca. Prueba el carrete ancho, luego el estrecho, y compara cuánto gira el husillo en cada golpe."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El dibujo muestra el carrete de frente, así que el husillo, la broca, el bloque, el poste y el brazo que sujeta la parte de arriba del husillo son inventados. La cuerda se muestra con una vuelta y un pequeño hueco entre los dos lados. Los tamaños son inventados. El carrete estrecho se añadió para mostrar el efecto del tamaño.",
  text: "Taladro de violín. Movimiento rectilíneo alternativo del arco, cuya cuerda pasa alrededor de la polea del husillo que lleva la broca, y produce un movimiento giratorio alternativo de la broca."
});
