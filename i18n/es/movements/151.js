M507.tr(151, {
  title: "Tornillo sin fin y tornillos de rosca derecha e izquierda",
  lede: "Un tornillo pequeño en el eje de arriba, llamado tornillo sin fin, hace girar un engranaje, llamado rueda helicoidal. La rueda va en un eje largo con una rosca enrollada en un sentido en la mitad izquierda y en el sentido contrario en la mitad derecha. Dos bloques sobre las roscas se acercan o se alejan entre sí, despacio y con mucha fuerza.",
  alt: "Un eje largo y horizontal con una rosca cerca de cada punta y un engranaje alto y delgado en el medio. Encima de la rueda, un tornillo corto en un eje que apunta hacia ti y termina en un disco redondo de manivela. Hay un bloque en cada rosca.",
  parts: {
    worm: { name: "Tornillo sin fin", note: "Un tornillo corto en el eje de arriba que mueve la rueda. Su extremo redondo mira hacia ti, con una franja roja para que cuentes sus vueltas." },
    wheel: { name: "Rueda helicoidal", note: "Está en el medio del eje largo y la mueve el tornillo sin fin. Fíjate en el diente rojo que avanza despacio." },
    screw: { name: "Eje movido", note: "La rosca de la mitad izquierda está enrollada en un sentido. La rosca de la mitad derecha está enrollada en el sentido contrario. Las franjas rojas muestran que gira." },
    nuts: { name: "Tuercas", note: "Dos bloques violeta, uno en cada rosca. No pueden girar, así que las roscas los empujan a lo largo del eje. Fíjate en cómo se mueven." }
  },
  controls: { dir: { label: "Gira el tornillo sin fin para que las tuercas vayan", options: { in: "Juntas", out: "Separadas" } } },
  readouts: { turns: "Tornillo sin fin", gap: "Separación" },
  speed: { label: "Velocidad del tornillo sin fin", unit: " rpm" },
  how: [
    "Gira el extremo con la manivela del tornillo de arriba, el tornillo sin fin. Su rosca empuja los dientes de la rueda, un diente por cada vuelta. Así la rueda gira mucho más despacio que el tornillo sin fin.",
    "La rueda está fija a un eje largo, así que el eje gira con ella. La mitad izquierda del eje tiene una rosca enrollada en un sentido. La mitad derecha tiene una rosca enrollada en el sentido contrario. Cada bloque, llamado tuerca, no puede girar. La rosca lo empuja a lo largo del eje. Las dos roscas empujan en sentidos opuestos, así que las tuercas se acercan o se alejan.",
    "El tornillo sin fin es rápido y las tuercas son lentas, así que las tuercas se mueven muy poco por cada vuelta del tornillo sin fin. Prueba Juntas, luego Separadas, y mira la separación entre las tuercas."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La base, los soportes en los extremos del eje largo, la placa que sujeta el tornillo sin fin, el riel que impide que las tuercas giren, el disco de la manivela y las medidas son inventados. La rueda tiene dientes rectos y simples, como en el dibujo. Las tuercas se detienen al llegar al final de las roscas. En una máquina real el tornillo sin fin se atascaría ahí.",
  values: { " turns": " vueltas" },
  text: "Movimiento circular continuo convertido en movimiento rectilíneo continuo, pero mucho más lento. El tornillo sin fin del eje superior, al actuar sobre la rueda dentada del eje roscado, hace que las roscas de derecha e izquierda muevan las tuercas que están sobre ellas, acercándolas o alejándolas entre sí según el sentido de la rotación."
});
