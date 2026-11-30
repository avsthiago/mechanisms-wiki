M507.tr(387, {
  title: "Escalera de muelle que se nivela sola",
  lede: "Una escalera une un muelle con un bote que flota. Cuando baja la marea, el bote se hunde y la escalera se inclina cada vez más. Sus escalones se mantienen planos todo el tiempo, así que siempre es seguro pisarlos.",
  alt: "Un muelle con una barandilla a la derecha y un bote sobre el agua a la izquierda. Una escalera hecha de dos barras largas, una sobre otra, va desde un poste del muelle hasta un poste del bote. Escalones planos cuelgan entre las barras de abajo, cada uno sujeto por una varilla inclinada desde la barra de arriba.",
  parts: {
    posts: { name: "Postes del muelle", note: "Postes verticales en el borde del muelle. Las barras de la escalera giran sobre pasadores en ellos." },
    bars: { name: "Zancas y pasamanos", note: "Las barras de abajo llevan los escalones; las de arriba son los pasamanos. Las cuatro barras y los dos pares de postes forman un armazón cuyos lados se mantienen paralelos." },
    steps: { name: "Escalones", note: "Cada escalón gira sobre un pasador en su borde de atrás. Fíjate en la franja roja de un escalón: se mantiene plano." },
    rods: { name: "Varillas", note: "Cada varilla cuelga del pasamanos y sujeta el borde delantero de un escalón." },
    boat: { name: "Bote y sus postes", note: "Flota subiendo y bajando con la marea. Sus postes se mantienen verticales, y se acerca un poco mientras la escalera se inclina." }
  },
  controls: { low: { label: "Cuánto baja la marea", presets: { "50": "Poco", "110": "Normal", "140": "Mucho" } } },
  speed: { label: "Velocidad de la marea", unit: " por min" },
  readouts: { t: "Marea bajada", s: "Inclinación de la escalera" },
  how: [
    "Con la marea alta, el bote está a la altura del muelle y la escalera está plana. Cuando baja el agua, el bote se hunde y el extremo lejano de la escalera baja. Aun así los escalones se mantienen planos.",
    "Cada escalón gira sobre un pasador en su borde de atrás, en la barra de abajo. Una varilla cuelga del pasamanos, justo encima de ese pasador, y sujeta el borde delantero. La varilla, el escalón y el trozo de poste entre las barras forman un triángulo que no puede cambiar de forma. Las barras solo deslizan ese triángulo sin girarlo, porque los postes del bote se mantienen verticales como los postes del muelle.",
    "Prueba una bajada pequeña de la marea, luego una grande. La escalera se inclina más, pero el escalón rojo sigue plano."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que muestra la escalera con marea alta y con marea baja. Aquí la marea se mueve entre las dos. Se deja que el bote se acerque al muelle mientras la escalera se inclina, ya que la escalera no puede estirarse. La anchura de la escalera, los pasadores, el muelle y todos los tamaños se inventaron.",
  values: {},
  text: "Escalera autoajustable para muelles donde hay subida y bajada de la marea. Los escalones están articulados por un borde en barras de madera que forman las zancas, y su otro borde está sostenido por varillas colgadas de barras que forman los pasamanos. Los escalones permanecen horizontales sea cual sea la posición que tome la escalera."
});
