M507.tr(290, {
  title: "Escape de péndulo",
  lede: "Aquí la varilla del péndulo lleva un anillo que rodea por completo la rueda de escape. Dos pequeños resaltes del interior del anillo se turnan para atrapar un diente. Cada oscilación del péndulo deja que la rueda avance medio diente.",
  alt: "Una rueda pequeña con siete dientes en forma de gancho está dentro de un anillo redondo. El anillo es parte de una varilla de péndulo larga que cuelga de un pasador alto y sigue por debajo del anillo. Dos pequeños resaltes salen hacia dentro del anillo, uno a la izquierda y otro a la derecha, a la altura del centro de la rueda.",
  parts: {
    wheel: { name: "Rueda de escape", note: "Un peso, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Fíjate en el diente rojo, que da vueltas a saltos." },
    ring: { name: "Anillo y resaltes", note: "El anillo oscila de un lado a otro con el péndulo. El resalte de cada lado es una paleta. Cuando un resalte se desliza bajo un diente, el otro sale." },
    pend: { name: "Péndulo", note: "La varilla cuelga del pasador de arriba, con el anillo fijo en su parte media y un peso abajo. Su longitud decide el ritmo." }
  },
  controls: { len: { label: "Longitud del péndulo", presets: { "540": "Corto", "620": "Medio", "700": "Largo" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación", rec: "Empujado atrás" },
  how: [
    "El peso intenta hacer girar la rueda en el sentido de las agujas del reloj. A la derecha, la punta de un diente baja sobre la parte alta plana de un resalte y se detiene. La rueda no puede moverse.",
    "El péndulo lleva el anillo hacia la derecha y el resalte sale de debajo del diente. El diente baja por el extremo inclinado del resalte y lo empuja más en el mismo sentido. Ese empujón mantiene el péndulo oscilando. La rueda gira hasta que un diente de la izquierda sube bajo el otro resalte, que acaba de entrar. En la oscilación de vuelta ocurre lo mismo a la izquierda. Las caras planas también mueven un poco el diente en reposo en cada oscilación, así que la rueda es empujada ligeramente hacia atrás. El número de Empujado atrás muestra cuánto.",
    "El péndulo marca el ritmo. Un péndulo largo oscila más despacio, así que los pulsos están más separados. Prueba Corto y luego Largo, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no da más descripción que el nombre, así que el funcionamiento de los resaltes se deduce de la imagen. Los extremos inclinados de los resaltes, el peso de la parte baja de la varilla, el pasador de arriba, la placa trasera y los tamaños son inventados. El dorso de los dientes está más hueco de lo dibujado para que los resaltes tengan espacio. El peso que hace girar la rueda se ha dejado fuera y se supone que su tirón es constante. Los dientes se deslizan por los resaltes sin rozar, y solo el péndulo y la rueda se frenan un poco.",
  values: { " a min": " por min" },
  text: "Otro tipo de escape de péndulo."
});
