M507.tr(485, {
  title: "Molino de viento común",
  lede: "El viento sopla directo contra el molino, pero las aspas giran. Pueden hacerlo porque cada aspa está inclinada.",
  alt: "Molino de viento de torre con cuatro aspas de celosía en un eje horizontal. Rayas muestran el viento soplando sobre la cara de las aspas.",
  parts: {
    sails: { name: "Aspas", note: "Cuatro armazones de madera cubiertos de tela. Cada uno está torcido un poco, como la pala de un ventilador." },
    shaft: { name: "Eje del molino", note: "Gira con las aspas. Dentro del molino movería la maquinaria." },
    tower: { name: "Torre y caperuza", note: "Sostienen las aspas en alto, de cara al viento." }
  },
  controls: { angle: { label: "Ángulo de las aspas", presets: { "0": "Planas al viento", "20": "Habitual", "45": "Empuje máximo", "90": "De canto" } } },
  readouts: { w: "Viento", a: "Ángulo de las aspas", r: "Aspas" },
  speed: { label: "Viento", unit: " de 30" },
  how: [
    "El viento sopla directo contra el frente del molino. Si las aspas fueran tablas planas de cara al viento, solo empujaría el molino hacia atrás. Nada giraría.",
    "Por eso cada aspa está torcida un poco. Ahora el viento la golpea en ángulo y se desliza hacia un lado. Al deslizarse el viento hacia un lado, empuja el aspa hacia el otro. Las cuatro aspas están torcidas igual, así que todas son empujadas en el mismo sentido.",
    "Prueba el control deslizante. Con 0 grados, las aspas están planas al viento y nada gira. Con 90 grados, están de canto y el viento pasa de largo. En medio, giran."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La velocidad usa una regla simple, que da el máximo en 45 grados. Las aspas reales se colocan en un ángulo menor, porque un aspa que ya se está moviendo encuentra el viento de otra manera.",
  values: {},
  text: "Molino de viento común, que ilustra la producción de movimiento circular por la acción directa del viento sobre las aspas oblicuas."
});
