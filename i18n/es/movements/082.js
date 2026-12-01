M507.tr(82, {
  title: "Pedales y trinquete",
  lede: "Dos tablas para el pie, llamadas pedales, se pisan una después de la otra. Cada una tira de un brazo que arrastra una rueda dentada. Un pedal trabaja mientras el otro sube, así que la rueda sigue girando en un sentido casi sin parar.",
  alt: "Una rueda grande con dientes inclinados está a la izquierda. Dos brazos oscilan sobre su eje y se extienden a la derecha, cada uno con un dedo en gancho apoyado en los dientes. De cada brazo cuelga una varilla hasta uno de dos pedales largos articulados a la izquierda. Una correa une los pedales por encima de una polea pequeña en un soporte a la derecha.",
  parts: {
    treadles: { name: "Pedales", note: "Dos tablas largas articuladas por el extremo izquierdo, una detrás de la otra. Un pie pisa cada una por turno." },
    wheel: { name: "Rueda de trinquete", note: "Una rueda con dientes inclinados, llamada trinquete. Fíjate en el radio rojo: solo gira en un sentido." },
    arms: { name: "Brazos oscilantes", note: "Dos brazos que oscilan sueltos sobre el eje de la rueda, uno delante de la rueda y otro detrás. Cada uno lleva una uña." },
    pawls: { name: "Uñas", note: "Una uña es un dedo en gancho que engancha un diente. Arrastra la rueda cuando su brazo baja y resbala hacia atrás sobre los dientes cuando sube. Se pone roja mientras tira." },
    rods: { name: "Bielas", note: "Cada una une un pedal con el extremo de un brazo. Al pisar el pedal, el brazo baja." },
    strap: { name: "Correa y polea", note: "Una correa va desde un pedal, sube por encima de la polea y baja hasta el otro. Cuando un pedal baja, la correa levanta el otro. Fíjate en cómo la marca roja de la polea se mece de un lado a otro." }
  },
  controls: { tread: { label: "Recorrido de los pedales", presets: { "2": "Mínimo", "5": "Corto", "8.5": "Largo" } } },
  speed: { label: "Velocidad al pisar", unit: " por min" },
  readouts: { in: "Inclinación del pedal", out: "Rueda" },
  how: [
    "Pisa el pedal de delante. Su biela tira hacia abajo del brazo de delante, y la uña del brazo arrastra un diente, así que la rueda gira. Al mismo tiempo, la correa que pasa por la polea levanta el pedal de atrás. Eso empuja hacia arriba el brazo de atrás, y su uña resbala hacia atrás sobre los dientes inclinados.",
    "Ahora pisa el pedal de atrás. Los dos cambian de trabajo. La uña de atrás arrastra la rueda y la de delante resbala hacia atrás para agarrarse de nuevo. Los dos recorridos hacen girar la rueda en el mismo sentido, con solo una pausa corta cuando los pedales se cambian.",
    "Fíjate en qué uña se pone roja. Prueba Mínimo. Los brazos oscilan menos que un diente, así que las uñas nunca llegan a un hueco nuevo y la rueda pronto se detiene. Luego prueba Corto y Largo, y cuenta los dientes que pasan en cada recorrido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa detrás de la rueda, el bloque de la articulación, el soporte alrededor de la polea, la forma de las uñas, el número de dientes y todos los tamaños son inventados. Una rueda de verdad seguiría girando un poco entre tirones. Aquí se detiene de golpe.",
  values: { " turns": " vueltas" },
  text: "Al dar movimiento a los dos pedales, D, se transmite un movimiento casi continuo, a través de los brazos vibrantes, B, y de sus uñas unidas, a la rueda de trinquete, A. Una cadena o correa unida a cada pedal pasa por la polea, C, y a medida que un pedal se baja, el otro se levanta."
});
