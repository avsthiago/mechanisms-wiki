M507.tr(300, {
  title: "Escape de dos ruedas",
  lede: "Dos ruedas dentadas están una junto a otra en un mismo eje, y un peso intenta hacerlas girar. Un semidisco del eje oscilante de un volante se interpone en su camino. Deja pasar un diente cada vez, primero de una rueda y luego de la otra.",
  alt: "Una rueda grande vista de frente, con largos dientes en gancho por todo su borde, y una segunda rueda igual muy cerca detrás, con sus dientes asomando por los huecos. Bajo las ruedas, un eje fino va de izquierda a derecha. En el medio del eje, bajo los dientes más bajos, hay una pequeña placa vertical, que es un semidisco visto de canto. Un volante en forma de anillo con un resorte enrollado está en el extremo derecho del eje.",
  parts: {
    front: { name: "Rueda delantera", note: "Una de las dos ruedas de escape. Un peso, que no se ve, intenta hacer girar las dos. Cada diente acaba en un pequeño pie. Fíjate en el diente rojo." },
    back: { name: "Rueda trasera", note: "La segunda rueda de escape, fijada en el mismo eje. Sus dientes quedan a mitad de camino entre los de la rueda delantera." },
    pallet: { name: "Semidisco", note: "Un semidisco fijado en el eje del volante, entre las dos ruedas. Sus lados planos detienen los dientes. Su borde recto de arriba está cortado en pendiente, y los dientes se deslizan sobre él. Se llama paleta." },
    balance: { name: "Volante de balancín", note: "Un anillo con pesos sobre un eje largo. Oscila de un lado a otro y balancea con él el semidisco." },
    spring: { name: "Resorte del volante", note: "Un resorte fino y enrollado. Siempre tira del volante hacia el centro, así que sigue oscilando." }
  },
  controls: { ib: { label: "Pesos del volante", presets: { "0.5": "Ligeros", "1": "Medios", "2": "Pesados" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "Los dientes más bajos de las dos ruedas pasan de derecha a izquierda, justo sobre el eje del volante. El semidisco está atravesado en su camino. Cuando el volante gira hacia un lado, la esquina delantera del semidisco queda arriba y la trasera abajo. Un diente de la rueda delantera choca con el lado plano del disco y se detiene. Presiona a lo largo del eje, así que no puede hacer girar el volante.",
    "El volante vuelve y la esquina delantera baja. Cuando el borde de arriba cae por debajo del diente, el diente pasa por encima. El borde es inclinado, así que el diente lo empuja más abajo al deslizarse. Ese empujón mantiene el volante oscilando. Cuando el diente ha pasado, las dos ruedas saltan hacia delante hasta que un diente de la rueda trasera choca con el lado plano, donde ahora la esquina trasera está arriba. En la oscilación siguiente ocurre lo mismo con la rueda trasera.",
    "El volante y su resorte marcan el ritmo. Los pesos grandes hacen que el volante gire con lentitud, así que los pulsos están más separados. Prueba Ligeros y luego Pesados, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir de los dos dibujos y de la descripción de Brown. Brown muestra las ruedas, el eje y el semidisco. El volante, el resorte del volante y su poste, los postes, la base, la pendiente del semidisco y todos los tamaños son inventados. El peso que hace girar las ruedas se ha dejado fuera. El roce entre un diente en reposo y el disco se ha dejado fuera, y el roce que mantiene estable la oscilación es una simple suposición.",
  values: { " a min": " por min" },
  text: "Un escape de reloj o de reloj de bolsillo; 300 es una vista frontal y 301 una vista lateral. La paleta recibe la acción de los dientes de una y otra de dos ruedas de escape alternativamente."
});
