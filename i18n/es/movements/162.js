M507.tr(162, {
  title: "Regulador de una rueda hidráulica",
  lede: "Dos bolas giran en un eje vertical. Cuando la rueda va demasiado rápido, se abren, y un tren de engranajes levanta una compuerta para dejar entrar menos agua. Cuando va demasiado lenta, la compuerta baja para dejar entrar más agua.",
  alt: "Un eje vertical con un anillo arriba tiene dos brazos articulados en forma de rombo. De cada lado cuelga una bola redonda. Un manguito se desliza por el eje debajo de ellas. Un eje horizontal con engranajes cónicos mueve el eje vertical desde la izquierda. Dos engranajes cónicos sueltos se miran más abajo, con un eje horizontal entre ellos que llega a una compuerta pequeña en un marco.",
  parts: {
    drive: { name: "Eje y engranajes de arriba", note: "La máquina hace girar el eje motor. Dos engranajes cónicos pasan el giro al eje vertical." },
    balls: { name: "Bolas y brazos", note: "Las bolas se abren al girar más rápido el eje. Sus brazos están articulados, así que el manguito sube cuando ellas suben." },
    pin: { name: "Manguito y clavija", note: "El manguito se desliza por el eje y gira con él. Fíjate en la clavija. Sube y baja con las bolas." },
    loose: { name: "Engranajes locos", note: "Dos engranajes están sueltos en el eje. Cada uno tiene un pequeño perno. Se quedan quietos hasta que la clavija empuja un perno." },
    gate: { name: "Eje inferior y compuerta", note: "Los engranajes locos hacen girar este eje en un sentido o en el otro. Un tornillo y una rueda lo frenan, y una cuerda sube o baja la compuerta." }
  },
  controls: { load: { label: "Peso en el manguito", options: { light: "Ligero", drawn: "Como en el dibujo", heavy: "Pesado" } } },
  speed: { label: "Velocidad de la máquina", unit: " rpm" },
  readouts: { ang: "Ángulo de las bolas", gate: "Compuerta arriba" },
  how: [
    "La máquina hace girar el eje motor. Dos engranajes cónicos pasan el giro hacia abajo, al eje vertical. El eje lleva dos bolas en brazos articulados, y las bolas se abren al girar.",
    "Cuando la máquina acelera, las bolas se abren y suben el manguito. La clavija roja del manguito engancha entonces un perno del engranaje loco de arriba. Ese engranaje gira con el eje y mueve el eje inferior, que levanta la compuerta. Cuando la máquina se frena, la clavija baja y engancha el engranaje de abajo. Este hace girar el eje en el otro sentido, y la compuerta baja. Entre medio, la clavija no toca ningún perno y la compuerta se queda quieta.",
    "Mueve el control de velocidad de lento a rápido y mira la clavija y la compuerta. Después prueba un manguito pesado. Las bolas necesitan más velocidad para subir."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El soporte, la pared, la compuerta con sus guías y su cuerda, y el tornillo y la rueda que frenan la compuerta son inventados. La clavija está unida al manguito por una varilla escondida dentro del eje. Las bolas suben y bajan según una regla simple de resorte y peso, no por una máquina real. La velocidad de la máquina la fija el control, así que la compuerta no frena la máquina como ocurriría en la vida real. Al final de su recorrido, la cuerda resbala en el tambor.",
  values: {},
  text: "Regulador de rueda hidráulica que actúa con el mismo principio que el 161, pero por otros medios. El regulador es movido por el eje horizontal superior y los engranajes cónicos, y los engranajes inferiores controlan la subida y la bajada de la compuerta o esclusa por encima de la cual o a través de la cual fluye el agua hacia la rueda. La acción es la siguiente: los dos engranajes cónicos de la parte inferior del eje central, que están provistos de pernos, van montados sueltos en dicho eje y permanecen en reposo mientras el regulador tenga la velocidad adecuada; pero en cuanto aumenta la velocidad, las bolas, al salir más lejos, elevan la clavija que está unida a un manguito suelto que se desliza arriba y abajo por el eje, y esta clavija, al entrar en contacto con el perno del engranaje cónico superior, hace que ese engranaje gire con el eje y dé movimiento al eje horizontal inferior en un sentido tal que haga subir la esclusa o compuerta, y reduzca así la cantidad de agua que pasa a la rueda. Por el contrario, si la velocidad del regulador disminuye por debajo de la necesaria, la clavija baja y da movimiento al engranaje cónico inferior, que mueve el eje horizontal en sentido opuesto y produce un efecto contrario."
});
