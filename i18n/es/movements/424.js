M507.tr(424, {
  title: "Máquina de pistón cuadrado de Root",
  lede: "Una máquina de vapor con una caja cuadrada en lugar de un cilindro redondo. Un pistón se desliza de lado a lado en la caja, y un segundo pistón se desliza arriba y abajo dentro del primero. Juntos llevan un pasador en círculo, y el pasador hace girar una manivela.",
  alt: "Una caja de vapor alargada con la tapa delantera quitada. Dentro, un marco alto se desliza a izquierda y derecha, y un bloque dentro del marco se desliza arriba y abajo. Un pasador en el centro del bloque hace girar una manivela delante.",
  parts: {
    box: { name: "Caja de vapor", note: "La caja alargada en la que trabajan los pistones. Las tiras oscuras son las lumbreras por donde entra y sale el vapor." },
    outer: { name: "Pistón lateral", note: "Un marco alto que llena la caja de arriba abajo. El vapor de su lado izquierdo o derecho lo empuja de lado." },
    inner: { name: "Pistón interior", note: "Un bloque que llena el marco de lado a lado. El vapor de arriba o de abajo lo empuja hacia abajo o hacia arriba." },
    crank: { name: "Manivela y eje", note: "Un brazo en el eje. El eje se queda en el centro de la caja mientras el brazo da vueltas." },
    pin: { name: "Muñequilla", note: "Fijada en el centro del pistón interior. Fíjate cómo da vueltas en círculo." }
  },
  readouts: { x: "Pistón lateral", y: "Pistón interior" },
  closed: "Caja de vapor",
  how: [
    "Fíjate en los dos pistones. El marco alto solo va a izquierda y derecha. El bloque de dentro solo va arriba y abajo. Sin embargo, el pasador del centro del bloque da vueltas en círculo.",
    "El bloque va montado en el marco, así que se mueve de lado con el marco y arriba y abajo por su cuenta. Moverse de lado y arriba y abajo a la vez, con el ritmo adecuado, dibuja un círculo. El vapor empuja cada pistón por turnos, en la dirección en que ya va.",
    "Busca el momento en que un pistón se para al final de su recorrido. El otro va entonces a toda velocidad. Así la manivela siempre recibe un empuje y nunca se atasca en un punto muerto. Reduce la velocidad de la máquina para verlo. Elige Cerrado para ver la máquina como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La tapa delantera está quitada para que se vean los pistones, y la manivela está dibujada delante de la caja para que se vea. El soporte que sujeta el eje, la base y todas las medidas son inventados. Los tubos y las válvulas del vapor no están; los puntos azules muestran el vapor. Los puntos oscuros son vapor nuevo que empuja, y los claros son vapor usado que sale.",
  text: "Máquina de doble movimiento alternativo o de pistón cuadrado de Root. El \"cilindro\" A de esta máquina tiene forma cuadrada alargada y contiene dos pistones, B y C, el primero trabajando horizontalmente y el segundo verticalmente dentro de él; el pistón C está conectado con la muñequilla a de la manivela del eje principal b. Las lumbreras para la admisión del vapor se muestran en negro. Los dos pistones producen la rotación de la manivela sin puntos muertos."
});
