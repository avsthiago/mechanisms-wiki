M507.tr(305, {
  title: "Escape de una clavija",
  lede: "La mayoría de las ruedas de escape tienen muchos dientes. Esta es un disco diminuto con una sola clavija fuera del centro. El disco da media vuelta en cada oscilación del péndulo, y la clavija da un empujón al péndulo por el camino.",
  alt: "Un péndulo plano con forma de pera, estrecho arriba, donde cuelga de un pasador, y ancho más abajo. En la parte ancha hay una abertura. Dos bloques cuadrados están dentro de la abertura, uno en su esquina de arriba a la izquierda y otro en su esquina de abajo a la derecha. Detrás de la abertura hay un disco pequeño con una clavija cerca del borde, y la clavija queda entre los dos bloques. Dos pesos redondos están fijos cerca de la parte de abajo de la placa, y una varilla con una lenteja cuelga debajo.",
  parts: {
    wheel: { name: "Disco y clavija", note: "Un peso, que no se ve, intenta hacer girar el disco pequeño en sentido contrario a las agujas del reloj. La clavija roja sobresale de su cara, lejos del centro. Fíjate en la clavija dando media vuelta cada vez." },
    pallets: { name: "Paletas", note: "Dos bloques fijos en la abertura del péndulo. Cada uno tiene una cara horizontal, donde descansa la clavija, y una cara vertical, donde la clavija empuja." },
    pend: { name: "Péndulo", note: "Una placa plana que oscila en el pasador de arriba y lleva las dos paletas. Su largo decide con qué rapidez oscila." }
  },
  controls: { len: { label: "Largo del péndulo", presets: { "350": "Corto", "400": "Medio", "450": "Largo" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "El disco siempre intenta girar en sentido contrario a las agujas del reloj. La clavija está a la derecha del disco y quiere subir, pero se detiene bajo la cara horizontal de la paleta de arriba. El péndulo sigue oscilando, y la cara horizontal solo se desliza sobre la clavija. El disco queda completamente quieto.",
    "Cuando el péndulo oscila hacia la izquierda, la esquina de la paleta de arriba se desliza fuera de la clavija. La clavija queda libre para pasar por lo alto de su círculo. En el camino presiona la cara vertical de la paleta y empuja el péndulo aún más a la izquierda. Media vuelta después, la clavija baja por la izquierda y cae sobre la cara horizontal de la paleta de abajo. En la oscilación de vuelta, esa paleta se aparta, y la clavija pasa por debajo y empuja el péndulo hacia la derecha.",
    "El péndulo marca el ritmo, y el disco da media vuelta en cada pulso. Un péndulo largo oscila más despacio, así que los pulsos quedan más separados. Prueba Corto, luego Largo, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y de la descripción de Brown. La forma de las dos paletas se dedujo de sus palabras, como bloques sencillos con una cara horizontal y otra vertical. Las caras horizontales están muy ligeramente curvadas, como partes de círculos alrededor del pasador de arriba, para que la clavija en reposo no se mueva. La varilla y la lenteja bajo la placa, la placa de atrás, la base y las medidas son inventadas. Las dos piezas redondas cerca de la parte de abajo de la placa se toman como pesos. El peso que hace girar el disco no está y su fuerza se toma como constante. La clavija se desliza sobre las paletas sin roce, y solo el péndulo y el disco se frenan un poco.",
  values: { " a min": " por min" },
  text: "Un escape de péndulo de una sola clavija. La rueda de escape es un disco muy pequeño con una sola clavija excéntrica; da media revolución por cada pulso del péndulo, dando el impulso en las caras verticales de las paletas, cuyas caras horizontales son de reposo. Esto también se puede adaptar a los relojes de bolsillo."
});
