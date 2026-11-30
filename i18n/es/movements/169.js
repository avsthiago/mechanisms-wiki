M507.tr(169, {
  title: "Manivela, eslabón y biela",
  lede: "Una manivela que gira mueve una barra plana larga, llamada biela. La barra empuja una palanca de ida y vuelta. Un eslabón corto une el extremo lejano de la barra con una segunda manivela. La segunda manivela no la mueve nada más que el eslabón, y aun así da vueltas y vueltas.",
  alt: "Una barra plana larga sube inclinada desde una palanca abajo a la izquierda hasta un eslabón corto arriba a la derecha. Una manivela pequeña en un eje en el medio sujeta la barra con su clavija. El eslabón termina en el brazo de una segunda manivela a la derecha.",
  parts: {
    crank: { name: "Manivela motriz", note: "La manivela del eje motor. Es la pieza que haces girar. Su clavija da vueltas en círculo, mostrado con rayas." },
    pitman: { name: "Biela", note: "La barra plana larga. La clavija de la manivela motriz la sujeta cerca del medio. Un extremo balancea la palanca y el otro extremo mueve el eslabón." },
    link: { name: "Eslabón corto", note: "Una barra corta que une el extremo de la biela con la segunda manivela. Fíjate en él. Permite que la segunda manivela gire sin ninguna ranura." },
    second: { name: "Segunda manivela", note: "Una manivela de longitud fija en su propio eje. La mueve el eslabón y da vueltas por sí sola." },
    lever: { name: "Palanca", note: "El brazo de la izquierda que lleva el trabajo. La biela lo balancea de un lado a otro." }
  },
  controls: { l: { label: "Longitud del eslabón", options: { 90: "Como en el dibujo", 120: "Más largo" } } },
  readouts: { s: "Segunda manivela", t: "Inclinación de la biela", x: "Extremo de la palanca" },
  how: [
    "La clavija de la manivela motriz da vueltas en círculo. Sujeta la barra larga cerca del medio, así que la barra se desliza y se inclina al moverse la clavija. El extremo izquierdo balancea la palanca. El extremo derecho mueve el eslabón corto, y el eslabón hace girar la segunda manivela.",
    "La segunda manivela no gira a un ritmo parejo. Acelera y frena mientras la manivela motriz gira de manera pareja. Eso ocurre porque el eslabón empuja la segunda manivela desde un ángulo inclinado que cambia sin parar.",
    "Prueba el eslabón más largo y mira la segunda manivela. Su velocidad cambia de otra manera, y la barra se inclina igual."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa trasera, los ejes, las clavijas, el grosor de cada barra y la longitud de la palanca son inventados. El pivote de la palanca está debajo de la imagen y su longitud se eligió para que el modelo gire entero sin atascarse. El eslabón más largo se añadió para comparar.",
  values: {},
  text: "Una modificación del 168, en la que se usa un eslabón para conectar la biela con la manivela principal, con lo cual se prescinde de la ranura de dicha manivela."
});
