M507.tr(503, {
  title: "Tren epicicloidal cónico simple",
  lede: "Dos engranajes cónicos se miran de frente en un eje, con un tercer engranaje entre ellos en un brazo. El brazo siempre gira a la media de las velocidades de los dos engranajes. Los ejes de los coches usan la misma idea para dejar que las dos ruedas giren a velocidades distintas en una curva.",
  alt: "Un eje vertical con un engranaje cónico grande cerca de lo alto, mirando hacia abajo, y otro cerca de la base, mirando hacia arriba. Los dos están sueltos en el eje. Entre ellos, un brazo sale hacia un lado del eje y lleva un engranaje cónico más pequeño que engrana con los dos.",
  parts: {
    top: { name: "Engranaje de arriba", note: "Suelto en el eje. Su velocidad la fija el control de velocidad. La clavija de su parte de atrás muestra que está girando." },
    bottom: { name: "Engranaje de abajo", note: "También suelto en el eje. El control fija si se mantiene quieto o gira a favor o en contra del engranaje de arriba." },
    side: { name: "Engranaje lateral", note: "Gira libre en el brazo y toca los dos engranajes grandes. Solo gira en el brazo cuando los dos engranajes grandes se mueven de manera distinta." },
    arm: { name: "Brazo y eje", note: "El brazo está fijado al eje vertical, así que giran juntos. Fíjate en la tuerca roja del extremo del brazo." }
  },
  controls: { bottom: { label: "Engranaje de abajo", options: { held: "Quieto", same: "En el mismo sentido que el de arriba", other: "En sentido contrario" } } },
  readouts: { t: "Engranaje de arriba", b: "Engranaje de abajo", a: "Brazo" },
  speed: { label: "Velocidad del engranaje de arriba" },
  how: [
    "El engranaje de arriba gira y el de abajo se mantiene quieto. El engranaje lateral queda apretado entre ellos. Rueda sobre el engranaje quieto y es empujado por el que se mueve, así que viaja alrededor y se lleva el brazo con él.",
    "Un engranaje que rueda avanza a la mitad de la velocidad de su borde de arriba. Del mismo modo, el brazo gira a la mitad de la velocidad del engranaje de arriba. En general, la velocidad del brazo queda a medio camino entre las velocidades de los dos engranajes grandes.",
    "Prueba En el mismo sentido que el de arriba. Ahora los dos engranajes coinciden, así que el engranaje lateral deja de girar y todo gira junto. Luego prueba En sentido contrario. Las dos velocidades se cancelan, el brazo se queda quieto, y el engranaje lateral solo gira sobre él."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra qué hace girar los dos engranajes grandes; aquí simplemente giran a las velocidades que eliges. El escalón donde se apoya el eje, la base, los collares, las clavijas de los engranajes, los tamaños y el número de dientes son inventados.",
  values: {},
  text: "Una forma muy simple del tren epicicloidal, en la que F, G, es el brazo, unido al eje central, A, sobre el cual están ajustadas sueltas las ruedas cónicas, C, D. El brazo está formado como un eje para la rueda cónica, B, que está ajustada para girar libremente sobre él. Se puede dar movimiento a las dos ruedas, C, D, para producir un movimiento resultante del brazo, o bien al brazo y a una de dichas ruedas para producir un movimiento resultante de la otra rueda."
});
