M507.tr(323, {
  title: "Regla paralela de ruedas",
  lede: "Una regla ancha lleva una varilla con una rueda estriada en cada extremo. Las ruedas ruedan sobre el papel y siempre giran en el mismo sentido, así que la regla solo puede rodar en línea recta hacia delante. Un lápiz a lo largo de su borde dibuja líneas que nunca se encuentran.",
  alt: "Una regla ancha y plana sobre una hoja de papel. Una varilla recorre su centro, con una rueda grande y estriada en cada extremo, cada una en un pequeño armazón. La regla rueda hacia arriba por la hoja mientras un lápiz dibuja líneas a lo largo de su borde.",
  parts: {
    ruler: { name: "Regla", note: "Una tabla ancha y plana. La varilla se sujeta en armazones en sus extremos, y su borde largo guía el lápiz." },
    wheels: { name: "Ruedas estriadas", note: "Van en ranuras de la regla y sobresalen un poco por debajo. Las estrías agarran el papel, así que las ruedas no pueden resbalar hacia los lados." },
    axle: { name: "Varilla", note: "Une las dos ruedas para que giren siempre juntas y a la misma velocidad." },
    pencil: { name: "Lápiz", note: "Dibuja a lo largo del borde de atrás de la regla, así las líneas quedan a la vista mientras rueda. Fíjate en cómo se acumulan las líneas." }
  },
  controls: { step: { label: "Espacio entre líneas", presets: { "8": "Pequeño", "16": "Medio", "24": "Grande" } } },
  speed: { label: "Velocidad", unit: " ciclos/min" },
  readouts: { s: "Rodó", n: "Líneas" },
  how: [
    "Las dos ruedas están en una misma varilla, así que giran juntas a la misma velocidad. Los dos extremos de la regla avanzan lo mismo. Por eso la regla no puede girar de lado.",
    "Las estrías se clavan en el papel, así que las ruedas ruedan en vez de resbalar. El lápiz recorre el mismo borde cada vez, y cada línea es paralela a la anterior.",
    "Prueba el espacio Pequeño, luego Grande. La regla rueda más lejos para huecos más anchos, y las ruedas giran más."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La hoja de papel y el lápiz se añadieron para mostrar las líneas. Las estrías de las ruedas están dibujadas de forma sencilla, y todas las medidas son inventadas.",
  values: { "of": "de" },
  text: "Regla paralela formada por una regla recta simple, B, con un eje unido, C, y un par de ruedas, A, A. Las ruedas, que sobresalen apenas un poco por la cara de abajo de la regla, tienen los bordes con muescas para agarrar el papel y mantener la regla siempre paralela a cualquier línea trazada con ella."
});
