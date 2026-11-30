M507.tr(56, {
  title: "Palanca que acopla y desacopla un engranaje de torno",
  lede: "Un torno puede girar la pieza rápido o despacio. Una palanca desliza un engranaje grande hasta que engrana con uno pequeño, para un giro lento y fuerte. Baja la palanca y el engranaje grande se desliza hacia atrás y se aparta.",
  alt: "El extremo del cabezal de un torno. Una polea escalonada a la derecha lleva un engranaje pequeño. Un engranaje grande a la izquierda engrana con él. Delante, una palanca vertical con una ranura curva sujeta el eje del engranaje grande.",
  parts: {
    drive: { name: "Engranaje pequeño", note: "Está fijo al eje de la polea escalonada, así que gira todo el tiempo. Su franja roja muestra que gira." },
    pulley: { name: "Polea escalonada", note: "Una polea con escalones movida por una correa, que aquí se ha dejado fuera. Pasar la correa a otro escalón cambia la velocidad." },
    driven: { name: "Engranaje grande", note: "Gira en un eje corto sujeto en un bloque deslizante. Fíjate en la franja roja: solo la mueven mientras sus dientes tocan el engranaje pequeño." },
    lever: { name: "Palanca", note: "Oscila sobre un pasador del armazón. La ranura curva de su extremo inferior sujeta el eje del engranaje grande." }
  },
  controls: { lever: { label: "Palanca", options: { up: "Arriba, acoplada", down: "Abajo, desacoplada" } } },
  readouts: { pul: "Polea", big: "Engranaje grande" },
  how: [
    "La correa mantiene girando la polea y el engranaje pequeño. Cuando la palanca está arriba, el engranaje grande se aprieta contra el pequeño. Sus dientes se traban, así que el engranaje grande también gira, despacio y en sentido contrario.",
    "La palanca oscila sobre un pasador. El eje del engranaje grande pasa por una ranura curva de la palanca y por una ranura recta del armazón. La ranura curva no está centrada en el pasador. Un extremo está más lejos del pasador que el otro. Al bajar la palanca, la ranura se desliza por el eje y lo acerca al pasador. La ranura recta solo le deja moverse hacia atrás, así que el engranaje grande se separa del pequeño.",
    "Prueba Abajo, desacoplada. Mira cómo el eje se desliza hacia atrás y el engranaje grande se frena hasta detenerse. Luego sube la palanca y mira cómo los dientes se vuelven a encontrar."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La forma exacta del armazón y de la palanca, el bloque deslizante, el número de dientes y los tamaños son inventados. El cojinete lejano del eje de la polea y la correa se han dejado fuera. En unos engranajes de verdad puede hacer falta un pequeño empujón para que el diente entre en el hueco; el modelo los alinea al cerrarse.",
  values: {},
  text: "Se usa para acoplar y desacoplar el cambio de velocidades de los tornos. Al bajar la palanca, el eje de la rueda grande se retira hacia atrás porque la ranura por la que se desliza está tallada excéntrica respecto al centro o fulcro de la palanca,"
});
