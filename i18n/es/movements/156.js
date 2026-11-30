M507.tr(156, {
  title: "Muñequilla en la ranura de una palanca acodada",
  lede: "Un disco redondo gira a velocidad constante. Una clavija del disco se desliza por una ranura larga de una palanca doblada en una esquina, llamada palanca acodada. La palanca se balancea de un lado a otro y mueve una varilla hacia arriba y hacia abajo. Convierte un giro en un empuje y tirón rectos que no son parejos.",
  alt: "Un disco grande con una clavija roja cerca del borde. La clavija está en una ranura larga de una palanca acodada que gira sobre un pivote bajo el disco. El brazo corto de la palanca apunta a la derecha. Un eslabón lo une a una varilla que se desliza arriba y abajo entre dos rieles.",
  parts: {
    disc: { name: "Disco", note: "Un disco redondo que gira a velocidad constante. Es la única pieza que se mueve por sí sola." },
    pin: { name: "Muñequilla", note: "La clavija roja del disco. Fíjate en cómo se desliza por la ranura mientras el disco gira." },
    lever: { name: "Palanca acodada", note: "Una palanca doblada en una esquina, con un brazo largo con ranura y un brazo corto. Gira sobre un pivote fijo en la esquina." },
    link: { name: "Eslabón", note: "Una barra corta que une el extremo del brazo corto con la varilla." },
    rod: { name: "Varilla", note: "Se desliza arriba y abajo entre dos rieles. Se mueve rápido en algunas partes de la vuelta y despacio en otras." }
  },
  controls: { r: { label: "Distancia de la clavija al centro", presets: { 30: "Cerca", 61: "Media", 75: "Lejos" } } },
  readouts: { x: "Varilla", v: "Velocidad", d: "Clavija al pivote" },
  how: [
    "El disco gira y gira. Su clavija roja sube y baja por la ranura. La clavija empuja el brazo con ranura hacia un lado y luego hacia el otro, así que la palanca se balancea sobre su pivote. El brazo corto mueve la varilla hacia arriba y hacia abajo mediante el eslabón.",
    "La clavija está cerca del pivote en un extremo de la ranura y lejos en el otro. Cuando está lejos, un giro pequeño del disco mueve el brazo solo un poco, así que la varilla es lenta. Cuando está cerca, el mismo giro mueve mucho el brazo, así que la varilla es rápida. El disco nunca cambia de velocidad. La varilla sí.",
    "Acerca la clavija al centro y la palanca se balancea menos. Prueba Cerca, luego Lejos, y mira cómo cambia la velocidad."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El pivote, la placa de apoyo, la base, el eslabón y los rieles de la varilla son inventados. Brown dibuja la varilla unida directamente al extremo del brazo corto. Aquí se añadió un eslabón corto, porque el extremo del brazo se mueve en una curva y la varilla solo puede ir recta. Las distancias de la clavija se añadieron para comparar.",
  values: {},
  text: "Movimiento circular convertido en movimiento rectilíneo alternativo variable, mediante la muñequilla o pasador de la manivela del disco giratorio que trabaja en la ranura de la palanca acodada o palanca en codo."
});
