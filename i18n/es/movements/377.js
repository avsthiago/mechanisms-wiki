M507.tr(377, {
  title: "Rueda de pisar para personas",
  lede: "Una persona sube escalones por fuera de un tambor grande. Su peso hace girar el tambor, como una persona en una escalera que nunca se acaba. Un engranaje del eje pasa el giro a una máquina, como una bomba o un molino.",
  alt: "Un tambor grande tumbado de lado, cubierto de tablas. Una persona se agarra a un pasamanos y sube por las tablas del frente del tambor. En el extremo izquierdo del tambor, un engranaje grande del eje hace girar uno pequeño.",
  parts: {
    person: { name: "Persona", note: "Sube por las tablas y se agarra al pasamanos. Su peso es lo que hace girar el tambor." },
    drum: { name: "Tambor con tablas", note: "Una rueda ancha con escalones de madera por todo su borde. La franja roja de una tabla muestra lo rápido que gira." },
    gears: { name: "Engranajes y eje", note: "El engranaje motriz grande gira con el tambor y mueve el engranaje movido pequeño, la salida. Fíjate en su franja roja." }
  },
  controls: { pos: { label: "Dónde pisa la persona", presets: { "30": "Cerca de arriba", "38": "A mitad de la bajada", "45": "Bien abajo, en el costado" } } },
  speed: { label: "Velocidad del tambor" },
  readouts: { d: "Tambor", g: "Engranaje pequeño", t: "Fuerza de giro" },
  how: [
    "La persona está de pie en una tabla y se agarra al pasamanos. Su peso empuja la tabla hacia abajo, así que el tambor gira y la siguiente tabla sube bajo su otro pie. Sube todo el tiempo, pero se queda en el mismo lugar.",
    "La fuerza de giro depende de dónde se pone. Justo arriba, su peso empuja recto hacia el eje y no hace girar nada. Cuanto más hacia el frente se pone, más tira su peso del tambor. El engranaje grande tiene el doble de dientes que el pequeño, así que el pequeño gira el doble de rápido.",
    "Prueba a ponerte cerca de arriba, luego bien abajo en el costado, y mira la fuerza de giro. Después cambia la velocidad del tambor y mira lo rápido que tienen que moverse los pies."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El eje, los dos cojinetes, la base y el engranaje de salida pequeño se inventaron. También los postes inclinados que sujetan el pasamanos, y los tamaños del tambor, las tablas y los engranajes. La persona es una figura simple hecha de bloques. Camina de forma constante, un paso por cada tabla, y se queda donde la pongas.",
  values: {},
  text: "La rueda de pisar empleada en las cárceles de algunos países para ejercitar a los criminales condenados a trabajos forzados, y empleada para moler grano, etc.; gira por el peso de personas que pisan las tablas de pisada de su periferia. Se supone que es un invento chino, y todavía se usa en China para elevar agua para el riego."
});
