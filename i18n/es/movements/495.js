M507.tr(495, {
  title: "Engranaje de Entwistle",
  lede: "Tres engranajes cónicos iguales hacen que un tambor gire el doble de rápido que el eje que lo mueve. Un engranaje es fijo y nunca gira. Un segundo engranaje es llevado alrededor de él por el eje y rueda sobre él mientras va.",
  alt: "Un eje horizontal en dos cojinetes sobre una base, con una rueda de mano en su extremo derecho. Un engranaje cónico a la derecha está fijado al soporte. Un segundo engranaje cónico está en un pasador sobre un bloque en el medio del eje. Un tercer engranaje cónico a la izquierda, con un tambor detrás, gira suelto en el eje.",
  parts: {
    shaft: { name: "Eje", note: "Lo gira la rueda de mano. Un bloque en su medio sujeta un pasador, y el pasador lleva un engranaje alrededor junto con el eje." },
    fixed: { name: "Engranaje fijo", note: "Atornillado al soporte. Nunca gira. El eje pasa libre por él." },
    carried: { name: "Engranaje llevado", note: "Gira en el pasador. El eje lo lleva alrededor, y el engranaje fijo lo hace girar en su pasador al mismo tiempo." },
    drum: { name: "Engranaje del tambor", note: "Gira suelto en el eje, con un tambor detrás. Fíjate en la franja roja del tambor para contar sus vueltas." }
  },
  controls: { drive: { label: "Girar con la mano", options: { shaft: "El eje", drum: "El tambor" } } },
  readouts: { s: "Eje", d: "Tambor" },
  how: [
    "Gira la rueda de mano. El eje lleva el engranaje del medio en círculo. Ese engranaje toca el engranaje fijo, que no puede girar, así que el engranaje del medio tiene que rodar sobre él y girar en su propio pasador.",
    "El engranaje del tambor toca el otro lado del engranaje del medio. Gana una vuelta por ser llevado alrededor con el eje. Gana una vuelta más por el giro del engranaje del medio. Las dos se suman, así que el tambor da dos vueltas por cada vuelta del eje.",
    "También funciona al revés. Gira el tambor y el eje gira a la mitad de la velocidad del tambor, pero con el doble de fuerza. Prueba El eje, luego El tambor, y compara los números en pantalla."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown lo muestra cortado por el medio; aquí los engranajes están enteros. La base, la forma de los dos cojinetes, la franja de la rueda de mano y el número de dientes son inventados.",
  values: {},
  text: "Engranaje patentado de Entwistle. El engranaje cónico, A, es fijo. B, que engrana con A, está ajustado para girar en el perno, E, sujeto al eje, D, y también engrana con el engranaje cónico, C, suelto en el eje, D. Al darse movimiento rotatorio al eje, D, el engranaje, E, gira alrededor de A y también gira sobre su propio eje, y así actúa sobre C de dos maneras, a saber, por su rotación sobre su propio eje y por su revolución alrededor de A. Con tres engranajes de igual tamaño, el engranaje, C, da dos revoluciones por cada una del eje, D. Esta velocidad de revolución puede, sin embargo, variarse cambiando los tamaños relativos de los engranajes. C se representa con un tambor unido, C'. Este engranaje puede usarse para aparatos de gobierno, para mover hélices, etc. Aplicando la fuerza a C, la acción puede invertirse y se obtiene un movimiento lento de D."
});
