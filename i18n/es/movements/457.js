M507.tr(457, {
  title: "Pozo de cigoñal",
  lede: "Una pértiga larga se apoya en un poste, con un peso grande en su extremo corto. El cubo cuelga del extremo largo y se baja al pozo. El peso hace parte del esfuerzo, así que subir un cubo lleno es más fácil.",
  alt: "Una pértiga larga sube en pendiente desde un poste de árbol hacia la izquierda. De su punta cuelga una cuerda que lleva un cubo sobre un pozo redondo. Un bloque de peso cuelga del extremo corto de la pértiga, a la derecha.",
  parts: {
    pole: { name: "Pértiga", note: "Se apoya en el poste y se inclina como un balancín. La marca roja es el extremo de la cuerda. Mira cómo sube y baja." },
    weight: { name: "Contrapeso", note: "Cuelga del extremo corto. Tira de ese extremo hacia abajo, así que el extremo del cubo sube." },
    rope: { name: "Cuerda", note: "Cuelga del extremo largo de la pértiga y sostiene el cubo." },
    bucket: { name: "Cubo", note: "Baja al pozo, se llena de agua y vuelve a subir." }
  },
  controls: { cw: { label: "Contrapeso", options: { none: "Ninguno", half: "La mitad de la carga", full: "Carga completa" } } },
  readouts: { hand: "Mano", fill: "Cubo" },
  how: [
    "La pértiga se inclina sobre el poste como un balancín. El extremo largo lleva el cubo. El extremo corto lleva un peso grande. Cuando un extremo baja, el otro sube.",
    "Un cubo lleno pesa casi el doble que el contrapeso. Un cubo vacío pesa menos que el contrapeso. Así que tiras hacia abajo para hundir el cubo vacío. Después el contrapeso hace la mitad del trabajo de volver a subirlo.",
    "Prueba Ninguno, luego La mitad de la carga y luego Carga completa. Fíjate en la lectura de Mano cuando el cubo está lleno."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La pértiga, el poste, el pozo, la cuerda y los pesos del cubo y del contrapeso son inventados. El balanceo arriba y abajo lo mueve un ritmo constante en lugar de una persona. El agua se vuelca arriba en un pequeño canal.",
  values: { " kg down": " kg hacia abajo", " kg up": " kg hacia arriba" },
  text: "Modo común de sacar agua de pozos de poca profundidad. El contrapeso equivale a cerca de la mitad del peso que se ha de levantar, de modo que el cubo tiene que ser tirado hacia abajo cuando está vacío, y cuando está lleno el contrapeso ayuda a subirlo."
});
