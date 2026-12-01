M507.tr(237, {
  title: "Trinquete de corona y uña",
  lede: "Una rueda en un eje vertical tiene dientes inclinados que se alzan alrededor de su borde, como una corona. Un brazo encima oscila de un lado a otro y lleva una uña que se engancha a los dientes. Cada oscilación en un sentido empuja la rueda unos cuantos dientes, y la oscilación de vuelta deja que la uña resbale sobre ellos.",
  alt: "Un tambor redondo y ancho en un eje vertical, visto desde arriba y de frente. Dientes inclinados se alzan alrededor de su borde. Un brazo delgado cruza la parte superior y gira en el extremo superior del eje. Cerca del borde, una pequeña placa cuelga del brazo y descansa entre dos dientes.",
  parts: {
    wheel: { name: "Rueda de corona", note: "Un tambor con dientes inclinados que se alzan alrededor del borde. Gira en su eje vertical. Fíjate en la franja roja de su parte superior." },
    arm: { name: "Brazo oscilante", note: "Una varilla delgada que gira en lo alto del eje. Oscila de un lado a otro y lleva la uña." },
    pawl: { name: "Uña", note: "Una pequeña placa que cuelga del brazo. Empuja un diente en un sentido y se levanta sobre los dientes en el otro. Míralo." },
    shaft: { name: "Eje", note: "El eje vertical al que está fija la rueda. Está en un cojinete fijo en la parte de abajo." }
  },
  controls: { swing: { label: "Recorrido del brazo", unit: "°", presets: { 10: "Mínimo", 30: "Medio", 50: "Amplio" } } },
  speed: { label: "Balanceos", unit: " por min" },
  readouts: { arm: "Brazo", wheel: "Rueda", teeth: "Avance" },
  how: [
    "El brazo cruza la parte superior de la rueda y oscila de un lado a otro alrededor del eje. Una pequeña placa llamada uña cuelga de él y descansa en el hueco entre dos dientes.",
    "Cuando el brazo oscila en un sentido, la uña empuja el lado empinado de un diente y lleva la rueda. Cuando vuelve, la uña encuentra la pendiente del siguiente diente. Sube, resbala por encima y cae en el siguiente hueco. La rueda se queda donde está. Así la rueda solo gira en un sentido.",
    "Prueba el recorrido Mínimo. La uña sube y baja en el mismo hueco y la rueda no se mueve. Luego prueba Medio y Amplio, y cuenta cuántos dientes avanza la rueda en cada oscilación."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra la uña como una placa curva fija al brazo. Aquí es una placa plana articulada al brazo, para que pueda levantarse sobre los dientes. Su propio peso la mantiene abajo. El tambor, el cojinete, la base, los tamaños y el número de dientes están inventados. Un poco de roce en el cojinete impide que la rueda retroceda.",
  values: { " tooth": " diente", " teeth": " dientes" },
  text: "Un movimiento circular alternativo del brazo superior hace que la uña unida a él produzca un movimiento circular intermitente del trinquete de corona o rueda de trapero."
});
