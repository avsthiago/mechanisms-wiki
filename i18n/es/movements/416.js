M507.tr(416, {
  title: "Resorte para pasar el punto muerto",
  lede: "Un pedal, accionado con el pie, hace girar una rueda mediante una manivela y una biela. Dos veces por vuelta la biela apunta directamente al eje, y un empuje ahí no hace nada. Un resorte aparta la manivela de esos puntos muertos, así que el pedal siempre arranca.",
  alt: "Una rueda pesada con una manivela en su cara. Una biela larga cuelga de la muñequilla hasta un pedal que gira cerca del suelo. Un cordón va de la muñequilla a un tambor de resorte sobre un poste a la izquierda.",
  parts: {
    treadle: { name: "Pedal", note: "El pedal del pie. Oscila sobre una clavija cerca del suelo. El pie presiona hacia abajo el extremo izquierdo, que es largo." },
    wheel: { name: "Rueda y manivela", note: "Una rueda pesada con una manivela en su cara. Fíjate en cómo gira la muñequilla roja." },
    rod: { name: "Biela", note: "Une la muñequilla con el extremo corto del pedal. Solo puede empujar o tirar a lo largo de su longitud." },
    spring: { name: "Resorte y cordón", note: "Un resorte en espiral enrolla un tambor del poste fijo. Un cordón del tambor tira siempre de la muñequilla hacia el poste." }
  },
  controls: { k: { label: "Fuerza del resorte", presets: { "1": "Débil", "5": "Como en el dibujo", "10": "Fuerte" } } },
  readouts: { foot: "Pie", rpm: "Rueda", dc: "Distancia al punto muerto" },
  values: { "Pushing": "Empujando", "Resting": "Descansando" },
  how: [
    "El pie presiona el pedal durante unas vueltas, y luego descansa. Fíjate en dónde se detiene la manivela cada vez. El pie solo puede empujar hacia abajo, así que mueve la rueda durante la mitad de cada vuelta. La rueda pesada la lleva a través de la otra mitad.",
    "Cuando la muñequilla está justo encima o debajo del eje, la biela empuja directamente hacia el eje. Ese empuje no puede hacerlo girar en absoluto. Esos son los puntos muertos. Sin ayuda, el peso del pedal deja que la manivela se asiente en uno de ellos, y entonces el pie se atasca. El cordón tira de la muñequilla hacia la izquierda, así que la manivela queda en reposo lejos de los puntos muertos.",
    "Cuando la manivela queda en reposo hacia un lado, un empuje del pedal la pone en marcha enseguida. Prueba un resorte débil y mira cómo se detiene cerca de un punto muerto, o del lado equivocado, donde el pie no puede arrancarla. Luego prueba el resorte como en el dibujo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra el resorte como un círculo alrededor de un poste con una línea hasta la muñequilla; aquí es un resorte en espiral que enrolla un tambor, y la línea es un cordón. El armazón, el suelo, los pesos de las piezas, el rozamiento de los cojinetes y el empuje del pie son inventados. El pie no se muestra; presiona solo mientras el pedal puede bajar.",
  text: "Un dispositivo para ayudar a la manivela de un movimiento de pedal a pasar los puntos muertos. El resorte helicoidal, A, tiende a mover la manivela, B, en una dirección en ángulo recto con los puntos muertos."
});
