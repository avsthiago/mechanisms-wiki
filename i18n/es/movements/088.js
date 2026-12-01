M507.tr(88, {
  title: "Leva y topes",
  lede: "Una leva gira todo el tiempo, pero el disco que hay detrás se mueve a saltos. Cada vuelta de la leva empuja el disco media vuelta y luego lo deja descansar. Esto convierte un giro constante en un giro de pasos.",
  alt: "Un disco plano grande con dos clavijas cuadradas cerca del borde, una a cada lado. Delante, una leva plana más pequeña, con forma de concha de caracol, gira sobre un eje algo desplazado hacia un lado del centro del disco. Un escalón del borde de la leva está justo debajo de la clavija izquierda.",
  parts: {
    cam: { name: "Leva", note: "Una placa plana con forma de concha de caracol, fija al eje que gira. El escalón de su borde engancha los topes y los empuja." },
    disc: { name: "Disco", note: "Gira sobre su propio centro, un poco a un lado del eje de la leva. Solo se mueve mientras la leva empuja uno de sus topes." },
    stops: { name: "Topes", note: "Dos clavijas cuadradas del disco, una frente a la otra. Fíjate en ellas: el escalón empuja una y luego la suelta." },
    brake: { name: "Freno", note: "Una almohadilla presionada contra el borde del disco por un resorte. Roza lo justo para mantener quieto el disco mientras descansa." }
  },
  controls: { centre: { label: "Centro del disco", options: { off: "Al lado del eje de la leva", on: "En el eje de la leva" } } },
  readouts: { cam: "Leva", disc: "Disco" },
  how: [
    "La leva gira a velocidad constante. Su borde tiene un escalón. Cuando el escalón llega, engancha un tope del disco y lo empuja. Mientras empuja, el disco gira con la leva.",
    "El disco gira sobre un centro algo desplazado a un lado del eje de la leva. Así, el tope que se empuja se aleja poco a poco del eje de la leva. Tras media vuelta pasa la parte alta del escalón y se escapa. El disco descansa mientras la leva termina su vuelta. El resto del borde de la leva se inclina hacia dentro, así que pasa rozando los topes que esperan. Luego el escalón llega al otro tope, que ahora espera donde empezó el primero.",
    "Prueba En el eje de la leva. Ahora el tope siempre se mantiene a la misma distancia del eje de la leva. Nunca se escapa del escalón, así que el disco simplemente gira con la leva. Compara las dos lecturas en cada caso."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La forma del borde de la leva se calculó para que el escalón enganche cada tope y lo suelte tras media vuelta. La placa de detrás, el saliente redondo fijo sobre el que gira el disco y todos los tamaños son inventados. Brown no dice qué mantiene quieto el disco mientras descansa, así que se añadió una almohadilla de freno presionada por un resorte. La opción del centro del disco se añadió para mostrar por qué los dos centros tienen que estar separados.",
  values: { " turns": " vueltas" },
  text: "Movimiento rotatorio continuo convertido en movimiento rotatorio intermitente. La rueda de disco, B, que lleva los topes, C, D, gira sobre un centro excéntrico respecto a la leva, A. Al dar movimiento rotatorio continuo a la leva, A, se imparte movimiento rotatorio intermitente a la rueda, B. Los topes se liberan del desplazamiento de la leva a cada media revolución, y la rueda B permanece en reposo hasta que la leva ha completado su revolución, momento en que se repite el mismo movimiento."
});
