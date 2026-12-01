M507.tr(115, {
  title: "Dos piñones y una cremallera doble",
  lede: "Dos engranajes pequeños iguales, llamados piñones, están uno encima del otro, con los dientes trabados entre sí. Un armazón con dientes en sus bordes de arriba y de abajo los rodea. Cuando los piñones giran, los dos bordes del armazón son empujados en el mismo sentido, así que el armazón se desliza con regularidad.",
  alt: "Dos engranajes apilados uno sobre otro, engranados entre sí, dentro de un armazón ovalado. El armazón tiene dientes a lo largo de sus bordes interiores de arriba y de abajo, y cada engranaje engrana con uno de ellos. El engranaje de arriba oscila de un lado a otro, y una franja roja marca cada engranaje.",
  parts: {
    pin: { name: "Dos piñones", note: "Dos engranajes del mismo tamaño, trabados entre sí, así que giran en sentidos opuestos. Fíjate en las franjas rojas." },
    rack: { name: "Cremallera doble", note: "Un armazón con una hilera de dientes en su borde de arriba y otra en su borde de abajo. Cada hilera engrana con un piñón, y todo el armazón se desliza de lado." }
  },
  controls: { swing: { label: "Cuánto giran los piñones", unit: " vueltas", presets: { "0.1": "Poco", "0.15": "Medio", "0.25": "Mucho" } } },
  readouts: { turns: "Piñón", trav: "Cremallera" },
  how: [
    "El piñón de arriba oscila de un lado a otro. Sus dientes empujan los dientes del piñón de abajo, así que este gira en sentido contrario. Cada piñón empuja su propia hilera de dientes del armazón.",
    "La parte de arriba de un piñón y la parte de abajo del otro se mueven en el mismo sentido. Así las dos hileras de dientes son empujadas hacia el mismo lado, con la misma fuerza y la misma velocidad. El armazón se mantiene recto y no se tuerce. Las franjas rojas muestran que los piñones giran en sentidos opuestos, y el signo menos de la lectura significa izquierda.",
    "Prueba Poco, luego Medio, luego Mucho. Un giro más largo de los piñones lleva el armazón más lejos, en línea recta. Fíjate en el armazón y en las lecturas."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra los engranajes, el armazón ovalado y unos extremos de barra cortos. El poste de atrás, las guías de los extremos de barra, la base, las medidas y el número de dientes son inventados. El armazón tiene extremos de barra para poder guiarlo. Los piñones y el armazón oscilan de un lado a otro en vez de dar vueltas enteras, y la elección de cuánto giran se añadió.",
  values: { " turns": " vueltas" },
  text: "El movimiento giratorio de las ruedas dentadas produce el movimiento rectilíneo de la cremallera doble y da igual fuerza y velocidad a cada lado, siendo las dos ruedas del mismo tamaño."
});
