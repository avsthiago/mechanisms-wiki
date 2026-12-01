M507.tr(329, {
  title: "Guía de engranajes para el vástago de un pistón",
  lede: "Un engranaje pequeño rueda por dentro de un anillo fijo con dientes del doble de tamaño. Un punto del borde del engranaje pequeño sube y baja en línea recta, sin ningún bamboleo hacia los lados. El vástago del pistón está sujeto a ese punto, así que no necesita ninguna otra guía.",
  alt: "Un gran volante de inercia con cuatro radios, y delante de él un anillo fijo con dientes por dentro, sostenido por dos patas inclinadas. Una rueda dentada pequeña, de la mitad de ancho, rueda dentro del anillo, llevada en un pasador por una placa del eje principal. Un vástago de pistón vertical está sujeto con un pasador al borde del engranaje pequeño y baja hasta un cilindro.",
  parts: {
    crank: { name: "Eje, placa y volante", note: "El eje principal hace girar el volante y una placa redonda. Un pasador de la placa lleva el engranaje pequeño en un círculo." },
    wheel: { name: "Engranaje pequeño", note: "Un engranaje de la mitad de ancho que el anillo. Gira en el pasador de la placa y rueda por dentro del anillo." },
    ring: { name: "Anillo fijo", note: "Un anillo con dientes por dentro, sujeto quieto por las dos patas. El engranaje pequeño rueda por él." },
    rod: { name: "Vástago del pistón", note: "Sujeto con un pasador al borde del engranaje pequeño. Baja hasta el cilindro, donde el vapor empuja el pistón." },
    dot: { name: "Punto rojo", note: "Un punto del engranaje pequeño. Fíjate en la línea que dibuja. Usa el control para moverlo." }
  },
  controls: { k: { label: "Punto rojo", options: { "0": "En el centro", "1": "En el borde", "0.5": "A medio camino" } } },
  closed: "Cilindro",
  readouts: { p: "Pistón", s: "Punto de lado" },
  how: [
    "La placa del eje lleva el engranaje pequeño en un círculo. Sus dientes ruedan sobre los dientes del anillo fijo. Mientras lo llevan en un sentido, al rodar hacen que gire en el otro, a la misma velocidad.",
    "El anillo es justo el doble de ancho que el engranaje pequeño. Por eso, un punto del borde del engranaje pequeño no da vueltas en un lazo. Se desliza arriba y abajo por una línea recta que cruza el medio del anillo. El vástago del pistón está sujeto a ese punto, así que sube y baja en línea recta. Nada lo empuja hacia los lados, así que no necesita corredera.",
    "Prueba el punto rojo en el borde, luego a medio camino y luego en el centro. Solo un punto del borde dibuja una línea recta. Los otros dibujan un óvalo o un círculo. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El cilindro, su tapa, la base, el cojinete detrás del volante, el brazo que lleva el pasador del engranaje pequeño, el número de dientes y todas las medidas son inventados. El cilindro está dibujado transparente para que se vea el pistón. El punto rojo y su línea se añadieron para mostrar el recorrido.",
  text: "Una guía para el vástago del pistón. El vástago del pistón, A, está conectado con un pasador unido a una rueda dentada, B, que gira en un pasador de manivela, llevado por una placa, C, fija en el eje. La rueda, B, gira alrededor de un engranaje interior fijo, D, de doble diámetro que B, y así se da movimiento al pasador de manivela, y el vástago del pistón se mantiene vertical."
});
