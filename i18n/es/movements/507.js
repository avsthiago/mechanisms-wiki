M507.tr(507, {
  title: "Tren epicicloidal para movimiento muy lento",
  lede: "Siete engranajes están dispuestos de modo que dos movimientos casi iguales se cancelan. Lo que queda es diminuto. El brazo de arriba tiene que dar 25 000 vueltas para que el engranaje grande del lado gire una sola vez.",
  alt: "Un eje fijo vertical sobre una base. Dos tubos giran en él, uno dentro del otro, cada uno con un engranaje cónico pequeño abajo y un engranaje plano grande arriba. Un engranaje cónico grande en un soporte, a la derecha, engrana con los dos engranajes cónicos pequeños. Arriba, un brazo va hacia la izquierda y lleva dos engranajes planos más, unidos, que engranan con los de los tubos.",
  parts: {
    arm: { name: "Brazo", note: "Gira libre en lo alto del eje fijo y lleva el par de engranajes alrededor. Su velocidad la fija el control de velocidad." },
    pair: { name: "Engranajes del brazo", note: "Dos engranajes unidos en un pasador en el extremo del brazo. Cada uno engrana con uno de los dos engranajes de los tubos." },
    long: { name: "Tubo largo", note: "Gira en el eje fijo. Tiene el engranaje de arriba en su extremo superior y el engranaje cónico pequeño más bajo en su pie. La clavija oscura del engranaje muestra que avanza despacio." },
    short: { name: "Tubo corto", note: "Gira en el tubo largo. Tiene el segundo engranaje y el engranaje cónico pequeño de arriba. Avanza despacio en sentido opuesto al del tubo largo." },
    big: { name: "Engranaje grande", note: "Un engranaje cónico en un soporte. Engrana con los dos engranajes cónicos pequeños, así que los dos tubos solo pueden girar en sentidos opuestos. Fíjate en la clavija roja cerca de su borde." }
  },
  controls: { fast: { label: "Tiempo", options: { "1": "Velocidad real", "200": "200 veces más rápido" } } },
  readouts: { a: "Brazo", e: "Engranaje de arriba", c: "Engranaje grande" },
  speed: { label: "Velocidad del brazo" },
  how: [
    "El brazo gira y su par de engranajes rueda alrededor de los dos engranajes de abajo. Esos dos casi no parecen moverse. El engranaje grande del lado engrana con los dos tubos, uno por encima de su centro y otro por debajo, así que los tubos solo pueden girar en sentidos opuestos y a la misma velocidad.",
    "Los dos engranajes del brazo están unidos, así que tienen que girar juntos. El par de arriba tiene 61 y 49 dientes y el par de abajo, 51 y 41. Esas dos razones son casi iguales, pero no del todo. Para cumplir las dos, los tubos tienen que avanzar una vuelta por cada 2500 vueltas del brazo. El engranaje grande tiene diez veces más dientes que los engranajes cónicos pequeños, así que gira todavía diez veces más despacio.",
    "A velocidad real no verás moverse el engranaje grande. Elige 200 veces más rápido. El brazo se vuelve un borrón, las dos clavijas de los engranajes se separan en sentidos opuestos y la clavija roja del engranaje grande solo avanza despacio."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, con los números de dientes que él da. Con esos números, los dos pares de engranajes no quedarían a la misma distancia uno de otro, así que el par de abajo tiene dientes un poco mayores. La base, el soporte, los collares y las clavijas son inventados. La opción rápida solo acelera el tiempo; los engranajes son los mismos.",
  values: {},
  text: "Otra forma de tren epicicloidal, ideada para producir un movimiento muy lento. m es un eje fijo en el cual está ajustado suelto un manguito largo, en cuyo extremo inferior está fijada una rueda, D, y en el superior una rueda, E. En este manguito largo está ajustado uno más corto que lleva en sus extremos las ruedas, A y H. Una rueda, C, engrana tanto con D como con A, y un brazo que lleva el tren, m, n, que gira libremente sobre el eje, m, p, lleva en un perno en n las ruedas unidas, F y G. Si A tiene 10 dientes, C 100, D 10, E 61, F, 49, G 41 y H 51, habrá 25 000 revoluciones del brazo que lleva el tren, m, n, por una de la rueda, C."
});
