M507.tr(116, {
  title: "Cremallera doble en lugar de manivela",
  lede: "Un armazón se desliza de un lado a otro en línea recta, como un cajón. Dos barras dentadas del armazón hacen girar un eje, y el eje siempre gira en el mismo sentido. Convierte un simple empujar y tirar en un giro constante, el trabajo que hace una manivela.",
  alt: "Un armazón rectangular está sobre una bancada. Una barra dentada recorre su borde delantero, bajo un eje, y otra barra dentada recorre su borde trasero, sobre el eje. Dos engranajes del eje engranan con las barras. Fuera de cada engranaje, una rueda con dientes inclinados está fijada al eje, y un dedo del engranaje se apoya en ella.",
  parts: {
    frame: { name: "Armazón deslizante y cremalleras", note: "Un armazón con una barra dentada en cada lado largo, llamada cremallera. Una barra está bajo el eje y la otra sobre él, y están una al lado de la otra en profundidad. Fíjate en el bloque rojo del armazón." },
    pinion: { name: "Engranajes locos", note: "Dos engranajes que van sueltos en el eje, uno para cada cremallera. Giran en un sentido cuando el armazón va a la derecha y en el otro cuando va a la izquierda." },
    pawl: { name: "Uñas", note: "Una uña es un dedo de un engranaje que se apoya en los dientes inclinados de la rueda de trinquete que tiene al lado. Empuja en un sentido y resbala en el otro. La que se pone roja es la que empuja." },
    shaft: { name: "Eje y ruedas de trinquete", note: "El eje tiene una rueda de trinquete fija en cada extremo del par. Cada una tiene dientes inclinados. La marca roja del extremo del eje siempre da vueltas en el mismo sentido." }
  },
  controls: { stroke: { label: "Longitud de la carrera", presets: { "50": "Corta", "100": "Media", "160": "Larga" } } },
  speed: { label: "Carreras", unit: " por min" },
  readouts: { x: "Armazón", t: "Eje" },
  viewLabels: { "3d": "3D", front: "Frente", top: "Arriba" },
  how: [
    "El armazón se desliza a izquierda y derecha. Sus dos barras dentadas hacen girar dos engranajes del eje. Como una barra está bajo el eje y la otra sobre él, los engranajes siempre giran en sentidos opuestos. Cada engranaje tiene un dedo llamado uña que se apoya en una rueda de trinquete, una rueda con dientes inclinados. La rueda de trinquete está fija al eje.",
    "Cuando el armazón va a la derecha, el engranaje delantero gira en un sentido. Su uña agarra un diente y hace girar el eje. El engranaje trasero gira en el otro sentido, así que su uña resbala sobre los dientes y hace clic. Cuando el armazón va a la izquierda, los trabajos se cambian. Ahora el engranaje trasero hace girar el eje en el mismo sentido que antes. Así el eje nunca gira hacia atrás.",
    "Fíjate en la uña que se pone roja. Tras cada cambio de sentido hay una breve espera antes de que la otra uña agarre un diente. Prueba la carrera Corta, luego la Larga, y compara cuánto da la vuelta la marca roja del eje con cada carrera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra el armazón ovalado con una barra en cada extremo. La bancada, la placa de atrás, el bloque rojo, las esferas de los extremos del eje, las medidas y los números de dientes son inventados. Los engranajes están colocados en lados opuestos del eje para que giren en sentidos opuestos, y eso es lo que permite que las dos ruedas de trinquete hagan girar el eje en el mismo sentido. Un eje de verdad seguiría girando un poco entre empujones. Aquí se detiene al instante.",
  values: { " turns": " vueltas" },
  text: "Un sustituto de la manivela. El movimiento rectilíneo alternativo del armazón que lleva la cremallera doble produce un movimiento giratorio uniforme del eje del piñón. Se usa un piñón separado para cada cremallera, estando las dos cremalleras en planos distintos. Los dos piñones van sueltos en el eje. Una rueda de trinquete está fija en el eje, por fuera de cada piñón, y una uña fijada al piñón engrana en ella, teniendo una rueda de trinquete sus dientes orientados en un sentido y la otra en el sentido opuesto. Cuando las cremalleras se mueven en un sentido, un piñón hace girar el eje mediante su uña y su trinquete; y cuando las cremalleras se mueven en el sentido opuesto, el otro piñón actúa del mismo modo, girando siempre un piñón suelto sobre el eje."
});
