M507.tr(170, {
  title: "Regulador de brazos cruzados",
  lede: "Dos bolas pesadas se abren al girar más rápido el eje. Sus brazos se cruzan arriba y tiran de una varilla hacia abajo. La varilla cierra la válvula de vapor, así que la máquina no se desboca.",
  alt: "Un eje vertical con dos bolas redondas en brazos que se cruzan en un pivote del eje. Los brazos llegan más arriba del pivote. Dos eslabones cortos unen sus extremos superiores con una varilla de arriba. Abajo, un par de engranajes cónicos hace girar el eje desde un eje lateral.",
  parts: {
    drive: { name: "Eje y engranajes", note: "La máquina hace girar el eje lateral. Un par de engranajes cónicos hace girar el eje vertical. Los brazos están articulados a él." },
    arms: { name: "Brazos cruzados", note: "Cada brazo tiene una bola en un extremo. Los brazos se cruzan en la articulación. El extremo largo de cada brazo llega por encima de ella." },
    balls: { name: "Bolas", note: "Bolas pesadas. Salen hacia fuera al subir la velocidad. Fíjate en cuánto se abren." },
    links: { name: "Eslabones", note: "Dos barras cortas. Unen los extremos superiores de los brazos con la varilla." },
    rod: { name: "Varilla de la válvula", note: "No gira. Se desliza arriba y abajo. La banda roja muestra cuánto se ha movido. Va hasta la válvula de vapor." }
  },
  controls: { spring: { label: "Resorte en la varilla de la válvula", options: { none: "Ninguno", light: "Suave", strong: "Fuerte" } } },
  speed: { label: "Velocidad de la máquina", unit: " rpm" },
  readouts: { ang: "Bolas abiertas", rod: "Varilla abajo" },
  how: [
    "La máquina hace girar el eje con dos engranajes cónicos. Las dos bolas giran con él. Las bolas que giran quieren salir hacia fuera, y se alejan del eje.",
    "Los brazos se cruzan en la articulación. Así que cuando las bolas se abren, los otros extremos de los brazos se cierran. Dos eslabones cortos unen esos extremos con la varilla. La varilla es arrastrada hacia abajo, y la válvula de vapor se cierra un poco. Cuando la máquina se frena, las bolas bajan, la varilla sube y la válvula se abre.",
    "Sube el control de velocidad y mira las bolas y la varilla. Por debajo de cierta velocidad las bolas solo cuelgan. Después prueba un resorte más fuerte en la varilla. Las bolas necesitan más velocidad para moverla."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El armazón, los cojinetes, el tamaño de los engranajes, el peso de las bolas, el resorte de la varilla y el extremo superior de la varilla son inventados. Unos topes impiden que las bolas se toquen y que suban demasiado. La barra curva del dibujo se hace en dos mitades que se deslizan una junto a otra. La válvula no se muestra. El giro se dibuja cuatro veces más lento que la velocidad indicada, para que el ojo pueda seguirlo. Las bolas se abren como lo harían a la velocidad real.",
  values: {},
  text: "Otra forma de regulador de máquina de vapor. En vez de estar los brazos conectados con una corredera que trabaja en un eje, se cruzan entre sí y se prolongan hacia arriba más allá de su parte superior y se conectan con la varilla de la válvula mediante dos eslabones cortos."
});
