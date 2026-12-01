M507.tr(395, {
  title: "Llave de cuatro vías",
  lede: "Un tapón redondo gira dentro de una caja con cuatro tubos. Dos pasos curvos cortados en el tapón unen los tubos de dos en dos. Un cuarto de vuelta cambia las parejas, así que el vapor va al otro extremo del cilindro.",
  alt: "Un corte de un tapón redondo encajado en una caja cuadrada. Cuatro tubos salen de la caja por arriba, por abajo, a la izquierda y a la derecha. Dos pasos curvos del tapón unen tubos vecinos, y están coloreados para mostrar el vapor que entra y el vapor usado que sale.",
  parts: {
    plug: { name: "Tapón", note: "La pieza redonda que gira. El punto rojo muestra cuánto ha girado. Los dos pasos curvos están cortados en él." },
    steam: { name: "Vapor nuevo", note: "Entra por el tubo de arriba, pasa por un paso del tapón y sale hacia un extremo del cilindro." },
    exhaust: { name: "Vapor usado", note: "Vuelve desde el otro extremo del cilindro, pasa por el otro paso y sale por el tubo de abajo." }
  },
  controls: { pos: { label: "Posición del tapón", options: { "1": "Vapor a la izquierda", "2": "Vapor a la derecha" } } },
  closed: "Caja",
  readouts: { in: "El vapor va a", out: "El escape sale de" },
  values: { "Left end": "Extremo izquierdo", "Right end": "Extremo derecho", "Shut": "Cerrado" },
  how: [
    "El vapor entra por el tubo de arriba. Los tubos de la izquierda y de la derecha van a los dos extremos de un cilindro de vapor. El tubo de abajo deja escapar el vapor usado. El tapón tiene dos pasos curvos. Cada uno une dos tubos que están uno junto al otro.",
    "En la primera posición, un paso une el tubo de arriba con el de la izquierda. El vapor nuevo empuja el pistón desde la izquierda. El otro paso une el tubo de la derecha con el de abajo, así que el vapor del lado derecho sale empujado.",
    "Gira el tapón un cuarto de vuelta y los pasos pasan a la siguiente pareja de tubos. Ahora el vapor nuevo va al extremo derecho y el izquierdo hace el escape. Elige cada posición y mira los colores. Elige Cerrado para ver la llave tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que muestra las dos posiciones una al lado de la otra. Aquí un solo tapón gira entre ellas. La caja, su placa trasera y la longitud de los tubos son inventadas. El tapón y la caja están cortados para que veas los pasos. El cilindro al que llevan los tubos no se dibuja. En la realidad el tapón se gira con una palanca de mano, que se ha dejado fuera.",
  text: "Llave de cuatro vías, usada hace muchos años en las máquinas de vapor para admitir y expulsar el vapor del cilindro. Las dos posiciones representadas se producen con un cuarto de vuelta del tapón. Suponiendo que el vapor entra por arriba, en la figura superior el escape es por el extremo derecho del cilindro, y en la figura inferior el escape es por el extremo izquierdo, entrando el vapor, por supuesto, por la lumbrera opuesta."
});
