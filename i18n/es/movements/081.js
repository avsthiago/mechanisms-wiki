M507.tr(81, {
  title: "Engranaje con dientes parciales y cremallera con resorte",
  lede: "Un engranaje con dientes solo en parte de su borde levanta una varilla dentada y luego la suelta. Un resorte la hace bajar de golpe, lista para la siguiente subida. Un giro constante se convierte en una subida lenta y una caída rápida.",
  alt: "Una varilla vertical con dientes de engranaje a lo largo de parte de su longitud, sujeta en dos guías. Un engranaje a la derecha tiene dientes solo en parte de su borde. Encima de la varilla, un resorte helicoidal une la guía de arriba con una placa en el extremo superior de la varilla.",
  parts: {
    gear: { name: "Engranaje motor", note: "Un engranaje con dientes solo en parte de su borde, y el resto liso. Fíjate en la franja roja para contar sus vueltas." },
    rod: { name: "Varilla dentada", note: "Una barra recta con dientes, llamada cremallera. Se desliza hacia arriba y hacia abajo en dos guías fijas." },
    spring: { name: "Resorte", note: "Está enganchado entre la guía de arriba y la placa que hay en lo alto de la varilla. Se estira cuando la varilla sube y la tira hacia abajo de nuevo." }
  },
  controls: { k: { label: "Dientes del engranaje", options: { "3": "3 dientes", "5": "5 dientes", "7": "7 dientes" } } },
  readouts: { h: "Varilla", n: "Subidas" },
  how: [
    "El engranaje gira en el sentido de las agujas del reloj todo el tiempo. Mientras sus dientes pasan por la varilla, se enganchan en los dientes de la varilla y la empujan hacia arriba. El resorte de arriba se estira al subir la varilla.",
    "Luego el último diente deja la varilla. La parte lisa del borde es demasiado pequeña para tocar los dientes de la varilla, así que nada la sostiene. El resorte la tira hacia abajo, recta, hasta su tope. Allí espera hasta que el primer diente vuelve a llegar y cae en el mismo hueco de antes.",
    "Cuantos más dientes tiene el engranaje, más sube la varilla y menos descansa. Prueba 3 dientes, luego 7, y mira hasta dónde sube la varilla."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El resorte de Brown empuja la varilla hacia abajo; aquí cuelga de la guía de arriba y tira, lo que necesita las mismas pocas piezas. La placa de detrás, las guías, el tope bajo la varilla, los tamaños y el número de dientes son inventados. La opción de 3 o 5 dientes se añadió para comparar.",
  values: { "lifting": "subiendo", "falling": "cayendo", "resting": "en reposo" },
  text: "Se da un movimiento rectilíneo alternativo a la varilla cremallera, B, por la revolución continua del engranaje recto mutilado, A, mientras el resorte espiral, C, fuerza a la varilla a volver a su posición original cuando los dientes del engranaje A abandonan la cremallera."
});
