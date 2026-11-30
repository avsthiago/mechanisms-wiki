M507.tr(173, {
  title: "Rueda de leva y tornillo",
  lede: "Un disco que gira lleva un tornillo con una rueda pequeña dentada en su extremo. Una vez en cada vuelta la rueda golpea una clavija fija y gira un diente. El tornillo gira con ella y mueve una tuerca un poco más afuera, así que el recorrido de una barra crece vuelta tras vuelta. Las máquinas de seda lo usan para enrollar el hilo parejo en una bobina.",
  alt: "Un disco redondo grande. Un tornillo en un armazón cruza el disco y apunta hacia arriba a la derecha. Una rueda pequeña dentada está en el extremo del tornillo, fuera del disco, junto a una clavija corta fija en un soporte. Una tuerca en el tornillo lleva una clavija redonda. La clavija se desliza en una ranura vertical de una barra plana que tiene un brazo largo hacia la derecha.",
  parts: {
    disc: { name: "Disco", note: "El disco grande, movido por la manija de su parte de atrás. Lleva el tornillo y su armazón en su giro. La franja oscura muestra cuánto ha girado." },
    screw: { name: "Tornillo y rueda de leva", note: "Un tornillo largo con una rueda pequeña dentada en su extremo exterior, llamada rueda de leva. Cuando se golpea un diente, la rueda y el tornillo giran juntos un poco." },
    nut: { name: "Tuerca y clavija", note: "La tuerca va sobre el tornillo. Unos rieles impiden que gire, así que se desliza a lo largo. La clavija redonda de arriba encaja en la ranura de la barra. Fíjate en cuánto se aleja la clavija del centro del disco." },
    bar: { name: "Barra con ranura", note: "Una barra plana con una ranura vertical. La clavija sube y baja en la ranura y empuja la barra de un lado a otro. Su brazo largo es la varilla guía de la seda." },
    pin: { name: "Clavija de leva", note: "Una clavija corta en un soporte fijo. Nunca se mueve. La rueda de leva pasa junto a ella una vez en cada vuelta del disco y recibe el golpe de un diente." }
  },
  controls: { teeth: { label: "Dientes de la rueda de leva" } },
  readouts: { disc: "Disco", screw: "Tornillo", stroke: "Recorrido" },
  how: [
    "El disco gira y lleva el tornillo con él. La clavija de la tuerca da vueltas en círculo. La barra con ranura solo se mueve de lado a lado, así que copia la parte lateral de ese círculo. Cuanto más ancho es el círculo, más largo es el recorrido.",
    "Una vez en cada vuelta, la rueda de leva llega a la clavija fija. Un diente choca con la clavija y la rueda avanza un diente. El tornillo gira con la rueda, y como la tuerca no puede girar, se desliza hacia fuera por el tornillo. El círculo se hace un poco más ancho en cada vuelta. Al llegar al extremo, el tornillo se hace retroceder y empieza otra vez.",
    "Prueba 3 dientes, luego 6. Mira la lectura del recorrido. Con menos dientes, cada golpe hace girar más el tornillo, así que el recorrido crece más rápido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra el disco como un engranaje cónico y no muestra armazón. El disco liso, el buje y la manija, la placa trasera, los rieles y las placas de los extremos, el soporte y la clavija, la guía del brazo, las medidas y el número de dientes son inventados. La tuerca es maciza, así que su rosca interior no se dibuja. El tornillo se muestra alineado con el centro del disco. Cuando la tuerca llega al extremo lejano, el modelo hace retroceder el tornillo durante una vuelta del disco para que puedas seguir mirando. La opción de dientes se añadió para mostrar lo que cambia.",
  values: { " turns": " vueltas" },
  text: "Un movimiento usado en la maquinaria de seda para el mismo fin que el descrito en el 142. En la parte posterior de un disco o engranaje cónico está fijado un tornillo con una rueda de leva en uno de sus extremos. En cada revolución del disco la rueda de leva entra en contacto con una clavija o leva, y recibe así un movimiento giratorio intermitente. Una muñequilla fijada a una tuerca del tornillo entra y trabaja en una barra con ranura, en el extremo de la varilla que guía la seda sobre las bobinas. Cada revolución del disco varía la longitud de la carrera de la varilla guía, pues la rueda de leva del extremo del tornillo hace girar el tornillo con ella, y la posición de la tuerca en el tornillo cambia por tanto."
});
