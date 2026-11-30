M507.tr(479, {
  title: "Gasómetro",
  lede: "Una gran copa boca abajo flota en un depósito de agua y guarda gas. Cuando entra gas, la copa sube. Cuando sale gas, baja. Unos pesos en cuerdas llevan parte del peso de la copa, y deciden con cuánta fuerza se comprime el gas.",
  alt: "Una campana en forma de cúpula con el fondo abierto está en un depósito de agua cortado para mostrar el interior. Dos cuerdas van de la campana, por encima de dos poleas, hasta dos bolas pesadas. Dos tubos delgados suben por el suelo del depósito hasta la campana.",
  parts: {
    bell: { name: "Campana", note: "Una copa boca abajo sin fondo. Su borde se queda bajo el agua, así que el gas no puede escapar. Mira cómo sube y baja la banda roja." },
    weights: { name: "Contrapesos", note: "Dos bolas pesadas en cuerdas. Sostienen parte del peso de la campana, no todo." },
    ropes: { name: "Cuerdas y poleas", note: "Cada cuerda va de la campana, por encima de una polea, hasta una bola. Cuando la campana sube, las bolas bajan." },
    pipes: { name: "Tubos de gas", note: "Un tubo trae gas y el otro se lo lleva. Los dos terminan sobre el agua, dentro de la campana." }
  },
  controls: { cw: { label: "Contrapesos", options: { small: "Pequeños", mid: "Medianos", large: "Grandes" } } },
  readouts: { g: "Flujo", v: "Gas", p: "Empuje" },
  closed: "Depósito",
  how: [
    "El gas entra en la campana por un tubo. La campana no tiene fondo, así que el gas empuja hacia arriba el techo y la campana sube. Cuando el gas sale por el otro tubo, la campana baja. El agua sella el borde en cualquier posición.",
    "Mira el agua dentro de la campana. Está más baja que el agua de fuera. El gas tiene que empujar el agua hacia abajo para hacer sitio, y la diferencia muestra cuánto se comprime el gas. Esa compresión es el peso que lleva el gas, repartido sobre el techo.",
    "Las bolas quitan peso al gas. Prueba bolas pequeñas, luego grandes. Con bolas grandes la campana pesa menos, la compresión es más suave y el agua de dentro queda casi al mismo nivel que la de fuera. Elige Cerrado para ver el gasómetro como es por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El depósito es redondo y está cortado por delante para que veas el interior. Los postes que sostienen las poleas, los tamaños, las longitudes de las cuerdas y los tres tamaños de bola son inventados. El nivel del agua de fuera se mantiene constante, y los puntos de gas solo muestran cuánto gas hay en la campana.",
  values: { "In": "Entrando", "Out": "Saliendo", "Still": "Quieto", " %": " %", " mm": " mm" },
  text: "Gasómetro. El recipiente de fondo abierto, A, está dispuesto en el depósito, B, de agua, y parcialmente contrapesado por pesos, C, C. El gas entra en el gasómetro por uno de los dos tubos insertados por el fondo del depósito y sale por el otro. Al entrar el gas, el recipiente, A, sube, y viceversa. La presión se regula añadiendo o reduciendo los pesos, C, C."
});
