M507.tr(370, {
  title: "Movimiento para pulir espejos",
  lede: "Una máquina que frota un espejo sobre una base de pulir en un patrón siempre cambiante. Una manivela hace oscilar una barra larga, y el espejo va sobre la barra. Una uña, un pequeño gancho que empuja un diente, gira un poco el espejo en cada vuelta, así que no hay dos pasadas que froten de la misma manera.",
  alt: "Visto desde arriba: una manivela bajo un raíl superior fijo hace oscilar lo alto de una barra larga, cuyo extremo inferior se desliza entre dos clavijas de un raíl inferior. Bajo la barra, una rueda de trinquete dentada lleva un espejo cuadrado sobre una base de pulir pálida. Una palanca y una uña junto a la rueda las mueve una varilla desde un disco del eje de la manivela. Una línea oscura en la base muestra el camino de un punto rojo del espejo.",
  parts: {
    crank: { name: "Manivela y asa", note: "La gira el asa de arriba. Debajo, un brazo mueve la barra y un disco descentrado, llamado excéntrica, mueve la uña." },
    bar: { name: "Barra larga", note: "Su parte de arriba está articulada a la manivela. Su extremo de abajo se desliza entre dos clavijas, así que la barra se desliza y oscila a la vez." },
    ratchet: { name: "Rueda de trinquete", note: "Una rueda con dientes de sierra en un perno bajo la barra. El espejo está fijo a ella." },
    click: { name: "Uña y palanca", note: "Una palanca con una uña, movida por una varilla desde la excéntrica. Una vez en cada vuelta la uña empuja la rueda un diente." },
    mirror: { name: "Espejo", note: "Descansa boca abajo sobre la base de pulir. Fíjate en el punto rojo: su camino se dibuja en la base." },
    bed: { name: "Base de pulir", note: "Una base plana cubierta con tela y polvo de pulir. Se queda quieta mientras el espejo se frota sobre ella." }
  },
  controls: { teeth: { label: "Dientes de la rueda" } },
  readouts: { n: "Pasadas", turn: "Espejo girado" },
  viewLabels: { front: "Desde arriba, como en el dibujo" },
  how: [
    "Gira el asa y lo alto de la barra da vueltas en círculo. El extremo de abajo solo puede deslizarse entre las dos clavijas. Así que la barra se desliza de un lado a otro y oscila a la vez, y el espejo se frota sobre la base en un lazo largo.",
    "Si eso fuera todo, el espejo seguiría el mismo lazo para siempre. Pero la excéntrica tira de la palanca de la uña de un lado a otro una vez en cada vuelta. En cada empujón la uña mueve la rueda de trinquete un diente. El espejo gira con ella, así que el siguiente lazo frota en un ángulo nuevo.",
    "Mira cómo la línea de la base se va llenando alrededor del centro. Prueba 12 dientes, luego 20. Menos dientes significa un giro mayor en cada pasada, así que el patrón se completa antes."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los postes bajo los raíles, la base de pulir, los tamaños y el número de dientes se inventaron. La excéntrica se dibuja grande, con su centro cerca de la muñequilla de la manivela, así que la uña oscila apenas más de un diente. Las clavijas dejan un poco de holgura a la barra, y la barra se muestra centrada entre ellas. Nada sujeta la rueda entre empujones salvo el roce del espejo en la base.",
  values: {},
  text: "Movimiento para pulir espejos, cuyo frotamiento debe variarse tanto como sea posible. El asa hace girar la manivela a la que están conectadas la barra larga y la rueda de trinquete unida a ella. El espejo está sujeto rígidamente a la rueda de trinquete. La barra larga, que está guiada por clavijas en el raíl inferior, tiene un movimiento longitudinal y otro oscilante, y la rueda de trinquete es obligada a girar de manera intermitente por una uña accionada por una excéntrica en el eje de la manivela, y por eso el espejo tiene un movimiento compuesto."
});
