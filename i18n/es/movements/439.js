M507.tr(439, {
  title: "Cubo que se vacía solo",
  lede: "Un cubo y una pesa pesada cuelgan de los dos extremos de un cordón que pasa por una polea. El agua que cae en el cubo lo hace más pesado, así que baja. Abajo se abre una válvula y el agua sale, y la pesa vuelve a subir el cubo. Un chorro constante de agua produce un movimiento de subida y bajada.",
  alt: "Una polea en un poste con un cordón por encima. Un cubo de madera cuelga a la derecha bajo un canal que vierte agua en él. Una pesa pesada cuelga a la izquierda. Una varilla corta de válvula sobresale bajo el cubo, sobre el suelo.",
  parts: {
    pulley: { name: "Polea", note: "Una rueda en un poste por la que pasa el cordón. Gira en un sentido cuando el cubo baja y al revés cuando sube." },
    cord: { name: "Cordón", note: "Une el cubo con la pesa. Cuando un lado baja, el otro sube." },
    bucket: { name: "Cubo", note: "Se llena desde el canal. Su peso cambia cuando entra y sale el agua, y eso es lo que lo mueve." },
    weight: { name: "Contrapeso", note: "Pesa más que el cubo vacío y menos que el cubo lleno. Gana cuando el cubo está vacío y pierde cuando está lleno." },
    valve: { name: "Varilla de la válvula", note: "Una varilla corta bajo el cubo. Cuando toca el suelo, la empujan hacia arriba y abre el agujero, así que el agua sale. Fíjate en ella." }
  },
  controls: { flow: { label: "Agua vertida", presets: { 1: "Un hilo", 2: "Constante", 5: "Una riada" } } },
  readouts: { w: "Agua", v: "Válvula", n: "Viajes" },
  how: [
    "El agua cae del canal al cubo. Cuando el cubo se hace más pesado, empieza a bajar, y la pesa del otro lado de la polea sube.",
    "Cuando la varilla de abajo del cubo toca el suelo, la empujan hacia arriba y abre un agujero en el fondo. El agua sale. Ahora el cubo pesa menos que la pesa, así que la pesa baja y el cubo sube de nuevo hasta el canal. La válvula se cierra al dejar el suelo.",
    "Prueba un hilo: el cubo tarda mucho en llenarse, así que espera arriba. Prueba una riada: se llena tan deprisa mientras sube que da la vuelta antes de llegar arriba."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El poste detrás de la polea, el suelo y el canal son inventados para que la máquina se sostenga. Las pesas, el tamaño del agujero y las velocidades se eligieron para que el ciclo funcione. Un aro en el pie bajo el cubo deja que el agua salga por debajo. El movimiento se calcula a partir de los pesos, con algo de rozamiento del aire y de la polea.",
  values: { "open": "abierta", "shut": "cerrada" },
  text: "Un método para obtener un movimiento alternativo a partir de una caída continua de agua, por medio de una válvula en el fondo del cubo que se abre al golpear el suelo y vacía así el cubo, al que se hace subir de nuevo por la acción de un contrapeso colocado al otro lado de la polea de la que está suspendido."
});
