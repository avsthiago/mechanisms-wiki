M507.tr(146, {
  title: "Pasador de manivela en una horquilla con ranura",
  lede: "Un disco gira con constancia y un pasador de su parte de atrás corre por una ranura tallada en una horquilla que hay detrás. La horquilla solo puede deslizarse hacia arriba y hacia abajo, así que sube y baja una vez en cada vuelta. Si la ranura tiene la forma adecuada, la horquilla se mueve a velocidad uniforme casi todo el recorrido de subida y de bajada.",
  alt: "Un disco redondo con un pasador rojo cerca de su borde de arriba y un cubo en el medio. Detrás hay una horquilla con forma de herradura al revés, más ancha que el disco. Una varilla sube desde la parte de arriba de la horquilla y otra cuelga bajo el disco.",
  parts: {
    disc: { name: "Disco de manivela", note: "Un disco sobre un eje que sale hacia ti. Gira a velocidad constante y lleva el pasador alrededor." },
    pin: { name: "Pasador de manivela", note: "El pasador rojo atraviesa el disco y sale por detrás hacia la ranura. Fíjate en cómo corre por la ranura." },
    yoke: { name: "Horquilla con ranura", note: "Una placa con forma de herradura al revés, con una ranura tallada en su cara detrás del disco. El pasador empuja los lados de la ranura." },
    rod: { name: "Varilla de la horquilla", note: "Fija a la horquilla por arriba y por abajo. Se desliza en una guía arriba y por un agujero de la base, así que la horquilla solo puede ir recta hacia arriba y hacia abajo." }
  },
  controls: { g: { label: "Ranura", options: { straight: "Recta", shaped: "Con forma" } } },
  readouts: { v: "Velocidad de la horquilla", y: "Altura de la horquilla" },
  how: [
    "El disco gira a velocidad constante y el pasador rojo da vueltas en círculo. Detrás del disco, el pasador está en una ranura de la horquilla. La horquilla solo puede deslizarse hacia arriba y hacia abajo, así que el pasador la lleva arriba y abajo con él.",
    "Con una ranura recta, el pasador se desliza de lado a lado por ella. La horquilla va más rápida cuando el pasador pasa por la altura media del disco. Frena hasta pararse arriba y abajo. La ranura con forma es un bucle cerrado, casi plano arriba y abajo y redondeado en cada extremo. El pasador corre por la parte de arriba del bucle hacia un lado y vuelve por la de abajo. La curva iguala la velocidad, así que la horquilla solo frena cerca de los extremos de su recorrido. Eso sí, su recorrido es más corto.",
    "Fíjate en la lectura de la velocidad mientras gira el disco. Prueba Recta, luego Con forma, y compara cuánto tiempo se mantiene igual la velocidad."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibuja la ranura con puntos, oculta detrás del disco, y no da su forma exacta. Aquí el bucle se calculó para que la horquilla se mueva a velocidad uniforme salvo cerca de los extremos de su recorrido. La isla de horquilla dentro del bucle la sujeta el fondo de la ranura. La horquilla está justo detrás del centro del disco, así que el eje no puede atravesarla hacia atrás. Aquí sale por la parte delantera del disco, hacia un cojinete en un brazo. Ese brazo, su poste, la guía de arriba, la placa de atrás y la base son inventados, igual que todos los tamaños.",
  text: "El movimiento giratorio continuo del disco produce un movimiento rectilíneo alternativo de la barra de la horquilla, por medio de la muñequilla o pasador de manivela del disco que trabaja en la ranura de la horquilla. La ranura puede tener una forma tal que se obtenga un movimiento rectilíneo alternativo uniforme."
});
