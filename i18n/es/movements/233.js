M507.tr(233, {
  title: "Topes para una rueda de linterna",
  lede: "Una rueda de linterna tiene pasadores redondos en lugar de dientes. Aquí dos topes distintos descansan sobre los pasadores. Uno es un tope firme que sujeta la rueda en un sentido. El otro solo la estabiliza.",
  alt: "Un disco vertical con un anillo de pasadores redondos que salen de su cara gira en un eje. A la izquierda, una palanca articulada lejos lleva un pequeño rodillo que está entre dos pasadores. A la derecha, una barra plana articulada en su extremo lejano descansa sobre los pasadores, y su extremo cortado presiona contra un pasador.",
  parts: {
    wheel: { name: "Rueda de linterna", note: "Un disco con un anillo de pasadores redondos, dibujados claros. Los pasadores hacen el trabajo de los dientes." },
    roller: { name: "Palanca de rodillo", note: "Una palanca pesada con una pequeña rueda en su extremo. La rueda se asienta en el hueco entre dos pasadores. Nunca bloquea la rueda, así que nunca se pone roja." },
    hook: { name: "Barra con gancho", note: "Una barra plana con el extremo cortado en diagonal. Un pasador que choca con el extremo cortado se detiene en seco. Se pone roja mientras sujeta." }
  },
  controls: { use: { label: "Topes apoyados en la rueda", options: { both: "Ambos", roller: "Palanca de rodillo", hook: "Barra con gancho" } } },
  readouts: { hand: "La mano intenta", gear: "La rueda gira" },
  how: [
    "La rueda gira en sentido contrario a las agujas del reloj, como si la moviera una mano. Los pasadores de arriba se deslizan bajo la barra plana y la levantan, y luego cae con un clic. El rodillo sube por encima de cada pasador y se asienta en el siguiente hueco. Después la mano intenta girar la rueda hacia atrás, en el sentido de las agujas del reloj. Las lecturas muestran un signo menos para ese sentido.",
    "Al ir hacia atrás, un pasador choca con el extremo inclinado de la barra plana. El empuje apunta hacia atrás a lo largo de la barra y un poco hacia abajo, así que la barra se aprieta más contra los pasadores. No puede levantarse, y la rueda se detiene. El rodillo es distinto. Un pasador lo encuentra por su lado redondo, así que un empuje desde cualquier lado simplemente lo hace rodar por encima.",
    "Así, el rodillo no bloquea la rueda. Su peso solo evita que la rueda se deslice cuando nada la empuja, y cede ante un empuje firme en cualquier sentido. Prueba la palanca de rodillo sola y mira cómo la rueda va hacia atrás tan fácilmente como hacia delante. Luego prueba la barra con gancho sola."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo parte de la rueda y los dos topes. La placa vertical, los pasadores de las articulaciones y el número de pasadores están inventados. Brown dibuja la palanca de rodillo cruzando un pasador; aquí la palanca pasa justo delante de los pasadores y solo su rodillo baja entre ellos. Un tope que se desactiva simplemente se retira.",
  values: {},
  text: "Muestra dos clases distintas de topes para una rueda de linterna."
});
