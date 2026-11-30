M507.tr(161, {
  title: "Regulador centrífugo",
  lede: "Un eje vertical que gira lleva dos bolas pesadas en brazos. Cuanto más rápido gira, más lejos salen las bolas y más sube el manguito de abajo. El manguito mueve una palanca que cierra un poco la válvula de vapor, así que la máquina mantiene una velocidad constante.",
  alt: "Un eje horizontal con un engranaje cónico arriba hace girar un eje vertical. Dos brazos cuelgan de la parte superior del eje, cada uno con una bola pesada. Dos eslabones unen los brazos con un manguito en el eje. Una palanca bajo el manguito llega hacia la izquierda y levanta una placa redonda frente a la abertura de un tubo.",
  parts: {
    drive: { name: "Engranajes y eje", note: "La máquina hace girar el eje horizontal. Dos engranajes cónicos pasan el giro al eje vertical." },
    arms: { name: "Brazos y eslabones", note: "Los brazos cuelgan de la parte superior del eje. Los eslabones unen los brazos con el manguito de abajo." },
    balls: { name: "Bolas", note: "Bolas pesadas en los brazos. Fíjate en cómo se abren hacia fuera al subir la velocidad." },
    sleeve: { name: "Manguito y palanca", note: "El manguito sube por el eje cuando las bolas se abren. Levanta una palanca que no gira." },
    valve: { name: "Válvula", note: "Una placa redonda se desliza frente al tubo de vapor. Cuanto más sube, menos vapor pasa." }
  },
  controls: { load: { label: "Peso del manguito", options: { light: "Ligero", mid: "Medio", heavy: "Pesado" } } },
  speed: { label: "Velocidad de la máquina", unit: " rpm" },
  readouts: { ang: "Ángulo de los brazos", lift: "Manguito arriba", open: "Válvula abierta" },
  how: [
    "La máquina hace girar un eje horizontal. Dos engranajes cónicos hacen girar el eje vertical. Las bolas giran con él. Las cosas que giran tratan de salir hacia fuera, así que las bolas se alejan del eje y levantan los brazos.",
    "Los eslabones unen los brazos con un manguito que se desliza por el eje. Cuando las bolas se abren, el manguito sube. Una palanca bajo él levanta una placa redonda frente al tubo de vapor. Llega menos vapor a la máquina, así que va más lenta. Cuando se frena, las bolas bajan, la placa cae y fluye más vapor.",
    "Mueve el control de velocidad de lento a rápido y mira el ángulo de los brazos y la válvula. Después prueba un manguito pesado. Mantiene las bolas abajo, así que necesitan más velocidad para subir."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra los engranajes cónicos de frente, con la cara dentada hacia el observador. Aquí la cara dentada mira hacia otro lado para que se vea cómo engranan. El soporte, la pared, los cojinetes, la palanca en su poste, el eslabón hasta el manguito, el tubo y la placa redonda son inventados. El peso de las bolas, la longitud de los brazos y la fuerza de la gravedad se eligieron para que se vea bien. Las opciones de peso del manguito se añadieron para comparar.",
  values: {},
  text: "Regulador centrífugo para máquinas de vapor. El eje central y los brazos y bolas unidos a él son movidos por la máquina mediante los engranajes cónicos de arriba, y las bolas se alejan del centro por la fuerza centrífuga. Si aumenta la velocidad de la máquina, las bolas se alejan más del centro y así elevan la corredera de abajo, reduciendo con ello la abertura de la válvula reguladora que está conectada a dicha corredera. Una disminución de la velocidad produce el efecto contrario."
});
