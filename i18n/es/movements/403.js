M507.tr(403, {
  title: "Ciclógrafo de tres reglas",
  lede: "Tres reglas planas sujetas entre sí dibujan un arco de círculo sin usar su centro. Eso ayuda cuando el centro caería muy lejos del papel. Solo hacen falta dos clavijas y un lápiz.",
  alt: "Dos reglas largas se cruzan arriba y forman una V ancha invertida, con una tercera regla sujeta de lado a lado más abajo. Dos clavijas cortas están clavadas en el papel, una dentro de cada regla inclinada. Un lápiz está en el rincón donde se cruzan las reglas y dibuja un arco mientras el armazón se desliza contra las clavijas.",
  parts: {
    rules: { name: "Reglas inclinadas", note: "Dos reglas que se cruzan arriba. Sus bordes interiores forman un ángulo fijo, y el lápiz va en ese ángulo." },
    brace: { name: "Travesaño", note: "Una tercera regla sujeta a través de las otras dos. Evita que el ángulo se abra o se cierre." },
    pins: { name: "Clavijas", note: "Dos clavijas cortas clavadas en el papel en los extremos del arco. Las reglas se empujan contra ellas todo el tiempo." },
    pencil: { name: "Lápiz", note: "Va sujeto en el ángulo de las reglas. Fíjate en la línea que deja." }
  },
  controls: { h: { label: "Altura del arco", presets: { "45": "Baja", "75": "Media", "105": "Alta" } } },
  speed: { label: "Velocidad", unit: " pasadas por min" },
  readouts: { a: "Ángulo", r: "Radio" },
  how: [
    "Marca los dos extremos del arco y su punto más alto. Coloca las reglas desde los extremos hasta el punto de arriba y sujétalas, con el travesaño en medio. Clava una clavija en cada extremo. Ahora desliza el armazón de modo que las dos reglas toquen siempre sus clavijas. El lápiz del ángulo dibuja el arco.",
    "El ángulo de las reglas nunca cambia. Una regla de la geometría antigua dice que todos los puntos que ven las dos clavijas bajo el mismo ángulo están en un mismo círculo. Así, el ángulo solo puede moverse por ese círculo, y el lápiz dibuja una parte de él.",
    "Prueba un arco bajo, luego uno alto. Un arco más alto hace un ángulo más cerrado y un círculo más pequeño."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El papel, el tamaño de las reglas y las finas líneas guía se han añadido. Las reglas están dibujadas más largas que las de Brown para que las clavijas se mantengan sobre ellas durante la mayor parte del arco; el último trozo cerca de cada clavija no se dibuja. El lápiz está un poco dentro del ángulo para librar las reglas; las clavijas tocan las reglas a esa misma pequeña distancia, lo que mantiene la línea dibujada como un círculo verdadero.",
  text: "Ciclógrafo para trazar arcos de círculo en dibujos donde el centro es inaccesible. Se compone de tres reglas rectas. Establecidos la cuerda y el seno verso, trázanse líneas rectas inclinadas desde los extremos de la primera hasta lo alto del segundo, y sobre esas líneas colócanse dos de las reglas cruzándose en el vértice. Sujétense entre sí estas reglas, y otra regla a través de ellas para servir de travesaño, y póngase una clavija o punta en cada extremo de la cuerda para guiar el aparato, el cual, al moverse contra esos puntos, describirá el arco por medio del lápiz colocado en el ángulo de los bordes cruzados de las reglas inclinadas."
});
