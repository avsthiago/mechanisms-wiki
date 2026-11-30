M507.tr(31, {
  title: "Tornillo sin fin y rueda helicoidal",
  lede: "Un tornillo en un eje horizontal gira una rueda dentada que está justo debajo. Con cada vuelta del tornillo, la rueda avanza solo un diente. Así, un eje rápido se convierte en un eje muy lento y fuerte, en ángulo recto con el primero.",
  alt: "Un engranaje grande, de pie, visto de frente. Encima, un tornillo corto en un eje horizontal tiene su rosca metida en un hueco entre los dientes de arriba. Una manivela gira el tornillo, y un diente de la rueda es rojo.",
  parts: {
    worm: { name: "Tornillo sin fin", note: "Un tornillo corto fijo al eje horizontal, también llamado tornillo sin fin. Fíjate en la franja roja del eje para contar sus vueltas." },
    wheel: { name: "Rueda helicoidal", note: "Un engranaje, llamado rueda helicoidal, cuyos dientes de arriba encajan en la rosca del tornillo. Fíjate en el diente rojo: avanza despacio, un diente por cada vuelta del tornillo." },
    crank: { name: "Manivela", note: "El mango que gira el tornillo. En una máquina de verdad lo haría un motor." }
  },
  controls: { starts: { label: "Tornillo", options: { 1: "Una rosca", 2: "Dos roscas" } } },
  readouts: { in: "Tornillo", out: "Rueda" },
  how: [
    "Gira la manivela y el tornillo, llamado tornillo sin fin, gira en su eje. La rosca parece deslizarse hacia un lado a lo largo del eje. Está metida en un hueco entre dos dientes de la rueda, así que empuja un diente hacia delante.",
    "En una vuelta del tornillo, la rosca avanza la distancia que hay de una rosca a la siguiente. Esa distancia es la misma que hay de un diente al siguiente. Por eso una vuelta mueve la rueda un diente. La rueda no puede hacer girar el tornillo hacia atrás, porque al empujar un diente solo lo aprieta contra la rosca.",
    "Algunos tornillos tienen dos roscas enrolladas una junto a otra. Entonces cada vuelta mueve la rueda dos dientes, y la rueda va el doble de rápido. Prueba Una rosca, luego Dos roscas, y fíjate en el diente rojo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La manivela, la placa y los cojinetes que sujetan los ejes, los tamaños y el número de dientes son inventados. La rueda tiene dientes rectos y sencillos, como en el dibujo. Una rueda helicoidal de verdad tiene dientes inclinados y huecos, para que la rosca apriete el diente entero. El tornillo de dos roscas se añadió para comparar.",
  values: {},
  text: "Tornillo sin fin (o tornillo infinito) y rueda helicoidal. Esto produce el mismo resultado que el 29; y, como es más fácil de construir, se usa con más frecuencia."
});
