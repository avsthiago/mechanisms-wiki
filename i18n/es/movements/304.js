M507.tr(304, {
  title: "Escape de clavijas",
  lede: "Esta rueda de escape tiene un anillo de clavijas pequeñas en su cara, en lugar de dientes. Dos paletas en un par de brazos que se mecen dejan pasar las clavijas una a una. Si una clavija se estropea, se puede poner otra nueva. Un diente roto estropearía una rueda dentada entera.",
  alt: "Una rueda grande con cinco radios y un anillo de clavijas pequeñas que sobresalen del borde. Las clavijas de la izquierda son medio redondas y las de la derecha son rodajas finas. Encima del borde derecho de la rueda hay un buje redondo en un pasador. Dos brazos planos cuelgan del buje, uno junto al otro, hasta el borde de la rueda. Cada brazo tiene un bloque pequeño detrás de su extremo de abajo, y las clavijas de la rueda pasan hacia abajo entre los dos brazos. Un péndulo cuelga del buje.",
  parts: {
    wheel: { name: "Rueda de clavijas", note: "Un peso, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Sus clavijas tienen dos formas. La mitad son medio redondas y la otra mitad son rodajas finas. Fíjate en la clavija roja bajando entre los brazos." },
    arms: { name: "Brazos de las paletas", note: "Dos brazos fijos a un mismo buje que se mece en el pasador de arriba. Un bloque pequeño detrás del extremo de cada brazo es una paleta. El brazo derecho lleva la paleta de arriba y el izquierdo la de abajo." },
    pend: { name: "Péndulo", note: "Está fijo a los brazos de las paletas y oscila con ellos. Su largo decide con qué rapidez se mecen." }
  },
  controls: { len: { label: "Largo del péndulo", presets: { "220": "Corto", "280": "Medio", "340": "Largo" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "La rueda siempre intenta girar, así que las clavijas de la derecha bajan. Una clavija baja sobre la cara de arriba de la paleta de arriba y se queda ahí. La rueda no puede avanzar.",
    "Las paletas se mecen con el péndulo. La cara de arriba de cada una es parte de un círculo dibujado alrededor del pasador de arriba. Así la paleta puede deslizarse bajo una clavija parada sin empujar la rueda hacia atrás ni dejarla avanzar. Cuando el extremo de la cara sale de debajo de la clavija, esta baja por el extremo inclinado y empuja la paleta a un lado. Ese empujón mantiene el péndulo oscilando. La rueda avanza un poco, hasta que otra clavija cae sobre la paleta de abajo. En la oscilación de vuelta pasa lo mismo allí.",
    "El péndulo marca el ritmo. Un péndulo largo oscila más despacio, así que los pulsos quedan más separados y la rueda gira más despacio. Prueba Corto, luego Largo, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y de la descripción de Brown. Brown dice solo que las clavijas tienen dos formas y que la forma de la derecha es la mejor. Aquí el lado redondo de cada clavija va por delante. Las clavijas de la izquierda de su dibujo son medio redondas, y las de la derecha son rodajas finas, que dejan más espacio a las paletas. La forma exacta de las paletas, el péndulo, la placa de atrás y las medidas son inventados. Las paletas son bloques pequeños detrás de los brazos, así que los propios brazos pasan por delante de las clavijas. El péndulo está por delante para poder verse. El peso que hace girar la rueda no está y su fuerza se toma como constante. Las clavijas se deslizan sobre las paletas sin roce, y solo el péndulo y la rueda se frenan un poco.",
  values: { " a min": " por min" },
  text: "Escape de rueda de clavijas, que se parece un poco al escape de pernos mostrado en el 292. Las clavijas, A y B, de la rueda de escape tienen dos formas diferentes, pero la forma de las del lado derecho es la mejor. Una ventaja de este tipo de escape es que, si una de las clavijas se estropea, se puede reemplazar fácilmente, mientras que, si se estropea un diente, se arruina toda la rueda."
});
