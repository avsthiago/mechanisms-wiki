M507.tr(372, {
  title: "Dinamómetro de White",
  lede: "Un dinamómetro mide cuánta potencia necesita una máquina para girar. Aquí la potencia pasa por cuatro engranajes cónicos sujetos en un aro. El tirón sobre el aro muestra lo difícil que es mover la máquina, y un peso colgado lo mide.",
  alt: "Un eje horizontal entre dos postes verticales. En el medio, cuatro engranajes cónicos iguales forman un cuadrado: dos en el eje y dos encima y debajo de él. Un aro ancho a su alrededor lleva los engranajes de arriba y de abajo. Una correa del aro cuelga una pila de pesos. A la derecha, un tambor fuera del poste tiene encima una correa de freno con un peso en un extremo.",
  parts: {
    shaft: { name: "Eje motor", note: "Lo gira la manivela. El engranaje cónico izquierdo está fijo a él." },
    output: { name: "Engranaje movido y tambor", note: "El engranaje cónico derecho gira suelto en el eje, con un tambor en su manguito. Gira en sentido contrario al eje. Fíjate en la marca roja del tambor." },
    hoop: { name: "Aro", note: "Un armazón que podría girar libremente en el medio del eje. Lleva los engranajes de arriba y de abajo en clavijas. El peso lo mantiene quieto." },
    planets: { name: "Engranajes del aro", note: "Los engranajes cónicos de arriba y de abajo. Giran en sus clavijas y pasan el giro del engranaje izquierdo al derecho." },
    weight: { name: "Correa y pesos", note: "Una correa enrollada en el aro. Los pesos que lleva mantienen el aro quieto. Cuanto más peso necesita, más potencia está pasando." },
    brake: { name: "Freno", note: "Una correa que roza el tambor, apretada por su peso. Representa la máquina que se está moviendo." }
  },
  controls: { load: { label: "Peso del freno", options: { low: "Ligero", mid: "Medio", high: "Pesado" } } },
  readouts: { rpm: "Eje", w: "Peso en el aro", p: "Potencia" },
  how: [
    "Gira la manivela y el eje hace girar el engranaje cónico izquierdo. Ese engranaje hace girar los de arriba y de abajo, y estos hacen girar el engranaje derecho en sentido contrario. El engranaje derecho mueve el tambor, y el freno del tambor representa la máquina que se está probando.",
    "Los engranajes de arriba y de abajo van en el aro. Cuanto más difícil es girar la máquina, más fuerte empujan el aro para llevarlo con el eje. La correa y los pesos lo sujetan. Cuando el aro se queda quieto, el peso que lleva mide el empujón. Con engranajes iguales, el empujón sobre el aro es el doble de la fuerza de giro que pasa.",
    "Prueba un freno ligero y luego uno pesado, y mira cómo cambian los pesos del aro. Luego cambia la velocidad. El peso se queda igual, pero la potencia sube, porque la potencia es el empujón por la velocidad."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La manivela, el tambor y el freno, la correa y los pesos, las clavijas y el cubo dentro del aro, la base, los tamaños y el número de dientes se inventaron. El aro de Brown encaja más ajustado alrededor de los engranajes; aquí es algo mayor para que los engranajes de arriba y de abajo lo esquiven al girar. La lectura de potencia toma un tamaño inventado para el aro y deja fuera el roce en los engranajes.",
  values: {},
  text: "Dinamómetro de White, para determinar la cantidad de potencia necesaria para dar movimiento giratorio a cualquier pieza de mecanismo. Los dos engranajes cónicos horizontales están dispuestos en un armazón en forma de aro, que gira libremente en el medio del eje horizontal, en el cual hay dos engranajes cónicos verticales que engranan con los horizontales, uno fijo y el otro suelto en el eje. Supongamos que el aro se mantiene quieto; el movimiento dado a cualquiera de los engranajes cónicos verticales se transmitirá, a través de los engranajes horizontales, al otro vertical; pero si se permite que el aro gire, lo hará con el engranaje vertical puesto en movimiento, y la cantidad de potencia necesaria para mantenerlo quieto corresponderá a la transmitida desde el primer engranaje, y una banda sujeta a su periferia indicará esa potencia por el peso necesario para mantenerlo quieto."
});
