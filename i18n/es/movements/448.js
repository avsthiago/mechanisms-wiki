M507.tr(448, {
  title: "Bomba elevadora común",
  lede: "La bomba de mano de una granja antigua. Cada vez que baja la palanca, un pistón dentro del tubo levanta el agua que tiene encima, y algo de agua sale por el pico. Dos válvulas pequeñas hacen que el agua solo suba.",
  alt: "Una bomba cortada por la mitad. Un tubo estrecho se ensancha en una copa arriba con un pico a la izquierda. Una palanca en un pivote arriba a la derecha mueve una varilla que baja hasta un pistón en el tubo. El pistón tiene una pequeña válvula de tapa encima, y otra válvula de tapa está en el fondo del tubo. Puntos azules muestran el agua.",
  parts: {
    handle: { name: "Palanca y varilla", note: "Empuja hacia abajo el extremo largo de la palanca y el extremo corto levanta la varilla y el pistón." },
    piston: { name: "Pistón", note: "Un anillo con una banda de cuero que ajusta bien en el tubo. Está hueco en el centro, con una válvula encima, para que el agua pueda pasar por él al bajar." },
    valves: { name: "Válvulas", note: "Dos tapas que se levantan para dejar subir el agua y caen para impedir que vuelva. Fíjate en los pomos rojos: una válvula se abre mientras la otra se cierra." },
    body: { name: "Cuerpo de la bomba", note: "El tubo, la copa ancha de arriba y el pico. El tubo de abajo llega hasta el pozo." }
  },
  controls: { d: { label: "Profundidad del agua", presets: { 4: "4 m", 9: "9 m", 12: "12 m" } } },
  speed: { label: "Golpes", unit: " por min" },
  readouts: { q: "Bombeado", s: "Golpe" },
  closed: "Bomba",
  how: [
    "Fíjate en el pistón mientras sube. La tapa de arriba está cerrada a presión, así que levanta toda el agua que tiene encima. Debajo, la válvula de abajo se abre y el agua del pozo sube a toda prisa para llenar el hueco. Cuando el agua de arriba llega al pico, sale.",
    "Al bajar, la válvula de abajo se cierra de golpe, así que el agua no vuelve al pozo. En cambio se levanta la tapa del pistón, y el pistón baja deslizándose por el agua. En este golpe no sale nada. El agua se queda donde está, lista para volver a ser levantada.",
    "El agua de abajo sube empujada por el aire que presiona el pozo, no tirada hacia arriba. Ese empuje solo puede sostener unos 10 m de agua. Prueba 4 m, luego 12 m, y mira cómo el tubo se queda vacío. Elige Cerrado para ver la bomba como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que es un corte. La mitad delantera de la bomba está quitada para que veas dentro. Las medidas, la forma de las válvulas y el tamaño inventado que se usa para los litros no son del libro. El tubo hasta el pozo está cortado, y el modelo empieza con él ya lleno de agua.",
  values: { "Up": "Subiendo", "Down": "Bajando", "Stopped": "Parada" },
  text: "Bomba elevadora común. En la carrera ascendente del pistón o del cubo se abre la válvula inferior y se cierra la válvula del pistón; el aire es expulsado del tubo de aspiración, y el agua sube a toda prisa para llenar el vacío. En la carrera descendente, la válvula inferior está cerrada y la válvula del pistón se abre, y el agua simplemente pasa a través del pistón. El agua que hay sobre el pistón es elevada, y sale por el pico en cada carrera ascendente. Esta bomba no puede elevar el agua a más de treinta pies de altura."
});
