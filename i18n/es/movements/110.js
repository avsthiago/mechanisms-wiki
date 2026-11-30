M507.tr(110, {
  title: "Doble tornillo para bobinar",
  lede: "Un rodillo gira con constancia y una guía de hilo se desliza por él, primero en un sentido y luego de vuelta. El rodillo tiene dos roscas finas, una enrollada en cada sentido. Dos medias tuercas se turnan para agarrarlas, así que la guía puede tender el hilo con regularidad sobre una bobina.",
  alt: "Un rodillo horizontal entre dos placas verticales. La mitad izquierda tiene una rosca fina y la derecha tiene otra, con un tramo liso en medio. Bajo el rodillo, un eje basculante lleva dos brazos con medias tuercas, una sobre la rosca izquierda y otra bajo la rosca derecha. Una palanca sobresale en el extremo derecho.",
  parts: {
    roller: { name: "Rodillo", note: "Una barra con una rosca fina en cada mitad. La mitad izquierda está enrollada en un sentido y la derecha en el otro. La franja roja muestra cuándo gira." },
    nuts: { name: "Medias tuercas", note: "Dos bloques que agarran una rosca. Uno está sobre la rosca izquierda. El otro está bajo la rosca derecha. Solo uno agarra a la vez." },
    spindle: { name: "Eje basculante", note: "Una barra junto al rodillo con dos brazos y una palanca. Al bascular la palanca se levanta una media tuerca y se baja la otra. Todo el eje se desliza mientras lo arrastra el agarre." },
    guide: { name: "Guía de hilo", note: "Un anillo sobre un poste que va con el eje. Un hilo pasaría por él. Míralo deslizarse hasta un extremo, esperar y volver." }
  },
  controls: { stroke: { label: "Longitud del recorrido", presets: { "20": "Corto", "50": "Medio", "80": "Completo" } } },
  readouts: { turns: "Rodillo", pos: "Guía" },
  how: [
    "El rodillo gira siempre en el mismo sentido. Cada rosca funciona como un perno sujeto e inmóvil: si una tuerca lo agarra, la tuerca es empujada a lo largo del rodillo. Una rosca enrollada en un sentido empuja la tuerca a la izquierda. Una rosca enrollada en el otro sentido la empuja a la derecha.",
    "El eje sostiene una media tuerca para cada rosca. Al bascular la palanca, una media tuerca cae sobre su rosca y la otra se levanta. Cuando la guía llega al final de su recorrido, la palanca bascula. Fíjate cómo se cambian las dos medias tuercas, con una breve pausa en la que ninguna agarra.",
    "Una rosca fina mueve la guía solo un poco por cada vuelta, así que el hilo se tiende con regularidad. Prueba un recorrido corto, luego el completo, y fíjate en cuántas vueltas del rodillo necesita cada uno."
  ],
  values: { " turns": " vueltas" },
  text: "Movimiento circular uniforme convertido en movimiento rectilíneo uniforme; se usa en las bobinadoras para conducir o guiar el hilo sobre las bobinas. El rodillo está dividido en dos partes, cada una con una rosca fina cortada en ella, una de rosca a derechas y la otra a izquierdas. El eje paralelo al rodillo tiene brazos que llevan dos medias tuercas, ajustadas a los tornillos, una encima y otra debajo del rodillo. Cuando una media tuerca está engranada, la otra está desengranada. Al presionar la palanca a la derecha o a la izquierda, se hace que la barra se desplace en uno u otro sentido."
});
