M507.tr(30, {
  title: "Engranajes rectangulares",
  lede: "Un engranaje cuadrado pequeño mueve a uno cuadrado grande. El pequeño gira de forma constante, pero el grande no deja de acelerar y frenar. Una imprenta lo usaba para girar un rodillo cuadrado que llevaba los tipos.",
  alt: "Dos engranajes cuadrados, uno junto a otro, en una placa vertical. El pequeño de la izquierda está apoyado en una esquina como un rombo, y esa esquina se encuentra con el medio de un lado del grande. El eje del engranaje grande está en un bloque deslizante con un resorte en espiral detrás.",
  parts: {
    drive: { name: "Engranaje motriz", note: "El engranaje cuadrado pequeño. Gira a velocidad constante en un eje que se queda en su sitio. Fíjate en cómo su franja roja gira de manera uniforme." },
    driven: { name: "Engranaje conducido", note: "El engranaje cuadrado grande. El pequeño lo empuja, primero más rápido y luego más despacio. Fíjate en cómo su franja roja se adelanta y luego se retrasa." },
    slide: { name: "Bloque deslizante", note: "Un bloque que sostiene el eje del engranaje grande. Se desliza hacia los lados entre dos carriles, así que el engranaje grande puede echarse hacia atrás cuando una esquina necesita sitio." },
    spring: { name: "Resorte", note: "Empuja el bloque deslizante hacia el engranaje pequeño. Mantiene juntos los dientes mientras el bloque entra y sale." }
  },
  controls: { shape: { label: "Forma", options: { square: "Cuadrada", round: "Más redonda" } } },
  readouts: { in: "Motriz", out: "Conducido", shift: "Bloque desplazado" },
  how: [
    "Fíjate en las dos franjas rojas. La franja del engranaje azul pequeño gira de forma constante. La franja del engranaje naranja grande acelera y frena mientras pasan sus lados y sus esquinas.",
    "Una esquina de un engranaje cuadrado está más lejos del eje que el medio de un lado. Por eso los dientes de una esquina se mueven más rápido que los de un lado, y el empuje sobre el engranaje naranja cambia sin parar. Una esquina también necesita más sitio que un lado. Por eso el eje naranja está en un bloque verde que se desliza. El resorte empuja el bloque hacia atrás para que los dientes siempre queden juntos.",
    "Baja mucho la velocidad y fíjate en cómo el bloque verde entra y sale. Luego elige Más redonda. Los engranajes se abomban, el bloque casi no se mueve y la velocidad es más constante. Vuelve a Cuadrada y compara."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo los dos engranajes. Dos engranajes cuadrados no pueden mantenerse engranados en ejes que nunca se mueven, así que el bloque deslizante, los carriles y el resorte son inventados para dejarlos funcionar. Los lados están un poco curvados hacia fuera y las esquinas redondeadas para que los engranajes rueden con suavidad. Los tamaños, el número de dientes, las franjas rojas y el soporte son inventados. La imprenta se omitió.",
  text: "Engranajes rectangulares. Producen un movimiento giratorio del engranaje conducido a velocidad variable. Se usaron en una imprenta, cuyos tipos estaban colocados sobre un rodillo rectangular."
});
