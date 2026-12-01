M507.tr(29, {
  title: "Rueda de disco con espiral",
  lede: "Un disco con una espiral en relieve en su cara hace girar un engranaje en un eje en ángulo recto con él. Cada vuelta del disco hace avanzar el engranaje solo un diente. Es una forma sencilla de hacer que un eje rápido mueva uno muy lento.",
  alt: "Un disco grande vertical con una nervadura en espiral en relieve en su cara delantera. Un engranaje en un eje vertical está delante del disco, a la derecha, con sus dientes de abajo metidos en la espiral.",
  parts: {
    disc: { name: "Disco", note: "La rueda motriz. Gira en un eje que apunta directamente hacia ti." },
    thread: { name: "Hilo en espiral", note: "Una nervadura en relieve que se enrolla hacia fuera desde el centro. Donde pasa junto al engranaje, avanza hacia fuera mientras el disco gira, y empuja un diente." },
    gear: { name: "Engranaje", note: "Un engranaje normal. Uno de sus dientes está en la espiral. Fíjate en cómo el diente rojo avanza un paso por cada vuelta del disco." },
    shaft: { name: "Eje conducido", note: "El eje lento que mueve el engranaje. Está vertical, en ángulo recto con el eje del disco." }
  },
  controls: { n: { label: "Tamaño del engranaje", options: { "12": "Pequeño", "20": "Medio", "30": "Grande" } } },
  readouts: { d: "Disco", g: "Engranaje" },
  how: [
    "Fíjate en el lugar por donde la espiral pasa bajo el engranaje. Mientras el disco gira, la nervadura se desliza allí hacia fuera, lejos del centro. Empuja el diente que tiene delante, así que el engranaje gira despacio.",
    "La nervadura es una espiral, así que en una vuelta del disco avanza hacia fuera la distancia entre dos vueltas. Esa distancia es igual a la distancia entre dos dientes. Por eso una vuelta del disco hace avanzar el engranaje un diente. Cuando la nervadura llega a su extremo exterior, su extremo interior ya ha llegado a coger el diente siguiente.",
    "Un engranaje con más dientes necesita más vueltas del disco para dar la vuelta entera. Prueba el engranaje pequeño, luego el grande. Compara cuántas vueltas del disco necesita cada uno para una vuelta del engranaje."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Como en el dibujo, la espiral da algo más de una vuelta, así que sus dos extremos se superponen donde un diente pasa al siguiente. El soporte, los cojinetes, los tamaños y el número de dientes son inventados. Brown muestra un engranaje; los otros dos tamaños se añadieron para comparar.",
  values: { " turns": " vueltas" },
  text: "Transmisión de movimiento giratorio de un eje a otro en ángulo recto. El hilo en espiral de la rueda de disco mueve al engranaje recto, haciéndolo avanzar la distancia de un diente en cada revolución."
});
