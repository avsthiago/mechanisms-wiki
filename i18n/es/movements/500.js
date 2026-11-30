M507.tr(500, {
  title: "Manómetro de Magdeburgo",
  lede: "La presión empuja un disco fino de metal hacia arriba una distancia diminuta. Una palanca y dos engranajes convierten ese empuje diminuto en un gran giro de la aguja.",
  alt: "Manómetro visto de frente. Un disco ondulado abajo empuja una varilla hacia arriba contra un sector con dientes, que gira un piñón con la aguja sobre una esfera.",
  parts: {
    A: { name: "Disco", note: "Un disco fino de metal, ondulado, sujeto con firmeza por todo el borde. El líquido o el gas lo empuja desde abajo." },
    rod: { name: "Varilla de empuje", note: "Pasa el empuje del disco hacia arriba, hasta el sector con dientes." },
    e: { name: "Sector con dientes", note: "Una rebanada de un engranaje grande. Se balancea en un pasador cerca de la base." },
    out: { name: "Piñón y aguja", note: "Un engranaje pequeño con la aguja fijada a él. El sector lo hace girar." },
    dial: { name: "Esfera", note: "La escala sobre la que se mueve la aguja, de 0 a 10." }
  },
  controls: { pressure: { label: "Presión", unit: " de 10", presets: { "0": "Vacío", "5": "Mitad", "10": "Lleno" } } },
  readouts: { p: "Presión", s: "Giro del sector", o: "Giro de la aguja" },
  how: [
    "El líquido o el gas que quieres medir entra por debajo del disco. El disco está sujeto por todo el borde, así que solo el medio puede moverse. Más presión lo hace abombarse más. Las ondas del metal lo hacen elástico, y vuelve cuando la presión baja.",
    "Ese abombamiento es demasiado pequeño para verlo. Así que una varilla lo pasa a una palanca con dientes de engranaje en su extremo, llamada sector. Los dientes están mucho más lejos del pasador que la varilla, así que se mueven mucho más.",
    "Luego los engranajes vuelven a aumentar el movimiento. El sector es una rebanada de un engranaje grande, y gira un engranaje pequeño en el eje de la aguja. El engranaje pequeño tiene muchos menos dientes, así que la aguja gira mucho más de lo que se balancea el sector. Un giro pequeño lleva la aguja casi hasta el final de la esfera."
  ],
  note: "Este modelo está reconstruido a partir de la descripción de Brown. El disco se mueve mucho más aquí que en un manómetro real, para que puedas verlo. La caja, los tamaños, el número de dientes y la escala de 0 a 10 son inventados.",
  values: {}
});
