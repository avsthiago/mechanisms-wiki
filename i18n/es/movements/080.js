M507.tr(80, {
  title: "Uñas con gancho que mueven una cremallera",
  lede: "Una palanca se mece de un lado a otro, y una barra dentada sube en pasitos. Dos ganchos cuelgan de la palanca y se turnan para levantar la barra. El balanceo se convierte en un empuje recto, en un solo sentido.",
  alt: "Una barra vertical con dientes de sierra en los dos bordes y una ranura larga por el medio. Detrás, una palanca horizontal con una bola en cada extremo se mece sobre un pasador que atraviesa la ranura. Dos barras con gancho cuelgan de la palanca y se cruzan delante de la barra, cada una enganchada en los dientes del borde más lejano.",
  parts: {
    lever: { name: "Palanca oscilante", note: "Se mece sobre un pasador fijo. Las bolas pesadas de sus extremos la mantienen oscilando con regularidad." },
    bar: { name: "Cremallera", note: "Una barra con dientes a lo largo, llamada cremallera. Tiene dientes en los dos bordes y una ranura en el medio. El pasador de la palanca atraviesa la ranura, así que la barra puede deslizarse hacia arriba pasando por él." },
    pawl: { name: "Uñas con gancho", note: "Cada gancho, llamado uña, cuelga de un extremo de la palanca y se extiende hasta los dientes del borde más lejano. Se pone rojo mientras levanta la barra." }
  },
  controls: { swing: { label: "Vaivén de la palanca", presets: { "4": "Mínimo", "9": "Pequeño", "16": "Amplio" } } },
  speed: { label: "Velocidad del balanceo", unit: " por min" },
  readouts: { in: "Palanca", out: "Cremallera" },
  how: [
    "Cada diente de la barra tiene la parte de abajo plana y la de arriba inclinada. De cada extremo de la palanca cuelga un gancho. Los dos ganchos se cruzan y agarran los dientes del borde más lejano de la barra.",
    "Cuando el extremo derecho de la palanca sube, su gancho levanta la barra por el diente que sujeta. Al mismo tiempo, el extremo izquierdo baja. Su gancho resbala por los dientes inclinados y cae bajo uno más bajo. Luego la palanca se mece hacia atrás y los ganchos cambian de trabajo. Así la barra sube en cada vaivén y nunca retrocede.",
    "Fíjate en qué gancho se pone rojo. Cuando se acaban los dientes, los ganchos se levantan y la barra cae de nuevo para empezar otra vez. Prueba Mínimo. Los ganchos no llegan al siguiente diente, así que la barra se detiene. Luego prueba Amplio y compara."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa, el soporte del pasador, las guías al pie de la barra, los tamaños y el número de dientes son inventados. Las guías sujetan la barra con suavidad, así que se queda quieta entre las subidas. Levantar los ganchos y dejar caer la barra al final se añadió para que el modelo pueda funcionar sin parar.",
  text: "Se imprime un movimiento rectilíneo a la barra ranurada, A, por la vibración de la palanca, C, por medio de las dos uñas con gancho, que caen alternativamente en los dientes de la barra cremallera ranurada, A."
});
