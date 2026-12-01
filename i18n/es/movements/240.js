M507.tr(240, {
  title: "Topes para una rueda de trinquete",
  lede: "Una rueda con dientes en forma de sierra, llamada trinquete, puede ser sujetada por topes de muchas formas. Aquí hay tres. Cada uno deja girar la rueda en un sentido y la atrapa de inmediato si intenta ir hacia atrás.",
  alt: "Una rueda de trinquete con muchos dientes de sierra gira en un eje en una placa vertical. Una barra recta articulada a la derecha descansa sobre los dientes de arriba. Un gancho curvo articulado abajo a la izquierda sube y pasa sobre los dientes del lado izquierdo. Bajo la rueda, un tope corto articulado en el medio es empujado hacia los dientes por una tira doblada de acero elástico. Una manivela en la parte delantera hace girar la rueda.",
  parts: {
    wheel: { name: "Rueda de trinquete", note: "Cada diente tiene una pendiente suave por un lado y una cara empinada por el otro. La manivela oscura de delante hace el papel de una mano." },
    bar: { name: "Barra recta", note: "Descansa sobre lo alto de la rueda y cae en cada hueco por su propio peso. Se pone roja mientras sujeta." },
    hook: { name: "Gancho curvo", note: "Está de pie junto a la rueda y se inclina sobre los dientes. Su garra atrapa una cara empinada. Se pone rojo mientras sujeta." },
    sprung: { name: "Tope con resorte", note: "Está debajo de la rueda, donde su peso lo alejaría. Un resorte lo empuja hacia los dientes. Se pone rojo mientras sujeta." },
    spring: { name: "Resorte", note: "Una tira doblada de acero elástico, sujeta por un extremo. Su otro extremo presiona hacia arriba la cola del tope con resorte." }
  },
  controls: { use: { label: "Topes apoyados en la rueda", options: { all: "Los tres", bar: "Barra", hook: "Gancho", sprung: "Con resorte" } } },
  readouts: { hand: "La mano intenta", gear: "La rueda gira" },
  how: [
    "La manivela hace girar la rueda en sentido contrario a las agujas del reloj. Las pendientes suaves se deslizan bajo cada tope y lo levantan, y este cae en el siguiente hueco con un clic. Después la mano intenta girar la rueda hacia atrás, en el sentido de las agujas del reloj. Una cara empinada choca con un tope y la rueda se detiene. Las lecturas muestran un signo menos para ese sentido.",
    "Los tres topes se mantienen contra los dientes de formas distintas. La barra de arriba cae por su propio peso. El gancho está de pie junto a la rueda y se inclina sobre ella. El tope de abajo se caería, así que un resorte lo empuja hacia arriba. La barra es empujada hacia su articulación cuando sujeta. El gancho, en cambio, es tirado lejos de su articulación.",
    "Cada uno necesita su articulación en el lugar correcto. La fuerza de la cara empinada debe apuntar a la articulación o hundir más el tope, nunca sacarlo. Prueba cada tope solo y mira cómo se pone rojo al atrapar la rueda."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa vertical, los pasadores de las articulaciones, la sujeción del resorte, la manivela y el número de dientes están inventados. Un tope que se desactiva simplemente se retira. En el dibujo, la sujeción del resorte parece una segunda palanca; aquí está fija.",
  values: {},
  text: "Representa variedades de topes para una rueda de trinquete."
});
