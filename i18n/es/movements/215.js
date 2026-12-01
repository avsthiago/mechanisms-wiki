M507.tr(215, {
  title: "Tope de reloj, cuarta clase",
  lede: "Un tope que deja dar cuerda al resorte de un reloj solo cierto número de vueltas y luego bloquea la llave. Un pasador de un plato redondo hace girar una rueda de estrella ondulada un paso por vuelta. Un lado de la estrella queda sin cortar, y ese lado es el que detiene la llave.",
  alt: "A la izquierda, un plato redondo con un disco más pequeño en su cara. El disco tiene un mordisco redondo y profundo en el lado derecho, y un pasador rojo está en el centro del mordisco. A la derecha, una rueda de estrella con seis ranuras estrechas y un borde ondulado. El pasador está en la ranura más cercana al disco.",
  parts: {
    drive: { name: "Plato del pasador", note: "Un plato redondo girado por la llave. Lleva un disco con un mordisco profundo y un pasador en medio del mordisco. Fíjate en cómo el pasador rojo hace avanzar la estrella una vez por vuelta." },
    driven: { name: "Rueda de estrella", note: "Tiene ranuras estrechas todo alrededor, con un hueco poco profundo entre la mayoría. Un lado no tiene hueco y queda completamente redondo. La franja oscura señala ese lado, que es el tope." },
    crank: { name: "Llave de cuerda", note: "La llave que da cuerda al reloj. Encaja en el extremo cuadrado del eje y hace girar el plato del pasador." }
  },
  readouts: { wound: "Cuerda dada", state: "Llave" },
  how: [
    "Gira la llave y el plato gira con ella. Una vez por vuelta, el pasador se desliza en una ranura de la estrella. Hace girar la estrella una ranura y luego sale. El mordisco del disco deja espacio a las puntas de la estrella para pasar.",
    "El resto del tiempo, el borde redondo del disco encaja en un hueco poco profundo de la estrella y la mantiene quieta. Un lado de la estrella no tiene hueco. Cuando ese lado llega, choca con el borde del disco justo después del mordisco. Entonces la llave no puede girar más.",
    "Déjalo funcionar y mira cómo sube la cuenta de vueltas hasta que la llave se detiene. Luego gira hacia atrás, como cuando el resorte se afloja, y el mismo lado sin cortar la detiene desde el otro lado. Cuenta las vueltas entre los dos topes."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no dice cómo funciona este tope. Aquí se interpreta como un pasador que hace avanzar una rueda de estrella, con el lado sin cortar dibujado como uno de los lados abombados de la estrella. La llave, la placa que sujeta los ejes, los tamaños y la profundidad de los huecos están inventados. El mordisco y las ranuras se calcularon para que el pasador mueva la estrella exactamente una ranura y nada roce. El resorte no está, así que el modelo solo gira hacia atrás para mostrar cómo se afloja.",
  values: { " turns": " vueltas", "Stopped": "Detenida", "Winding": "Dando cuerda", "Unwinding": "Aflojando" },
  text: "Otras modificaciones del tope, cuyo funcionamiento se entenderá fácilmente por comparación con el 212."
});
