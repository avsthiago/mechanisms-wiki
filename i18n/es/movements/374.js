M507.tr(374, {
  title: "Pedal, correa y excéntrica",
  lede: "Un pedal para el pie sube y baja como un balancín. Una correa lo une a un disco descentrado, llamado excéntrica, en un eje. El eje gira y gira. Un volante pesado en el eje lo mantiene girando en los puntos muertos.",
  alt: "Un pedal largo y estrecho gira sobre su extremo derecho. Un pequeño rodillo en él está unido por una correa sin fin a un disco grande montado descentrado en un eje de arriba. Un círculo de puntos muestra dónde estará el disco media vuelta después. Un volante pesado está detrás del disco.",
  parts: {
    shaft: { name: "Eje y volante", note: "El eje gira. El volante pesado que lleva hace pasar el giro por los puntos donde el pedal no tira." },
    ecc: { name: "Excéntrica", note: "Un disco grande fijo al eje fuera de su centro. La franja roja muestra que gira. El círculo de puntos es donde estará el disco media vuelta después." },
    band: { name: "Correa sin fin", note: "Un lazo cerrado que rodea el disco y el rodillo. Siempre está tensa, así que siempre tiene la misma longitud." },
    treadle: { name: "Pedal", note: "El pedal para el pie. Oscila sobre un pasador en su extremo derecho." },
    roller: { name: "Rodillo", note: "Una rueda pequeña en el pedal que sujeta la parte baja de la correa." }
  },
  controls: { throw: { label: "Cuánto está descentrado el disco", presets: { "15": "Poco", "33": "Como en el dibujo", "50": "Mucho" } } },
  speed: { label: "Velocidad del eje" },
  readouts: { a: "Pedal", y: "Extremo del pie" },
  how: [
    "Mira el disco grande. Está fijo al eje lejos de su centro, así que cuando el eje gira, el centro del disco da vueltas en un círculo. El círculo de puntos muestra el disco media vuelta después.",
    "La correa es un lazo cerrado de longitud fija. Se mantiene tensa alrededor del disco y del rodillo. Así que cuando el disco sube, el rodillo sube con él. Cuando el disco baja, el rodillo baja. Por eso el pedal oscila.",
    "En un taller real funciona al revés: un pie empuja el pedal y la correa hace girar el eje. Donde el pedal y la correa quedan alineados, el empujón no tiene efecto de giro, así que el volante sigue. Prueba un descentrado pequeño y luego uno grande, y mira cuánto oscila el pedal."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Aquí se hace girar el eje y el pedal lo sigue, lo que da el mismo movimiento que un pie que empuja. El volante, los soportes y los tamaños se inventaron. La correa se muestra tensa y no resbala.",
  values: {},
  text: "Movimiento giratorio del eje a partir del pedal por medio de una correa sin fin que va desde un rodillo del pedal hasta una excéntrica del eje."
});
