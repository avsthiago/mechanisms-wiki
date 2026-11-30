M507.tr(292, {
  title: "Escape de pernos",
  lede: "Este escape se hizo para relojes grandes, como el reloj de una torre. Pequeños pernos sobresalen de las dos caras de una rueda. Dos paletas de un armazón oscilante, una delante de la rueda y otra detrás, dejan pasar los pernos de uno en uno.",
  alt: "Una rueda grande con un anillo de pequeños pernos en su borde, en las dos caras. Un pasador alto sobre la rueda lleva dos brazos largos que bajan hasta el borde derecho de la rueda. Cada brazo acaba en un bloque corto y curvo, uno delante del borde y otro detrás. Un péndulo cuelga del mismo pasador.",
  parts: {
    wheel: { name: "Rueda de pernos", note: "Un peso, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Tiene el mismo anillo de pernos delante y detrás. Fíjate en el perno rojo para ver cómo avanza." },
    arms: { name: "Brazos de paletas", note: "Dos brazos unidos que oscilan sobre el pasador de arriba. El bloque del extremo de cada brazo es una paleta. Una trabaja con los pernos de delante y la otra con los de detrás." },
    pend: { name: "Péndulo", note: "Fijado a los brazos de paletas, oscila con ellos. Su longitud decide lo deprisa que se balancean." }
  },
  controls: { len: { label: "Longitud del péndulo", presets: { "220": "Corto", "280": "Medio", "340": "Largo" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "La rueda siempre intenta girar. Un perno choca contra la cara curva de una paleta y se queda allí, así que la rueda no puede moverse.",
    "Las paletas oscilan con el péndulo. Cada cara curva es parte de un círculo trazado alrededor del pasador de arriba. Así la paleta puede deslizarse bajo un perno en reposo sin empujar la rueda hacia atrás ni dejar que avance. Cuando el extremo de la cara sale de debajo del perno, el perno baja por el extremo inclinado y aparta la paleta. Ese empujón mantiene el péndulo oscilando. La rueda avanza un poco, hasta que un perno de su otra cara cae sobre la otra paleta.",
    "El péndulo marca el ritmo. Un péndulo largo oscila más despacio, así que los pulsos están más separados y la rueda gira más despacio. Prueba Corto y luego Largo, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que muestra parte de la rueda y las dos paletas. El resto de la rueda, el péndulo, la placa trasera y los tamaños son inventados. Aquí los pernos son semirredondos. El péndulo cuelga delante para que se vea. El peso que hace girar la rueda se ha dejado fuera y se supone que su tirón es constante. Los pernos se deslizan por las paletas sin rozar, y solo el péndulo y la rueda se frenan un poco.",
  values: { " a min": " por min" },
  text: "Escape de pernos, usado en relojes grandes. Una paleta, B, trabaja delante de la rueda y la otra detrás. Los pernos están dispuestos del mismo modo, y descansan alternativamente sobre la paleta delantera o la trasera. Como la curva de las paletas es un arco descrito desde F, este es un escape de reposo o de muerte."
});
