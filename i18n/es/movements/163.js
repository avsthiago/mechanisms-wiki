M507.tr(163, {
  title: "Regulador de una rueda hidráulica con correa",
  lede: "Dos bolas pesadas giran en un eje vertical. Cuando el eje acelera, las bolas se abren y deslizan una correa a una polea más baja. Cuando se frena, la correa pasa a una polea más alta. Un tambor del eje de la compuerta gira en un sentido, se queda quieto o gira en el otro, para cerrar o abrir la compuerta del agua.",
  alt: "Un eje vertical con dos bolas grandes y redondas en brazos articulados que forman un rombo. Un manguito se desliza por el eje debajo de ellas. Un collar bajo el manguito está unido a una palanca acodada. El brazo largo de la palanca llega a la derecha y sujeta una varilla que termina en una horquilla sobre una correa. Tres poleas están en el eje bajo una mesa. La correa va desde ellas hasta un tambor alto en un segundo eje vertical.",
  parts: {
    drive: { name: "Eje, brazos y poleas fijas", note: "La máquina hace girar el eje. Los brazos están articulados a él. Las poleas de arriba y de abajo están fijas a él, así que siempre giran con él." },
    balls: { name: "Bolas", note: "Salen hacia fuera al girar el eje. Fíjate en cuánto se abren al cambiar la velocidad." },
    lever: { name: "Manguito, collar y palanca acodada", note: "El manguito sube cuando las bolas se abren. El collar bajo él no gira. Levanta un extremo de la palanca acodada, y el otro extremo baja." },
    loose: { name: "Polea loca", note: "La polea del medio gira libre en el eje. Cuando la correa está sobre ella, gira sola y no mueve nada." },
    belt: { name: "Correa y horquilla", note: "La correa lleva el giro al eje de la compuerta. La horquilla, colgada de la palanca, desliza la correa hacia arriba o hacia abajo por las poleas." },
    out: { name: "Eje de la compuerta", note: "Un tambor alto en un eje vertical. Gira en un sentido, se detiene o gira en el otro. Movería la compuerta del agua." }
  },
  speed: { label: "Velocidad de la máquina", unit: " rpm" },
  readouts: { ang: "Bolas abiertas", g: "Eje de la compuerta" },
  how: [
    "Las bolas cuelgan de brazos en el eje. Al girar el eje, las bolas salen hacia fuera. Cuanto más rápido gira, más se abren y más sube el manguito por el eje.",
    "Un collar bajo el manguito levanta un extremo de una palanca acodada. El otro extremo baja y empuja la correa hasta la polea de abajo. La correa hace girar entonces el eje de la compuerta en un sentido. La polea del medio está suelta, así que la correa sobre ella no mueve nada. En la polea de arriba la correa está cruzada, así que el eje de la compuerta gira en el otro sentido.",
    "Basta un cambio pequeño de velocidad, así que deslízala despacio de baja a alta. Mira las bolas, luego la correa, luego el eje de la compuerta. Un signo menos significa que el eje de la compuerta gira en el otro sentido. Pausa para ver cómo bajan las bolas."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y la descripción de Brown. Las medidas, la mesa y el armazón, los cojinetes, los topes que limitan los brazos, los anchos de las poleas y todo el eje de la compuerta son inventados. Brown no dibuja el otro extremo de la correa, así que se añadió un tambor. La correa se dibuja cruzada cuando está en la polea de arriba, para que el eje de la compuerta invierta su giro. Los pesos de las bolas y del manguito se eligieron para que la correa quede en la polea loca a una velocidad media. La compuerta y sus engranajes se dejaron fuera.",
  values: {},
  text: "Otra disposición para un regulador de rueda hidráulica. En esta, el regulador controla la esclusa o compuerta por medio de la palanca acodada, que actúa sobre la correa o banda del modo siguiente: la correa corre sobre una de tres poleas, la del medio es suelta en el eje del regulador y las de arriba y de abajo son fijas. Cuando el regulador funciona a la velocidad adecuada, la correa está sobre la polea loca, como se muestra; pero cuando la velocidad aumenta, la correa es lanzada a la polea inferior, y hace así que actúe sobre engranajes adecuados que levantan la compuerta o esclusa y disminuyen el suministro de agua. Una reducción de la velocidad del regulador lleva la correa a la polea superior, que actúa sobre engranajes que producen un efecto contrario sobre la esclusa o compuerta."
});
