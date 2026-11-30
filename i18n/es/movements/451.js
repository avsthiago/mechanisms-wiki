M507.tr(451, {
  title: "Bomba impelente con cámara de aire",
  lede: "Una bomba impelente solo empuja el agua hacia fuera en la bajada, así que el agua sale a chorros. Aquí el agua va primero a una cúpula cerrada con aire atrapado dentro. El aire comprimido sigue empujando mientras el pistón vuelve a subir, y el agua sale de forma continua.",
  alt: "Una bomba cortada por la mitad. Un pistón macizo se desliza en un tubo abierto por arriba, a la derecha, movido por una palanca sobre un soporte curvo. Un conducto va desde el fondo del tubo hasta una aleta articulada bajo una cúpula redonda y alta, a la izquierda. Un tubo baja por la parte superior de la cúpula y un segundo tubo sale por el lado y se dobla hacia arriba. Puntos azules muestran el agua, con aire encima en la cúpula.",
  parts: {
    handle: { name: "Palanca y varilla", note: "Empuja hacia abajo el extremo con forma de bola y la varilla y el pistón bajan." },
    piston: { name: "Pistón", note: "Es macizo, con una banda de cuero alrededor. Aspira el agua al subir y la empuja hacia fuera al bajar." },
    valves: { name: "Válvulas", note: "Una tapa en el fondo del tubo deja entrar el agua del pozo. Una aleta articulada bajo la cúpula deja entrar el agua en ella y no la deja volver. Fíjate en las marcas rojas." },
    air: { name: "Cámara de aire", note: "Una cúpula cerrada con aire atrapado arriba. El agua comprime el aire, y el aire empuja el agua hacia fuera por los dos tubos de salida." },
    body: { name: "Cuerpo de la bomba", note: "El tubo por donde se desliza el pistón, el tubo que viene del pozo y el conducto hasta la cúpula." }
  },
  controls: { air: { label: "Aire en la cúpula", presets: { "10": "Poco", "50": "Mitad", "100": "Lleno" } } },
  readouts: { q: "Entregado", s: "Carrera", p: "Aire" },
  speed: { label: "Golpes", unit: " por min" },
  closed: "Bomba",
  how: [
    "Mira cómo baja el pistón. Empuja el agua por el conducto, más allá de la aleta, hasta la cúpula. El agua no puede salir tan rápido, así que sube en la cúpula y comprime el aire que hay encima.",
    "Cuando el pistón vuelve a subir, la aleta se cierra. El aire comprimido se expande otra vez y sigue empujando el agua por los dos tubos, y los chorros casi no disminuyen entre un golpe y otro. Después de unos golpes el aire se ajusta a una compresión constante, y el agua sube y baja solo un poco en la cúpula.",
    "Mucho aire funciona como un cojín blando. Poco aire es duro, así que se comprime y vuelve rápidamente. Prueba la cúpula llena, luego con poco aire, y mira cómo los chorros empiezan a salir a tirones. Elige Cerrada para ver la bomba como es por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que es un corte. La mitad delantera de la bomba se ha quitado para que veas el interior. El conducto hasta la cúpula se dibuja como un tubo sencillo, y la cintura de la cúpula se ha dejado fuera. Los tamaños, la forma de las válvulas, la facilidad con que el agua sale de los tubos y el tamaño inventado que se usa para los litros no vienen del libro. Los tubos están cortados cortos, y el modelo empieza con la bomba llena de agua y el aire ya comprimido.",
  values: { " L": " L", " bar": " bar", "Up": "Subiendo", "Down": "Bajando", "Stopped": "Parada" },
  keep: ["bar"],
  text: "Bomba impelente, igual que la anterior, con el añadido de una cámara de aire en la salida, para producir un flujo constante. La salida de la cámara de aire se muestra en dos lugares, de cualquiera de los cuales se puede sacar agua. El aire es comprimido por el agua durante la carrera descendente del pistón, y se expande y empuja el agua fuera de la cámara durante la carrera ascendente."
});
