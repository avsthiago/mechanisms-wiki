M507.tr(413, {
  title: "Engranaje de fricción ajustable",
  lede: "Dos ruedas sin dientes se mueven una a otra por rozamiento. La rueda de arriba tiene un borde de goma apretado entre dos placas de metal. Aprieta la tuerca y la goma se hincha dentro de la ranura de abajo, así que agarra con más fuerza.",
  alt: "Vista de canto: una rueda grande con una ranura profunda en forma de V y una manivela, y encima una rueda más pequeña cuyo borde de goma en V entra en esa ranura. La goma está sujeta entre dos placas de metal por una tuerca en el extremo del eje de arriba. Los dos ejes van a un soporte vertical a la derecha.",
  parts: {
    low: { name: "Rueda ranurada", note: "La hace girar la manivela. Su borde tiene una ranura profunda en forma de V. Fíjate en su franja roja." },
    plates: { name: "Placas y eje superior", note: "Dos placas de metal sujetan el disco de goma. La de la derecha está fija al eje; la de la izquierda se desliza. Fíjate en la franja roja de la placa izquierda." },
    rubber: { name: "Disco de goma", note: "Un disco de goma con el borde en V. Al apretarlo por los lados, se hace más delgado y más ancho, así que el borde se hunde más en la ranura." },
    nut: { name: "Tuerca", note: "Enroscada en el extremo del eje de arriba. Al girarla empuja la placa izquierda hacia dentro y aprieta la goma." }
  },
  controls: { nut: { label: "Tuerca apretada", presets: { "0": "Floja", "1": "A medias", "2": "Apretada" }, unit: " vueltas" } },
  readouts: { a: "Rueda ranurada", b: "Rueda de goma", s: "Deslizamiento" },
  how: [
    "Gira la manivela y la rueda ranurada gira. El borde de goma de la rueda de arriba está en su ranura. El rozamiento entre las dos pasa el giro hacia arriba, y la rueda de arriba gira en sentido contrario.",
    "La rueda de arriba mueve alguna máquina, y esa máquina empuja hacia atrás. Si la goma solo presiona ligeramente los lados de la ranura, no puede con esa carga. Se desliza y la rueda de arriba gira más despacio de lo que debería. Al enroscar la tuerca, la goma se aprieta entre las placas. Se hace más ancha, se encaja con más fuerza en la V y agarra.",
    "Prueba Floja, luego A medias, luego Apretada, y mira el valor del deslizamiento. Después sube la velocidad: A medias el agarre aguanta cuando va despacio y se desliza cuando va rápido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra la rueda de arriba cortada por la mitad; aquí se muestra entera para que la veas girar. El soporte vertical, la base, los tamaños y el ángulo de la V son inventados. También son inventados lo fuerte que agarra la goma y lo fuerte que empuja la máquina hacia atrás, elegidos para que el deslizamiento se vea con facilidad. La goma está dibujada redonda por completo; en realidad se aplanaría un poco donde se presiona dentro de la ranura.",
  text: "Engranaje de fricción ajustable patentado por J. W. Howlett. Es una mejora del que se muestra en el N.º 45 de esta tabla. La rueda de arriba, A, mostrada en sección, se compone de un disco de goma con borde en V, sujeto entre dos placas de metal. Al enroscar la tuerca, B, que mantiene unidas las piezas, el disco de goma se expande radialmente, y puede producirse mayor fuerza de tracción entre las dos ruedas."
});
