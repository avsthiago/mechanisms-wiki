M507.tr(501, {
  title: "Barómetro de mercurio",
  lede: "Un tubo de vidrio curvado guarda una columna de mercurio, un metal líquido y pesado. El aire que aprieta el extremo abierto sostiene la columna. Cuando el aire aprieta más, la columna sube, así que el tubo muestra los cambios del tiempo.",
  alt: "Un tubo de vidrio alto, doblado en forma de J. La rama larga está cerrada arriba y tiene una escala junto a su extremo de arriba. La rama corta está abierta arriba. El mercurio llena la curva y sube mucho más alto en la rama larga que en la corta.",
  parts: {
    tube: { name: "Tubo de vidrio", note: "Un tubo doblado en J. El lado largo está cerrado arriba y el lado corto está abierto al aire." },
    mercury: { name: "Mercurio", note: "Un metal líquido, más de trece veces más pesado que el agua. Encima de él, en lo alto del lado largo, no hay nada de aire." },
    scale: { name: "Escala", note: "Marcas para leer la altura de la columna, en centímetros de mercurio." }
  },
  controls: { air: { label: "Presión del aire", unit: " hPa", presets: { "700": "Cima de montaña", "965": "Tormenta", "1013": "Normal", "1040": "Buen tiempo" } } },
  readouts: { p: "Aire", h: "Columna" },
  how: [
    "Mira las dos superficies del mercurio. La del lado corto está abierta al aire, y el aire la empuja hacia abajo. La del lado largo no tiene nada encima, ni siquiera aire. Así que el aire empuja el mercurio por la curva y hacia arriba por el lado largo.",
    "El mercurio sube hasta que su peso equilibra el empuje del aire. Un día normal eso da unos 760 mm de mercurio, medidos desde la superficie de abajo hasta la de arriba. Cuando el aire empuja más, la columna crece, y cuando empuja menos, baja. Una presión que cae suele traer lluvia.",
    "Las dos superficies se mueven, la misma distancia y en sentidos opuestos. Por eso las marcas de la escala están a la mitad de distancia que los centímetros reales. Prueba Tormenta, luego Buen tiempo. Después prueba Cima de montaña, donde hay mucho menos aire encima de ti."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Está dibujado a escala, así que los cambios del tiempo mueven el mercurio solo un poco. La tabla, las pinzas y el ancho del tubo son inventados, y el extremo abierto se muestra con una cubierta de tela. La escala de Brown está en pulgadas; esta está en centímetros.",
  values: {},
  keep: ["hPa"],
  text: "Barómetro de mercurio. La rama más larga del tubo doblado, junto a la cual está marcada la escala de pulgadas, está cerrada arriba, y la más corta está abierta a la atmósfera o simplemente cubierta con algún material poroso. La columna de mercurio en la rama más larga, de la cual se ha extraído el aire, es sostenida por la presión del aire sobre la superficie del mercurio en la más corta, y sube o baja según varía la presión de la atmósfera. El antiguo barómetro de pared se compone de un tubo semejante sujeto a la parte posterior de una esfera, con un flotador introducido en la rama más corta del tubo y unido, por una cremallera y un piñón, o por un cordón y una polea, al eje de la aguja."
});
