M507.tr(136, {
  title: "Rueda de leva dentada",
  lede: "Una rueda tiene un anillo de dientes tallado en su cara plana. Una varilla, apretada contra los dientes por un resorte, es empujada hacia fuera por cada diente y vuelve a entrar entre ellos. La rueda da vueltas, y la varilla se mueve hacia dentro y hacia fuera en línea recta.",
  alt: "Una rueda redonda sobre un eje horizontal, sujeta por un cojinete vertical a la izquierda. Su cara derecha tiene un anillo de dientes puntiagudos. Una varilla que sale de una pared a la derecha presiona los dientes. Un resorte en espiral rodea la varilla, entre un collar y la pared.",
  parts: {
    wheel: { name: "Rueda de leva", note: "Una rueda redonda sobre un eje. Un anillo de dientes está tallado en su cara plana. Los dientes empujan la varilla mientras la rueda gira." },
    rod: { name: "Varilla", note: "Se desliza de un lado a otro por un agujero de la pared. Su extremo plano descansa sobre los dientes." },
    spring: { name: "Resorte", note: "Una espiral alrededor de la varilla. Empuja la varilla contra los dientes, así que nunca los deja." },
    mark: { name: "Anillo marcador", note: "Un anillo en el extremo lejano de la varilla. Fíjate en cómo sale y vuelve con cada diente." }
  },
  controls: { shape: { label: "Forma de los dientes", options: { tri: "Puntiagudos", round: "Redondeados", saw: "De sierra" } } },
  readouts: { w: "Rueda", x: "Varilla fuera", n: "Recorridos" },
  how: [
    "La rueda gira sobre su eje. El extremo plano de la varilla descansa sobre el anillo de dientes. Cuando llega un diente, su pendiente empuja la varilla hacia la derecha. Luego el diente sigue de largo, y el resorte empuja la varilla hacia la izquierda.",
    "La varilla sale y vuelve una vez por cada diente que pasa junto a ella. La rueda tiene muchos dientes, así que la varilla hace muchos recorridos cortos en cada vuelta. Su posición es simplemente la altura del diente que tiene bajo su extremo.",
    "La forma de los dientes decide cómo se mueve la varilla. Prueba Puntiagudos, luego Redondeados, luego De sierra. Con De sierra la varilla es empujada despacio y luego cae rápido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibuja la rueda de lado, así que los dientes se ven como un borde en zigzag. Aquí están tallados en la cara plana de la rueda. El número y la altura de los dientes, el cojinete y la base, la pared con su agujero, el collar de la varilla y el anillo marcador son inventados. Brown no dice qué aprieta la varilla contra los dientes, así que dibuja un resorte, como aquí. Las otras formas de dientes se añadieron para comparar.",
  text: "Una rueda de leva, de la cual se muestra una vista lateral, tiene su borde formado en dientes, o hecho con cualquier perfil que se desee. La varilla de la derecha está hecha para presionar constantemente contra los dientes o el filo del borde. Al girar la rueda, se comunica un movimiento rectilíneo alternativo a la varilla. El carácter de este movimiento puede variarse cambiando la forma de los dientes o el perfil del filo del borde de la rueda."
});
