M507.tr(284, {
  title: "Avance de la mesa de una sierra",
  lede: "Esto mueve la mesa de una máquina de aserrar hacia delante poco a poco, de modo que el tronco que hay sobre ella avanza hacia la sierra. Una manivela que gira balancea una palanca. Una uña de la palanca arrastra una rueda dentada uno o dos dientes en cada balanceo.",
  alt: "Una mesa larga con una barra dentada bajo su borde delantero descansa sobre un armazón. Delante gira una rueda grande con dientes de sierra y cuatro radios, con un pequeño engranaje detrás que engrana con la barra dentada. Una manivela abajo a la derecha mueve una biela larga hasta una palanca en L articulada arriba a la izquierda. Una uña curva cuelga del brazo vertical de la palanca y se engancha en el lado derecho de la rueda. Una uña de sujeción corta, a la izquierda, descansa sobre los dientes.",
  parts: {
    crank: { name: "Manivela y biela", note: "La manivela gira de forma constante. Su biela tira hacia abajo del brazo horizontal de la palanca y lo empuja otra vez hacia arriba." },
    lever: { name: "Palanca acodada", note: "Una palanca en L articulada en su esquina, llamada palanca acodada. Su brazo horizontal sube y baja, así que su brazo vertical oscila a izquierda y derecha. Un tornillo dentro del brazo vertical fija dónde cuelga la uña." },
    catch: { name: "Uña", note: "Un gancho curvo, llamado uña, que cuelga de la palanca acodada. Su punta cae entre los dientes y arrastra la rueda, y luego se desliza hacia atrás sobre ellos. Fíjate en cómo trabaja." },
    wheel: { name: "Rueda de trinquete y engranaje", note: "Una rueda con dientes de sierra, llamada trinquete. Un pequeño engranaje en el mismo eje, detrás, gira con ella." },
    click: { name: "Uña de sujeción", note: "Un tope corto, llamado uña de sujeción, que descansa sobre los dientes. Deja que la rueda avance y le impide resbalar hacia atrás mientras la uña vuelve." },
    bed: { name: "Mesa y cremallera", note: "La mesa se desliza por el armazón. La barra dentada bajo su borde, llamada cremallera, es movida por el pequeño engranaje, así que la mesa avanza poco a poco hacia la izquierda." }
  },
  controls: { h: { label: "Pasador de la uña bajo la articulación", presets: { "52": "Corto", "75": "Como en el dibujo", "103": "Largo" } } },
  speed: { label: "Velocidad de la manivela", unit: " rpm" },
  readouts: { feed: "Último tirón", bed: "Mesa avanzada" },
  how: [
    "La manivela da vueltas y su biela tira hacia abajo del brazo horizontal de la palanca acodada, y luego lo empuja hacia arriba. Así el brazo vertical oscila a izquierda y derecha. La uña cuelga de ese brazo. Cuando el brazo oscila hacia la izquierda, la uña sube y su punta arrastra con ella un diente de la rueda.",
    "Cuando el brazo vuelve, la punta se desliza hacia abajo por los lomos inclinados de los dientes y cae detrás de uno nuevo. La uña de sujeción de la izquierda impide que la rueda retroceda con ella. El pequeño engranaje del eje de la rueda hace rodar la cremallera, así que la mesa avanza un poco después de cada vuelta de la manivela.",
    "El tornillo fija a qué distancia bajo la articulación cuelga la uña. Más abajo, el brazo oscila más, así que la uña arrastra más dientes cada vez. Prueba el ajuste corto y mira cómo la uña va y viene sin mover la rueda. Luego prueba el largo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El armazón, las guías por las que se desliza la mesa, los pernos y el número de dientes son inventados. El tornillo de Brown se interpreta como uno que sube y baja el pasador de la uña en una ranura del brazo vertical. Lo que hace girar la manivela se ha dejado fuera. Cuando la mesa llega al final de su recorrido, el modelo la devuelve al principio.",
  values: { " tooth": " diente", " teeth": " dientes" },
  text: "Representa un aparato de avance para la mesa de una máquina de aserrar. Con la revolución de la manivela de la parte baja de la figura, se comunica un movimiento alternativo al brazo horizontal de la palanca acodada cuyo punto de apoyo está en a, cerca de la esquina superior izquierda de la figura. De este modo se comunica movimiento al gancho unido al brazo vertical de la palanca, y dicho gancho comunica movimiento a la rueda de trinquete, en cuyo eje hay un piñón dentado que trabaja en la cremallera unida al lado del carro. El avance se varía con un tornillo en la palanca acodada."
});
