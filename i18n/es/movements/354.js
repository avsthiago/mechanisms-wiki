M507.tr(354, {
  title: "Cruceta con ranura perfilada",
  lede: "Una manivela hace girar un pasador en círculo. El pasador corre en una ranura en forma de lazo cortada en una cruceta, y la cruceta mueve una varilla arriba y abajo. La ranura tiene una forma tal que la varilla se mueve a una velocidad constante, en lugar de frenarse cerca de cada extremo.",
  alt: "Un disco de manivela redondo delante de una cruceta con forma de pajarita. Una ranura en forma de lazo en la cruceta se cruza a sí misma en el centro, y un pasador rojo en la parte trasera del disco corre por ella. Una varilla vertical fija a la cruceta se desliza por una guía arriba y otra abajo.",
  parts: {
    disc: { name: "Disco de manivela", note: "Un disco fijo en un eje. El pasador está fijo cerca de su borde, por detrás. El disco está dibujado transparente para que puedas ver el pasador." },
    pin: { name: "Muñequilla", note: "El pasador rojo que corre en la ranura. Fíjate en cómo recorre el lazo y se cruza en el centro." },
    yoke: { name: "Cruceta", note: "Una placa con una ranura en su cara delantera. La ranura es un lazo sin fin que se cruza a sí mismo en el centro, como un ocho." },
    rod: { name: "Varilla", note: "Fija a la cruceta, por arriba y por abajo. Se desliza por dos guías fijas, así que solo se mueve recta arriba y abajo." }
  },
  controls: { g: { label: "Cruceta", options: { shaped: "Ranura perfilada", plain: "Ranura recta" } } },
  readouts: { v: "Velocidad de la varilla", y: "Altura de la varilla" },
  how: [
    "El eje gira y el pasador rojo da vueltas en círculo. El pasador corre en una ranura de la cruceta. La ranura es un lazo que se abomba hacia arriba por un lado y hacia abajo por el otro, y se cruza a sí mismo en el centro.",
    "Con una ranura recta, la varilla copia la altura del pasador. El pasador sube rápido cuando está a la altura del eje, pero casi no sube arriba y abajo. Así, la varilla se acelera y se frena. La ranura perfilada adelanta un poco la varilla o la retiene en cada punto. Eso hace que la varilla suba la misma cantidad por cada trocito que gira la manivela. Solo se detiene un instante para dar la vuelta.",
    "Fíjate en la velocidad de la varilla. Prueba la ranura perfilada, luego la ranura recta, y compara cómo cambia la velocidad."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no da la forma de la ranura, así que se calculó aquí: el lazo es el camino que sigue el pasador cuando la varilla se mueve a una velocidad constante. Las guías, la placa detrás de ellas, el cojinete delantero, la base y todos los tamaños son inventados. El disco de manivela está dibujado transparente para que se vea el pasador. La ranura recta se añadió para comparar.",
  text: "Una modificación de la manivela y la cruceta ranurada, N.º 93. La cruceta contiene una ranura sin fin en la que trabaja la muñequilla de la manivela, y que está formada para producir una velocidad uniforme de movimiento de la muñequilla o de la varilla alternativa."
});
