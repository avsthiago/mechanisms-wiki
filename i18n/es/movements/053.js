M507.tr(53, {
  title: "Inversor de marcha con embrague doble",
  lede: "Un eje siempre gira en el mismo sentido. Un embrague deslizante le permite mover un segundo eje hacia delante o hacia atrás, o dejarlo parado.",
  alt: "Un engranaje cónico en un eje vertical engrana con dos engranajes cónicos, uno frente al otro, en un eje horizontal. Un manguito de embrague entre ellos se desliza a la izquierda o a la derecha, movido por una palanca doblada en una esquina, llamada palanca acodada.",
  parts: {
    drive: { name: "Engranaje motriz", note: "En el eje motriz, que está vertical. Siempre gira en el mismo sentido." },
    loose: { name: "Engranajes locos", note: "Dos engranajes que están uno frente al otro y giran en sentidos opuestos. No están fijos al eje en el que se apoyan." },
    clutch: { name: "Embrague doble", note: "Un manguito con dientes en los dos extremos. Puede deslizarse por el eje, pero siempre gira con él." },
    out: { name: "Eje conducido", note: "El eje que se mueve. Fíjate en el disco de su extremo para ver hacia dónde gira." },
    lever: { name: "Palanca de cambio", note: "Empuja el embrague hacia la izquierda o hacia la derecha." }
  },
  controls: { clutch: { label: "Posición del embrague", options: { left: "Engranaje izquierdo", mid: "Punto muerto", right: "Engranaje derecho" } } },
  readouts: { in: "Eje motriz", out: "Eje conducido", st: "Embrague" },
  how: [
    "El engranaje motriz toca los dos engranajes laterales a la vez, uno a su izquierda y otro a su derecha. Eso los hace girar en sentidos opuestos. Pero están sueltos en su eje, así que el eje todavía no gira.",
    "El embrague es la única pieza trabada al eje. Deslízalo a la izquierda y sus dientes agarran el engranaje izquierdo, así que el eje gira con ese engranaje. Deslízalo a la derecha y agarra el otro, así que el eje gira en sentido contrario. En el medio no agarra ninguno, y el eje se frena hasta detenerse.",
    "Mira con atención cuando cambias de lado. El embrague espera hasta que los huecos se alinean con sus dientes, y entonces entra."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibujó dientes de embrague inclinados; aquí se usan cuadrados para que los dos lados agarren igual. El número de dientes de los engranajes, los tamaños y el soporte de la palanca son inventados.",
  values: { "Left gear": "Engranaje izquierdo", "Right gear": "Engranaje derecho", "Neutral": "Punto muerto", "Engaging": "Acoplando", "Waiting": "Esperando" },
  text: "El eje vertical se hace mover el horizontal en cualquier sentido, según se desee, mediante el embrague doble y los engranajes cónicos. Los engranajes del eje horizontal están sueltos, y el tercer engranaje los mueve en sentidos opuestos; el embrague doble se desliza sobre una chaveta o lengüeta fijada en el eje horizontal, que se hace girar hacia la derecha o hacia la izquierda, según el lado en que esté acoplado."
});
