M507.tr(385, {
  title: "Cierrapuertas ruso",
  lede: "Dos barras unidas por arriba sujetan un peso sobre una puerta. Al abrir la puerta, los extremos de abajo de las barras se acercan, lo que levanta el peso. Suéltala, y el peso baja y empuja la puerta hasta cerrarla.",
  alt: "Dos barras rectas se juntan en una articulación arriba, como un tejado. Un peso en forma de pera cuelga de la articulación de un gancho. El extremo inferior de una barra está en un perno vertical fijo a la puerta, el de la otra en un perno fijo a la pared junto al hueco de la puerta.",
  parts: {
    frame: { name: "Perno de la pared", note: "Un perno vertical que gira en un casquillo fijo a la pared. Deja que las barras se muevan para seguir la puerta." },
    door: { name: "Puerta y su perno", note: "La puerta gira sobre sus bisagras. Su perno gira en un casquillo fijo a la puerta, igual que el perno de la pared." },
    links: { name: "Barras", note: "Dos barras unidas arriba por un pasador, llamado articulación de rodilla. El extremo rojo del pasador marca la articulación." },
    weight: { name: "Peso", note: "Cuelga de la articulación. Su caída es lo que cierra la puerta." }
  },
  controls: { open: { label: "Abrir la puerta hasta" } },
  readouts: { a: "Puerta", h: "Peso levantado", m: "Movida por" },
  viewLabels: { top: "Desde arriba" },
  how: [
    "Cuando la puerta está cerrada, los dos pernos están lejos y las barras se inclinan bajas, como un tejado plano. Abre la puerta y su perno gira hacia el perno de la pared. Las barras se ponen más empinadas, y el peso sube.",
    "Suelta la puerta y el peso quiere bajar. Solo puede bajar si las barras se inclinan otra vez. Eso separa los dos pernos, y la única manera de que se separen es que la puerta se cierre. Los pernos giran en sus casquillos para que las barras puedan seguir a la puerta.",
    "Cuanto más se abre la puerta, más alto sube el peso, y con más fuerza empuja de vuelta. Prueba 45°, luego 120°, y compara hasta dónde sube el peso."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo las barras, el peso y los pernos. La puerta, la pared, los casquillos y todos los tamaños se inventaron. La puerta se abre por ti, y luego se suelta. Su velocidad al cerrarse viene del peso, de lo pesada que es la puerta y de un poco de roce en las bisagras.",
  values: { "hand": "mano", "weight": "peso", "shut": "cerrada" },
  text: "Artificio empleado en Rusia para cerrar puertas. Un perno está ajustado a un casquillo unido a la puerta, en el que gira, y el otro está unido de manera similar al marco. Al abrir la puerta, los pernos se acercan y se levanta el peso. El peso cierra la puerta al bajar la articulación de rodilla hacia una línea recta, y así ensanchar el espacio entre los pernos."
});
