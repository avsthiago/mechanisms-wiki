M507.tr(179, {
  title: "Inversión de marcha de una máquina simple",
  lede: "El eje de una máquina empuja su válvula de ida y vuelta mediante una varilla con el extremo con muesca. Levanta la varilla, desliza la válvula con una palanca de mano y vuelve a bajar la varilla. Ahora la máquina gira al revés.",
  alt: "Un eje con un disco redondo descentrado dentro de un anillo. Una varilla larga sale hacia la izquierda desde el anillo y termina en una muesca que descansa sobre una clavija de una varilla de válvula deslizante. Una palanca de mano vertical a la izquierda está unida a la varilla de la válvula por un eslabón corto.",
  parts: {
    disc: { name: "Eje y disco", note: "Un disco redondo descentrado, llamado excéntrica. Está suelto en el eje. Un tope pequeño del eje lo empuja, y el disco puede resbalar media vuelta cuando el eje cambia de sentido." },
    rod: { name: "Varilla de la excéntrica", note: "Unida al anillo alrededor del disco. Su extremo lejano tiene una muesca y una articulación, así que ese extremo se puede levantar de la clavija." },
    valve: { name: "Varilla de la válvula", note: "Se desliza de ida y vuelta y mueve la válvula de la máquina. Fíjate en la clavija roja. La muesca cae sobre ella." },
    lever: { name: "Palanca vertical", note: "Gira sobre una clavija abajo. Un eslabón corto la une a la varilla de la válvula. Al mover la palanca se desliza la varilla de la válvula." }
  },
  controls: { r: { label: "Varilla de la excéntrica", options: { down: "Abajo", up: "Arriba" } } },
  readouts: { d: "Eje", v: "Válvula", r: "Varilla" },
  how: [
    "El eje hace girar el disco, y el anillo alrededor del disco empuja la varilla larga de ida y vuelta. La muesca del extremo de la varilla descansa en la clavija roja, así que la varilla de la válvula se mueve con ella. La válvula deja entrar vapor a la máquina.",
    "Para invertir la máquina, levanta la varilla. La muesca deja la clavija y la varilla de la válvula queda libre. La palanca de mano la desliza ahora al otro lado. El eje gira al revés, y el disco suelto resbala media vuelta sobre él.",
    "Pulsa Arriba, y mira cómo oscila la palanca y cómo el eje cambia de sentido. Luego pulsa Abajo. La muesca espera hasta pasar sobre la clavija, y entonces cae sobre ella. Pruébalo otra vez para volver."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El eje, la base, el cojinete, la guía y la articulación de la varilla son inventados. También lo es el tope que empuja el disco suelto. Las medidas son aproximadas, y el disco se muestra con un desplazamiento pequeño. En el dibujo la palanca se queda quieta mientras la máquina funciona, pero aquí se balancea un poco con la varilla de la válvula.",
  values: { "Down": "Abajo", "Up": "Arriba", "Waiting": "Esperando", "Rising": "Subiendo", "Dropping": "Bajando" },
  text: "Mecanismo de inversión de marcha para una máquina simple. Al levantar la varilla de la excéntrica se libera el vástago de la válvula. La máquina puede entonces invertirse moviendo la palanca vertical, tras lo cual se vuelve a bajar la varilla de la excéntrica. La excéntrica, en este caso, está suelta en el eje y es movida por un saliente del eje que actúa sobre un saliente casi semicircular en el costado de la excéntrica, el cual permite que la excéntrica gire media vuelta en el eje al invertir las válvulas."
});
