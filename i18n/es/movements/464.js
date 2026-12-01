M507.tr(464, {
  title: "Fuente de Herón",
  lede: "El agua vertida en el recipiente de arriba baja por un tubo hasta el recipiente de abajo. Allí comprime el aire, y el aire comprimido empuja el agua fuera del recipiente del medio. El agua sale disparada por un tubo como un chorro.",
  alt: "Una fuente cortada para ver el interior. Un recipiente ancho de arriba descansa sobre un cuenco redondo del medio y una base larga. Un tubo alto a la derecha une el recipiente de arriba con la base. Un tubo delgado a la izquierda une la base con el cuenco. Un tubo de chorro del cuenco sube por el recipiente de arriba y lanza agua.",
  parts: {
    upper: { name: "Recipiente de arriba", note: "El depósito abierto donde viertes el agua. El chorro vuelve a caer en él." },
    middle: { name: "Cuenco del medio", note: "Está sellado y lleno de agua al principio. El aire comprimido empuja su agua por el tubo del chorro." },
    lower: { name: "Recipiente de abajo", note: "Está sellado. El agua de arriba lo llena desde abajo y comprime el aire de encima." },
    pipes: { name: "Tubos", note: "El tubo ancho de la derecha lleva el agua hacia abajo. El tubo delgado de la izquierda lleva solo aire. El tubo alto del centro es el tubo del chorro." }
  },
  controls: { jet: { label: "Tubo de chorro", options: { short: "Corto", tall: "Alto" } } },
  speed: { label: "Vertido", unit: " vasos/min" },
  closed: "Recipientes",
  readouts: { p: "Presión del aire", j: "Altura del chorro", m: "Cuenco del medio" },
  how: [
    "El agua vertida en el recipiente de arriba baja por el tubo ancho hasta el recipiente de abajo. El agua sube allí y comprime el aire que hay encima. Ese aire no puede escapar. Sube por el tubo delgado hasta el cuenco del medio.",
    "El aire comprimido empuja hacia abajo el agua del cuenco del medio. La única salida es hacia arriba por el tubo del chorro, así que el agua sale disparada por encima del recipiente de arriba. Vuelve a caer en él y baja otra vez. El chorro solo puede subir más o menos hasta el nivel del agua sobre el recipiente de abajo.",
    "Prueba el tubo de chorro Corto, luego el Alto. Un tubo alto necesita más presión, así que el chorro empieza más tarde y es más corto. Elige Cerrado para ver la fuente como es por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que es un corte. Los tamaños, el vertido y la forma en que se comprime el aire están simplificados e inventados, y la presión se calcula según el espacio que tiene el aire. Cuando el cuenco del medio se queda seco, el modelo lo rellena y empieza de nuevo.",
  values: { " bar": " bar", " cm": " cm", " %": " %" },
  keep: ["bar"],
  text: "Fuente de Herón. El agua que se vierte en el recipiente superior desciende por el tubo de la derecha hasta el inferior ; llenándose también el recipiente intermedio y vertiéndose más agua en el superior, el aire confinado en las cavidades sobre el agua en los recipientes inferior e intermedio y en el tubo de comunicación de la izquierda, al ser comprimido, impulsa por su fuerza elástica un chorro por el tubo central."
});
