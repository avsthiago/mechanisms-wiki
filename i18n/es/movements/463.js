M507.tr(463, {
  title: "Vertedero automático",
  lede: "Una presa a través de un arroyo, hecha de dos tablas articuladas que se abren solas en una crecida. Cuando el agua sube demasiado, se vuelcan y la dejan salir con fuerza por el fondo, arrastrando el barro. Cuando vuelve a bajar, se cierran.",
  alt: "Vista lateral en corte de un arroyo que corre de izquierda a derecha. Una tabla alta está de pie a lo ancho sobre un pasador, con una pequeña muesca arriba, y una tabla más corta, debajo y aguas arriba de ella, sobre su propio pasador, con los bordes superpuestos. El agua profunda está a la izquierda y la poco profunda a la derecha.",
  parts: {
    upper: { name: "Tabla de arriba", note: "La tabla grande. Su pasador está bajo su mitad, así que el agua alta la hace girar con su parte de arriba hacia aguas abajo. Fíjate en el pasador rojo." },
    lower: { name: "Tabla de abajo", note: "La tabla corta del fondo. Su borde superior presiona sobre la tabla de arriba y ayuda a mantenerla cerrada. Cuando la tabla de arriba se vuelca, empuja a esta hacia el otro lado." },
    mud: { name: "Barro", note: "Barro que el arroyo deja en el fondo mientras el vertedero está cerrado. La corriente que pasa por el fondo se lo lleva." }
  },
  controls: { q: { label: "Agua en el río", presets: { "100": "Normal", "450": "Crecida" } } },
  speed: { label: "Velocidad del tiempo" },
  readouts: { h: "Agua", g: "Inclinación", m: "Barro" },
  how: [
    "En un arroyo normal las dos tablas están de pie y retienen el agua. El agua se derrama por la muesca en lo alto de la tabla de arriba. El barro se va asentando poco a poco en el fondo, delante del vertedero.",
    "Cada tabla gira sobre un pasador algo por debajo de su mitad. El agua presiona más cuanto más honda es, así que casi todo el empuje está abajo, y la tabla de arriba sigue cerrada. Cuando el agua sube por encima de su borde, hay más empuje sobre el pasador que bajo él. La tabla de arriba se vuelca y empuja a la de abajo hacia el otro lado. Se abre un hueco por el fondo, y el agua sale con fuerza y arrastra el barro. Cuando el agua baja, gana el empuje de abajo y ambas se cierran.",
    "Pasa el agua a Crecida y mira cómo sube el nivel hasta que las tablas se vuelcan. Luego vuelve a Normal y mira cómo se cierran."
  ],
  note: "Este modelo está reconstruido a partir de la descripción de Brown y de sus dos dibujos, que muestran el vertedero cerrado y abierto. Los pasadores, el muro que los sostiene, los pasadores de tope, la profundidad del agua bajo el vertedero y el barro son inventados. Se supone que las tablas flotan justo lo bastante para que su propio peso no cuente. Cada giro se calcula a partir de la presión del agua sobre las dos caras de las dos tablas. La rapidez con que se llena el estanque se ha elegido para poder ver el cambio.",
  values: { " m": " m", " cm": " cm" },
  text: "Vertedero automático y compuerta de limpieza. Dos hojas giran sobre pivotes bajo los centros ; la hoja superior es mucho mayor que la inferior, y gira en la dirección de la corriente, mientras que la inferior gira en contra. El borde superior de la hoja inferior se superpone al borde inferior de la superior y es forzado contra él por la presión del agua. En los estados ordinarios de la corriente, las presiones contrarias mantienen el vertedero vertical y cerrado, como en la figura de la izquierda, y el agua fluye por la muesca de la hoja superior ; pero cuando el agua sube por encima del nivel ordinario, la presión de arriba, por su mayor superficie y brazo de palanca, vence la resistencia de abajo, la hoja superior se vuelca, empujando hacia atrás la inferior, reduciendo los obstáculos y abriendo en el lecho un paso para el depósito."
});
