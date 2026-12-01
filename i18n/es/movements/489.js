M507.tr(489, {
  title: "Rueda de paletas con cangilones verticales",
  lede: "Una rueda de paletas cuyas paletas cuelgan siempre rectas hacia abajo. Entran en el agua de canto y salen igual, sin golpearla.",
  alt: "Rueda de paletas con ocho brazos. Cada cangilón cuelga en vertical, sujeto por una manivela unida a un anillo en una excéntrica fija.",
  parts: {
    a: { name: "Cangilones", note: "Las paletas. Cada una puede girar donde se une a los brazos. Una está marcada de rojo para que la sigas." },
    b: { name: "Brazos", note: "Fijados al eje. Llevan las paletas en círculo." },
    c: { name: "Manivelas", note: "Una palanca corta fijada a cada paleta. Gira la manivela y la paleta gira con ella." },
    d: { name: "Anillo", note: "Un anillo suelto, con brazos propios. Cada brazo sujeta el extremo de una manivela." },
    e: { name: "Excéntrica", note: "Un disco redondo que no gira. Está un poco a un lado del eje, y el anillo gira a su alrededor." }
  },
  controls: { buckets: { label: "Tipo de cangilón", options: { upright: "Cangilones verticales", fixed: "Cangilones fijos" } } },
  readouts: { ang: "Ángulo de la rueda", tilt: "Inclinación del cangilón marcado", rpm: "Velocidad" },
  viewLabels: { side: "De frente" },
  how: [
    "El eje gira los brazos, y los brazos llevan las paletas en un círculo grande. El anillo gira a la misma velocidad. Pero el centro del anillo no está en el eje. El disco fijo lo mantiene un poco hacia un lado.",
    "Cada manivela mide exactamente lo mismo que esa distancia lateral. Por eso la manivela apunta siempre al mismo lado mientras da la vuelta, como un asiento de noria que cuelga siempre a nivel. La paleta está fijada a su manivela, así que también se mantiene vertical.",
    "Cambia a cangilones fijos para ver una rueda común. Sus paletas golpean el agua al entrar y levantan agua al salir. Ambas cosas malgastan esfuerzo."
  ],
  note: "Este modelo está reconstruido a partir de la descripción de Brown. El número de brazos, los tamaños y el armazón gris que sujeta el disco son inventados.",
  values: {}
});
