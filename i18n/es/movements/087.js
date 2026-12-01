M507.tr(87, {
  title: "Engranaje que se invierte solo",
  lede: "Un eje gira en un sentido un rato, y luego gira hacia el otro, una y otra vez. Nadie lo toca. La máquina acciona su propio interruptor con una palanca pesada que se vuelca.",
  alt: "Un engranaje cónico visto de frente mueve dos engranajes cónicos sueltos que se miran sobre un eje horizontal. Un embrague deslizante entre ellos es movido por una horquilla de una palanca con una bola pesada. En el extremo derecho del eje, unos engranajes cónicos pequeños hacen girar una rueda con una clavija. La clavija empuja una palanca acodada, que tira de una varilla larga unida a la palanca de la bola.",
  parts: {
    drive: { name: "Engranaje motor", note: "Siempre gira en el mismo sentido. Toca los dos engranajes sueltos a la vez, así que estos giran en sentidos opuestos." },
    loose: { name: "Engranajes sueltos", note: "Se miran y giran libres sobre el eje. El eje solo gira cuando el embrague agarra uno de ellos." },
    clutch: { name: "Embrague deslizante", note: "Un manguito con dientes en los dos extremos. Se desliza por una chaveta del eje, así que siempre gira con el eje. Fíjate en qué engranaje agarra." },
    out: { name: "Eje conducido", note: "Gira en el sentido en que gira el engranaje agarrado. Un engranaje cónico pequeño en su extremo derecho hace girar la rueda." },
    wheel: { name: "Rueda de golpe", note: "La hace girar el eje, así que también gira hacia delante y hacia atrás. Fíjate en la clavija roja de su cara. Empuja la palanca acodada." },
    lever: { name: "Palanca con peso", note: "Una bola pesada en un brazo, con una horquilla que sujeta el embrague. Una palanca acodada y una varilla larga la unen con la rueda. Cuando se la empuja más allá de la vertical, se vuelca sola." }
  },
  readouts: { out: "Eje conducido", rev: "Inversiones" },
  how: [
    "El engranaje motor hace girar los dos engranajes sueltos en sentidos opuestos. El embrague que hay entre ellos agarra un engranaje, y el eje gira con él. El eje también hace girar la rueda de la derecha.",
    "La clavija roja de la rueda llega y empuja la palanca acodada. La varilla larga tira de la bola pesada hacia la vertical. Justo después de pasar la vertical, la bola se vuelca sola, muy deprisa. Su horquilla arrastra entonces el embrague hasta el otro engranaje. El eje gira hacia atrás, y la rueda también. Ahora la clavija da casi toda la vuelta, en el otro sentido, y empuja la bola de nuevo hacia el otro lado.",
    "El embrague no se mueve mientras se levanta la bola. Solo se mueve cuando la bola cae, así que cambia de engranaje de un solo golpe. Prueba una velocidad lenta y mira la bola. Sube poco a poco y luego cae de golpe."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibujó dientes de embrague inclinados; aquí se usan cuadrados. La horquilla está suelta entre dos clavijas de la palanca de la bola, así que el embrague solo se mueve al final de la caída; sin esa holgura, el embrague soltaría mientras la bola aún se está levantando. Los soportes, los tamaños y el número de dientes son inventados.",
  text: "Un artificio para un movimiento que se invierte solo. El engranaje cónico situado entre los engranajes B y C es el motor. Los engranajes B y C giran sueltos sobre el eje, y por tanto el movimiento solo se comunica cuando uno u otro está engranado con la caja de embrague, D, que se desliza sobre una chaveta del eje y se muestra engranada con C. La rueda E, a la derecha, es movida por engranajes cónicos desde el eje en el que están colocados los engranajes B, C y el embrague, y está a punto de golpear la palanca acodada, G, y producir en ella un movimiento tal que haga que la biela lleve la palanca con peso, F, más allá de la posición vertical, momento en que dicha palanca caerá de repente hacia la izquierda y llevará el embrague a engranar con B, invirtiendo así el movimiento del eje, hasta que la clavija de la rueda E, al llegar en sentido contrario, devuelva la palanca con peso más allá de la posición vertical, y haga que invierta de nuevo el movimiento."
});
