M507.tr(301, {
  title: "Escape de dos ruedas, vista lateral",
  lede: "Dos ruedas dentadas están una junto a la otra en el mismo eje, vistas aquí de canto. Un peso intenta hacerlas girar. Un medio disco se mece de un lado a otro entre ellas y deja pasar un diente cada vez, primero de una rueda y luego de la otra.",
  alt: "Dos ruedas finas vistas de canto, como dos tiras verticales con un hueco entre ellas, unidas por un eje en la parte de arriba. Abajo, entre las dos tiras, hay un medio disco con el lado redondo hacia abajo y el borde recto hacia arriba. Un eje fino lo atraviesa por el medio y se ve de frente como un círculo pequeño.",
  parts: {
    front: { name: "Rueda derecha", note: "Una de las dos ruedas de escape, vista de canto. Un peso, que no se ve, intenta hacer girar las dos. Sus dientes más bajos vienen hacia ti. Fíjate en el diente rojo." },
    back: { name: "Rueda izquierda", note: "La segunda rueda de escape, fija en el mismo eje. Sus dientes quedan justo a mitad de camino entre los dientes de la rueda derecha." },
    pallet: { name: "Medio disco", note: "Un medio disco fijo en el eje del volante, entre las dos ruedas. Su cara plana detiene los dientes. Su borde recto de arriba se mece como un balancín de parque, y los dientes se deslizan sobre él. Se llama paleta." },
    balance: { name: "Volante de balancín", note: "Un aro con pesos en el extremo lejano del eje largo. Oscila de un lado a otro y mece el medio disco con él. Aquí está dibujado casi transparente. Tócalo para verlo sólido." },
    spring: { name: "Resorte del volante", note: "Un resorte fino enrollado en el extremo lejano del eje largo. Tira del volante hacia el centro, y por eso el volante sigue oscilando." }
  },
  controls: { ib: { label: "Pesos en el volante", presets: { "0.5": "Ligeros", "1": "Medios", "2": "Pesados" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "Estás mirando a lo largo del eje del volante. Los dientes más bajos de las dos ruedas vienen directos hacia ti, justo encima del eje. El medio disco está atravesado en su camino. Fíjate en su borde recto de arriba, que se mece como un balancín. Cuando su extremo derecho está arriba, un diente de la rueda derecha choca con la cara plana del disco y se detiene.",
    "El volante vuelve y el extremo derecho baja. Cuando el borde queda por debajo del diente, el diente sigue su camino por encima. El borde está cortado en pendiente, así que el diente lo empuja aún más abajo mientras se desliza. Ese empujón mantiene el volante en movimiento. Cuando el diente ya ha pasado, las dos ruedas dan un salto hasta que un diente de la rueda izquierda choca con la cara plana, donde ahora el extremo izquierdo está arriba. En la siguiente oscilación pasa lo mismo con la rueda izquierda.",
    "El volante y su resorte marcan el ritmo. Los pesos grandes hacen que el volante cueste más de girar, así que los pulsos quedan más separados. Prueba Ligeros, luego Pesados, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir de los dos dibujos de Brown y de su descripción. Brown muestra las ruedas, el eje y el medio disco. El volante de balancín, el resorte y su soporte, los soportes, la base, la pendiente del medio disco y todas las medidas son inventados. El volante, el resorte y el soporte están dibujados casi transparentes para que se vean bien las ruedas y el medio disco. El peso que hace girar las ruedas no está. El roce entre un diente quieto y el disco tampoco está, y el roce que mantiene estable la oscilación es una suposición sencilla.",
  values: { "a min": "por min" },
  text: "Un escape de reloj de pared o de bolsillo; siendo el 300 una elevación frontal y el 301 una elevación lateral. La paleta es accionada por los dientes de una y otra de dos ruedas de escape, alternadamente."
});
