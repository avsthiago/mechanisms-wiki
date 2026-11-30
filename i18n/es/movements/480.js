M507.tr(480, {
  title: "Gasómetro con tubo guía",
  lede: "Una campana flotante guarda gas sobre agua, subiendo cuando entra gas y bajando cuando sale. Un tubo fijo a la campana se desliza sobre un tubo fijo en el depósito. El tubo fijo mantiene la campana recta y vertical, así que no puede inclinarse ni atascarse.",
  alt: "Una campana en forma de cúpula con el fondo abierto está en un depósito redondo de agua cortado para mostrar el interior. Un tubo alto y delgado está en el centro del depósito y atraviesa el techo de la campana. Un tubo más ancho cuelga del techo a su alrededor. Dos tubos delgados de gas suben del suelo, uno a cada lado.",
  parts: {
    bell: { name: "Campana y su tubo", note: "Una copa boca abajo sin fondo, y un tubo corto unido a su techo que se desliza hacia abajo sobre el tubo fijo. Mira cómo sube y baja la banda roja." },
    post: { name: "Tubo fijo", note: "Fijo al suelo del depósito. Se queda quieto y guía la campana, como un raíl." },
    pipes: { name: "Tubos de gas", note: "Un tubo trae gas y el otro se lo lleva. Los dos terminan sobre el agua, dentro de la campana." }
  },
  controls: { ld: { label: "Peso de la campana", options: { light: "Ligera", mid: "Media", heavy: "Pesada" } } },
  readouts: { g: "Flujo", v: "Gas", p: "Empuje" },
  closed: "Depósito",
  how: [
    "El gas entra en la campana por un tubo, así que la campana sube. Cuando el gas sale por el otro tubo, la campana baja. Su borde abierto se queda siempre bajo el agua, que sella el gas dentro.",
    "La campana no tiene pesos, así que su propio peso comprime el gas. Mira el agua dentro de la campana. Está más baja que el agua de fuera, y la diferencia muestra la compresión. Un canal estrecho entre los dos tubos mantiene agua al nivel de fuera.",
    "El tubo de la campana se desliza sobre el tubo fijo, así que la campana solo puede moverse recta arriba y abajo. Prueba una campana ligera, luego una pesada. La campana pesada comprime más el gas y empuja más abajo el agua de dentro. Elige Cerrado para ver el gasómetro como es por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El depósito es redondo y está cortado por delante para que veas el interior. Los tamaños, el hueco entre los dos tubos y los tres pesos de campana son inventados. El agua de fuera se mantiene a un solo nivel, y los puntos de gas solo muestran cuánto gas hay en la campana.",
  values: { "In": "Entrando", "Out": "Saliendo", "Still": "Quieto", " %": " %", " mm": " mm" },
  text: "Otra clase de gasómetro. El recipiente, A, lleva sujeto permanentemente en su interior un tubo central, a, que se desliza sobre un tubo fijo, b, en el centro del depósito."
});
