M507.tr(119, {
  title: "Cremallera sin fin",
  lede: "Un engranaje pequeño gira con constancia en un sentido, pero la barra larga que tiene al lado se desliza a la derecha y luego de vuelta a la izquierda. El engranaje corre por la parte de arriba de la barra, rodea su extremo y vuelve por la parte de abajo. Es una manera de convertir un giro constante en un empuje de ida y vuelta.",
  alt: "Una barra larga y plana con los extremos redondeados tiene dientes por todo su borde. Está entre una viga de arriba y una viga de abajo, con una barra que sale de cada extremo. Un engranaje pequeño engrana con los dientes de la parte de arriba de la barra. Su eje pasa por una ranura larga de una barra vertical.",
  parts: {
    pinion: { name: "Piñón", note: "El engranaje pequeño. Gira siempre en el mismo sentido. Fíjate en la franja roja para contar sus vueltas." },
    rack: { name: "Cremallera sin fin", note: "Una barra larga con dientes por todo su borde, y una barra que sale de cada extremo. Se desliza a izquierda y derecha por dos postes. No puede girar." },
    bar: { name: "Barra con ranura", note: "Se queda quieta. El eje del piñón se desliza arriba y abajo por su ranura, así que el piñón puede pasar de la parte de arriba de la cremallera a la de abajo." }
  },
  controls: { dir: { label: "El piñón gira", options: { ccw: "En sentido contrario a las agujas del reloj", cw: "En el sentido de las agujas del reloj" } } },
  readouts: { turns: "Piñón", pos: "Barra" },
  how: [
    "El engranaje pequeño, llamado piñón, gira con constancia. Engrana con los dientes de la parte de arriba de la cremallera. Por arriba empuja la cremallera en un sentido.",
    "Al final de la cremallera el piñón rueda alrededor del extremo curvo. Su eje baja por la ranura hasta la parte de abajo. Por abajo el mismo giro empuja la cremallera en el otro sentido. El piñón nunca cambia de sentido, pero la cremallera sale y vuelve. Una barra de cada extremo la mantiene moviéndose en línea recta.",
    "Prueba En sentido contrario a las agujas del reloj, luego En el sentido de las agujas del reloj. Fíjate hacia dónde se mueve la barra mientras el piñón está en el tramo de arriba."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los dos postes, la viga de arriba, la base y todas las medidas y números de dientes son inventados. Los dos agujeros que Brown dibuja en la cremallera se omitieron. Las barras están fijadas a la parte de atrás de la cremallera, para que el piñón pueda rodear sus extremos por delante de ellas. El eje del piñón queda sujeto solo por la ranura, como describe Brown. Los dientes de los extremos curvos están espaciados con regularidad a lo largo del lazo, así que engranan bien, pero no son dientes de engranaje exactos.",
  values: { " turns": " vueltas" },
  text: "Movimiento rectilíneo alternativo de la barra que lleva la cremallera oblonga sin fin, producido por el movimiento giratorio uniforme del piñón, que trabaja alternativamente por encima y por debajo de la cremallera. El eje del piñón sube y baja en la barra con ranura, y es guiado por ella."
});
