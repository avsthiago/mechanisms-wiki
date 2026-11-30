M507.tr(409, {
  title: "Compás de proporción",
  lede: "Dos patas largas se cruzan como unas tijeras y tienen una punta afilada en cada uno de sus cuatro extremos. Las dos puntas de arriba están siempre separadas una fracción fija de lo que están las dos de abajo. Mide algo con un extremo y cópialo, más grande o más pequeño, con el otro.",
  alt: "Dos patas planas cruzadas en forma de X, cada una con una ranura larga y una punta afilada en ambos extremos. Una corredera redonda con anillos está donde se cruzan. Pequeñas marcas de una escala recorren una pata junto a la ranura.",
  parts: {
    legs: { name: "Dos patas", note: "Dos barras planas con una ranura larga cada una. Se cruzan y giran alrededor de la corredera, y cada una termina en una punta afilada." },
    slide: { name: "Corredera y tornillo", note: "Un pasador que atraviesa las dos ranuras, con un anillo a cada lado. Puede moverse por las ranuras y fijarse con un tornillo." },
    scale: { name: "Escala", note: "Marcas a lo largo de una pata. El anillo señala la marca de la proporción que has elegido." },
    gap: { name: "Aberturas", note: "Líneas rojas que unen cada pareja de puntas. Fíjate en cómo la larga siempre crece con la corta." }
  },
  controls: { ratio: { label: "Proporción de las aberturas", presets: { "1": "Mismo tamaño", "2": "Doble", "3": "Triple" } } },
  speed: { label: "Velocidad", unit: " ciclos por min" },
  readouts: { s: "Extremo corto", l: "Extremo largo", r: "Proporción" },
  how: [
    "La corredera mantiene unidas las dos patas donde se cruzan. Las patas se abren y se cierran alrededor de ella. Mira las dos líneas rojas. Cuando una se hace más larga, la otra también.",
    "Cada pareja de puntas está separada el mismo ángulo vista desde la corredera. Así, la abertura de cada extremo depende de lo lejos que estén las puntas de la corredera. Si los extremos largos están al doble de distancia de la corredera que los cortos, su abertura es siempre el doble de grande.",
    "Afloja el tornillo y mueve la corredera por las ranuras. Prueba Mismo tamaño, luego Doble, luego Triple, y compara las dos aberturas."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las dos patas están dibujadas lisas, con las ranuras, la corredera y una escala a lo largo de una pata. Las líneas rojas y la apertura y el cierre se han añadido para mostrar la proporción. Los tamaños y las marcas de la escala son inventados.",
  text: "Compás de proporción usado para copiar dibujos a una escala mayor o menor dada. El pivote del compás está sujeto en una corredera ajustable en las ranuras longitudinales de las patas, y puede fijarse con un tornillo de presión; las dimensiones se toman entre una pareja de puntas y se trasladan con la otra, de modo que se amplían o se reducen en proporción a las distancias relativas de las puntas al pivote. En una o en ambas patas hay una escala que indica la proporción."
});
