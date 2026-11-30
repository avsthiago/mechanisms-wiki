M507.tr(289, {
  title: "Escape de reposo",
  lede: "Un peso intenta hacer girar la rueda dentada de un reloj. Un áncora oscilante deja pasar un diente por cada oscilación del péndulo. Entre paso y paso la rueda se queda perfectamente quieta y nunca es empujada hacia atrás, y por eso se llama escape de reposo. Mide mejor el tiempo que el tipo más antiguo.",
  alt: "Una rueda con muchos dientes puntiagudos e inclinados. Un brazo curvo pasa por encima de la rueda y baja por los dos lados, y cuelga por un tallo recto de un pasador alto. Cada extremo del brazo lleva un pequeño bloque curvo que se mete entre los dientes. Un péndulo cuelga del mismo pasador.",
  parts: {
    wheel: { name: "Rueda de escape", note: "Un peso, que no se ve, intenta hacerla girar en sentido contrario a las agujas del reloj. Fíjate en el diente rojo. Avanza y luego se queda totalmente quieto." },
    anchor: { name: "Áncora", note: "Cuelga del pasador de arriba y se balancea con el péndulo. El pequeño bloque de cada extremo es una paleta. Las dos paletas se turnan para atrapar un diente." },
    pend: { name: "Péndulo", note: "Fijado al áncora, oscila con ella. Su longitud decide lo deprisa que se balancea el áncora." }
  },
  controls: { len: { label: "Longitud del péndulo", presets: { "330": "Corto", "370": "Medio", "410": "Largo" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "El peso intenta hacer girar la rueda en sentido contrario a las agujas del reloj. La punta de un diente cae sobre la cara larga y curva de una paleta y se queda allí. La rueda no puede moverse.",
    "Esa cara curva es parte de un círculo trazado alrededor del pasador de arriba. Así que, cuando el áncora se balancea, la cara se desliza bajo el diente sin empujarlo hacia atrás ni dejar que avance. La rueda se queda totalmente quieta. Cuando el extremo de la cara sale de debajo del diente, el diente recorre el extremo corto e inclinado y aparta la paleta. Ese empujón mantiene el péndulo oscilando. Luego un diente del otro lado cae sobre la otra paleta.",
    "El péndulo marca el ritmo. Un péndulo largo oscila más despacio, así que los pulsos están más separados. Prueba Corto y luego Largo, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El péndulo, la placa trasera y los tamaños son inventados. Las paletas están un poco más altas en la rueda de lo que las dibujó Brown, para que los dientes las encuentren más de frente, y los dientes son más finos y se inclinan más hacia delante para que las paletas tengan espacio. El péndulo cuelga delante para que se vea. El peso que hace girar la rueda se ha dejado fuera y se supone que su tirón es constante. Los dientes se deslizan por las paletas sin rozar, y solo el péndulo y la rueda se frenan un poco.",
  values: { " a min": " por min" },
  text: "Aquel es lo que se llama escape de retroceso, y este un escape de reposo o de muerte para relojes. Las mismas letras de referencia indican partes iguales en ambos. El áncora, H, L, K, es hecha vibrar, por la oscilación del péndulo, sobre el eje, a. Entre los dos extremos, o paletas, H, K, está colocada la rueda de escape, A, cuyos dientes chocan alternativamente contra la superficie exterior de la paleta, K, y la superficie interior de la paleta, H. En 289 estas superficies están talladas según una curva concéntrica con el eje, a; por consiguiente, mientras uno de los dientes está contra la paleta, la rueda permanece perfectamente en reposo. De ahí el nombre de reposo o de muerte. En 288 las superficies tienen una forma distinta, que no hace falta explicar, pues se entiende que cualquier forma no concéntrica con el eje, a, debe producir un ligero retroceso de la rueda durante el escape del diente, y de ahí el término escape de retroceso. Al dejar los dientes las paletas, en cada oscilación del péndulo, los extremos de los dientes se deslizan por las superficies, c, e, y d, b, y dan impulso suficiente al péndulo."
});
