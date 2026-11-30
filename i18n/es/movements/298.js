M507.tr(298, {
  title: "Escape de reloj de bolsillo antiguo",
  lede: "Una rueda dentada es movida por el resorte del reloj. Dos láminas inclinadas de una varilla oscilante dejan pasar un diente cada vez. Unos engranajes unen la varilla con un gran volante, que oscila de un lado a otro y frena todo el conjunto.",
  alt: "Una pequeña rueda vertical con dientes de sierra en todo su borde, abajo a la izquierda. Una varilla delgada la cruza justo encima de su parte alta, con dos pequeñas láminas inclinadas puestas sobre los dientes. En su extremo derecho, la varilla lleva un engranaje con dientes en su cara. Ese engranaje hace girar un engranaje pequeño sobre una varilla vertical, y un anillo plano muy grande, el volante, se asienta sobre la varilla vertical como la tabla de una mesa.",
  parts: {
    wheel: { name: "Rueda de escape", note: "El resorte del reloj, que no se ve, intenta hacerla girar siempre. Sus dientes de arriba pasan por debajo de la varilla oscilante. Fíjate en el punto rojo, que da vueltas a pasitos." },
    verge: { name: "Varilla, láminas y engranaje", note: "La varilla se balancea de un lado a otro. Sus dos láminas se inclinan en sentidos opuestos, y cada diente tiene que apartar una lámina para pasar. El engranaje del extremo tiene los dientes en su cara." },
    balance: { name: "Volante de balancín", note: "Un gran anillo sobre una varilla vertical con un engranaje pequeño. Los engranajes hacen que oscile tres veces más que la varilla oscilante. Su peso es lo que hace que cada pulso lleve tiempo." }
  },
  controls: { tau: { label: "Fuerza del resorte", presets: { "60": "Débil", "100": "Media", "160": "Fuerte" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "El resorte hace girar la rueda de escape, así que los dientes de arriba pasan por debajo de la varilla de derecha a izquierda. Un diente encuentra la primera lámina. La lámina está inclinada, así que el diente la desplaza de lado, y eso hace girar la varilla. Los engranajes pasan el giro al gran volante.",
    "La lámina se aparta hasta que el diente se escapa por su borde. La rueda salta hacia delante, pero otro diente encuentra de inmediato la segunda lámina. Esa lámina se inclina al otro lado, así que ahora la varilla es empujada hacia atrás. El pesado volante tarda un momento en detenerse, y mientras lo hace, la lámina incluso empuja un poco la rueda hacia atrás. Luego el volante oscila en el otro sentido. Cada empujón y cada escape es un pulso.",
    "Aquí nada marca el ritmo salvo el peso del volante. Si el resorte tira más fuerte, el volante es lanzado de un lado a otro más deprisa, y el reloj va adelantado. Por eso los relojes antiguos medían mal el tiempo. Prueba Débil y luego Fuerte, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no da descripción, así que el funcionamiento de las dos paletas es la mejor lectura de su imagen. Aquí están hechas como láminas planas puestas en diagonal sobre la varilla. Los postes, la base, el número de dientes y los tamaños son inventados. El puente que sujeta la parte de arriba del volante en un reloj de verdad se ha dejado fuera, y también el resorte que mueve la rueda. El roce que mantiene estable la oscilación es una simple suposición.",
  values: { " a min": " por min" },
  text: "Un escape de reloj de bolsillo antiguo."
});
