M507.tr(99, {
  title: "Guía en espiral",
  lede: "Un disco plano tiene una ranura en espiral en su cara. Un rodillo pequeño está en la ranura y lo sujeta una barra deslizante. Al girar el disco, la ranura empuja el rodillo con constancia. Así avanza un taladro a un paso lento y parejo.",
  alt: "Un gran disco vertical con una nervadura en espiral en relieve, de varias vueltas, en su cara. Debajo, una barra se desliza arriba y abajo entre dos guías. Un rodillo pequeño en lo alto de la barra está entre dos vueltas de la espiral.",
  parts: {
    disc: { name: "Disco", note: "La rueda motriz. Gira sobre un eje que apunta directamente hacia ti." },
    thread: { name: "Nervadura en espiral", note: "Una nervadura en relieve que se enrolla desde el centro en varias vueltas. El hueco entre dos vueltas es la pista por la que va el rodillo." },
    roller: { name: "Rodillo", note: "Una rueda pequeña que está entre dos vueltas de la nervadura. Míralo: es empujado a lo largo de la pista al girar el disco." },
    slide: { name: "Barra deslizante", note: "Lleva el rodillo y se desliza recta arriba y abajo por sus guías. En un taladro llevaría la broca." }
  },
  controls: { dir: { label: "Giro", options: { fwd: "Hacia delante", back: "Hacia atrás", both: "De ida y vuelta" } } },
  readouts: { t: "Giro del disco", s: "Avance de la corredera" },
  how: [
    "Mira el rodillo. Está en el hueco entre dos vueltas de la espiral, así que no puede salirse. La barra a la que está fijado solo puede deslizarse arriba y abajo, en línea recta hacia el centro del disco.",
    "Al girar el disco, cada vuelta de la nervadura pasa junto al rodillo y lo empuja. Cada vuelta completa del disco mueve el rodillo hacia fuera exactamente un hueco entre vueltas. Por eso la barra se mueve a un paso parejo y lento, por muy rápido que gire el disco.",
    "Prueba Hacia delante. La barra baja. Al final de la ranura el rodillo no puede ir más lejos, así que el disco se detiene. Ahora prueba Hacia atrás, y luego De ida y vuelta. Girar el disco al otro lado hace volver la barra."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra una ranura; aquí está dibujada como una nervadura en relieve, con el rodillo entre dos vueltas. La barra, las guías, el soporte, el número de vueltas y todas las medidas son inventados. Brown no da ningún taladro, así que no se muestra ninguno. En el modelo el disco se detiene cuando el rodillo llega a cualquiera de los extremos de la espiral.",
  values: { " turns": " vueltas" },
  text: "Guía en espiral fijada a la cara de un disco; se usa para el movimiento de avance de una taladradora."
});
