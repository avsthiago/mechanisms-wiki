M507.tr(11, {
  title: "Correa hacia un eje en ángulo recto, sin poleas guía",
  lede: "Una correa lleva el giro de un eje horizontal a otro que lo cruza en ángulo recto. La correa se retuerce un cuarto de vuelta a cada lado, así que no hacen falta poleas guía. La pega es que solo funciona en un sentido.",
  alt: "Un tambor ancho en un eje horizontal arriba, y abajo a la derecha una polea con radios cuyo eje apunta hacia ti. Una correa plana va recta entre ellos, retorciéndose un cuarto de vuelta a cada lado.",
  parts: {
    drive: { name: "Tambor de arriba", note: "Un tambor ancho en el eje de arriba, que va de izquierda a derecha. Gira todo el tiempo y tira de la correa. Fíjate en la franja oscura de su extremo." },
    driven: { name: "Polea de abajo", note: "Una polea con radios en un eje que apunta directamente hacia ti. Está a la derecha del tambor y delante de él. Fíjate en su radio oscuro." },
    belt: { name: "Correa", note: "Un aro plano de cuero. Cada tramo da un cuarto de torsión entre las poleas. Fíjate en la marca roja mientras da vueltas." }
  },
  controls: { dir: { label: "Girar el tambor", options: { "1": "Hacia delante", "-1": "Hacia atrás" } } },
  readouts: { in: "Tambor", out: "Polea de abajo", belt: "Correa" },
  how: [
    "El tambor tira de la correa por su parte delantera. La correa va al lado derecho de la polea de abajo y le da la vuelta por debajo. Luego sube recta y vuelve a la parte de atrás del tambor.",
    "Una correa solo se mantiene en una polea si llega recta, alineada con el medio del borde. Aquí cada tramo sale de una polea justo alineado con el medio de la otra. Por eso la polea de abajo está a un lado y delante. Cada tramo se retuerce un cuarto de vuelta por el camino.",
    "Prueba hacia delante, luego hacia atrás. Hacia atrás, cada tramo llega torcido, así que la correa se desliza hacia un lado por los bordes y se cae. Vuelve a cambiar antes de que caiga y verás cómo regresa al medio. Elige hacia delante para volver a poner una correa caída."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los tamaños, la distancia entre los ejes y el armazón son inventados. Brown no dice qué polea mueve; aquí lo hace el tambor. La rapidez con que la correa se desliza hacia un lado se calcula según dónde cae cada tramo, como si la correa nunca resbalara de lado sobre un borde. Una correa de verdad resbala un poco, así que puede salirse más despacio.",
  values: { "off": "fuera", "sliding": "deslizándose", "on": "en su sitio" },
  text: "Otro método para lograr el mismo resultado que la 3, sin poleas guía."
});
