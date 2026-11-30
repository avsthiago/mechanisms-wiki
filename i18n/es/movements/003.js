M507.tr(3, {
  title: "Correa en ángulo con poleas guía",
  lede: "Una correa lleva el giro de un eje a otro que apunta en otra dirección, en ángulo recto. Dos poleas guía pequeñas llevan la correa por la esquina. Cada una lleva una mitad de la correa.",
  alt: "Una polea grande con radios arriba a la derecha, dos poleas guía pequeñas una junto a otra arriba a la izquierda, y una polea abajo cuyo eje va de izquierda a derecha. Una correa plana va desde la polea grande, pasa por las poleas guía y baja hasta la polea de abajo.",
  parts: {
    drive: { name: "Polea motriz", note: "La polea grande de arriba a la derecha. Su eje apunta hacia ti. Tira de la correa." },
    driven: { name: "Polea conducida", note: "La polea de abajo. Su eje va de izquierda a derecha, en ángulo recto con el eje de arriba. Gira el modelo para ver su radio oscuro." },
    guide: { name: "Poleas guía", note: "Dos poleas pequeñas, una junto a otra, sobre un mismo pasador fijo. Cada una lleva una mitad de la correa por la esquina. Giran en sentidos opuestos." },
    belt: { name: "Correa", note: "Un aro plano de cuero. Al bajar hacia la polea de abajo, cada mitad da un cuarto de vuelta de torsión. Fíjate en la marca roja mientras da vueltas." }
  },
  controls: { dir: { label: "Girar la polea de arriba", options: { "1": "Hacia delante", "-1": "Hacia atrás" } } },
  readouts: { in: "Polea de arriba", out: "Polea de abajo", gd: "Poleas guía" },
  how: [
    "La polea de arriba tira de la correa. Una mitad va hacia la izquierda sobre la polea guía de delante y cae recta hacia abajo. Pasa por debajo de la polea de abajo, sube hasta la polea guía de atrás y vuelve a la polea de arriba.",
    "Al bajar, cada mitad de la correa da un cuarto de vuelta. Así queda plana sobre la polea de abajo, cuyo eje apunta en otra dirección. Las dos mitades se mueven en sentidos opuestos, por eso las poleas guía giran en sentidos opuestos. Por eso hay dos.",
    "Prueba hacia delante, luego hacia atrás. La correa funciona igual de bien en los dos sentidos. Una correa retorcida directamente de un eje al otro, sin poleas guía, se sale de sus poleas cuando gira hacia atrás."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y la descripción de Brown. Los tamaños, la distancia entre los ejes y el armazón son inventados. Brown no dice qué polea mueve; aquí lo hace la grande. Las dos poleas guía comparten un pasador, así que la correa llega a la polea de arriba con una ligera inclinación. Un montaje de verdad las inclinaría un poco para que la correa llegara recta.",
  text: "Un método para transmitir el movimiento de un eje a otro en ángulo recto, mediante poleas guía. Hay dos de estas poleas, una junto a otra, una para cada ramal de la correa."
});
