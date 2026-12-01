M507.tr(212, {
  title: "Tope de Ginebra",
  lede: "Un tope que deja dar cuerda al resorte de un reloj solo cierto número de vueltas y luego bloquea la llave. Una rueda con un solo dedo hace girar una rueda de estrella un paso por vuelta. Un lado de la estrella queda sin cortar, y ese lado es el que la detiene.",
  alt: "Un disco redondo grande abajo con un dedo corto rojo en el borde, y una rueda de estrella arriba con cinco ranuras. Entre dos de las ranuras, arriba a la derecha, la estrella conserva un borde redondo completo en lugar de un hueco. Una llave de cuerda está en la parte delantera del disco.",
  parts: {
    drive: { name: "Rueda del dedo", note: "Un disco redondo con un dedo en el borde, girado por la llave. Fíjate en cómo el dedo rojo hace avanzar la estrella una vez por vuelta." },
    driven: { name: "Rueda de estrella", note: "Tiene una ranura para cada paso, con un hueco entre la mayoría. Un lado no tiene hueco y queda redondo. La franja oscura señala ese lado sin cortar, que es el tope." },
    crank: { name: "Llave de cuerda", note: "La llave que da cuerda al reloj. Hace girar la rueda del dedo junto con el eje del resorte." }
  },
  readouts: { wound: "Cuerda dada", state: "Llave" },
  how: [
    "Gira la llave y el disco redondo gira con ella. Una vez por vuelta, su dedo se mete en una ranura de la rueda de estrella. Empuja la estrella una ranura y luego sale. Entre tanto, el borde redondo del disco encaja en un hueco de la estrella y la mantiene quieta.",
    "Un lado de la estrella no tiene hueco. Queda como un borde redondo completo. Cuando ese lado tiene que pasar junto al disco, choca con el borde del disco y no puede seguir. Así la llave se detiene después de unas pocas vueltas y el resorte no puede quedar demasiado apretado.",
    "Déjalo funcionar y mira cómo sube la cuenta de vueltas hasta que la llave se detiene. Luego gira hacia el otro lado, como cuando el resorte se afloja, hasta que el lado sin cortar la detiene otra vez desde el otro lado. Cuenta las vueltas entre los dos topes."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La llave, la placa que sujeta los ejes y los tamaños están inventados. Los huecos, las ranuras y los recortes junto al dedo se calcularon para que el dedo mueva la estrella exactamente una ranura y nada roce. El modelo se detiene en el punto exacto donde el lado sin cortar toca por primera vez el disco. El resorte no está, así que el modelo solo gira hacia atrás para mostrar cómo se afloja.",
  values: { " turns": " vueltas", "Stopped": "Detenida", "Winding": "Dando cuerda", "Unwinding": "Aflojando" },
  text: "Lo que se llama el «tope de Ginebra», usado en los relojes suizos para limitar el número de revoluciones al dar cuerda; la parte curva convexa, a, b, de la rueda, B, sirve de tope."
});
