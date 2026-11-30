M507.tr(270, {
  title: "Cojinete antifricción para una polea",
  lede: "Una cuerda hace girar una polea, y la polea tiene que girar sobre su eje. Metal que roza contra metal malgasta esfuerzo y se desgasta. Aquí la polea descansa sobre un anillo de rodillos pequeños, así que las superficies ruedan una sobre otra y no rozan.",
  alt: "Dos poleas iguales una al lado de la otra, con una cuerda colgando sobre cada una. A la izquierda, la polea se ve desde fuera, con una placa redonda y pernos alrededor del centro. A la derecha está abierta en corte: seis rodillos pequeños forman un anillo alrededor del eje.",
  parts: {
    pulley: { name: "Polea", note: "La rueda grande por la que pasa la cuerda. A la derecha su cubo está abierto en corte para que veas el interior. La cuerda la hace girar." },
    rollers: { name: "Rodillos", note: "Seis cilindros pequeños entre el eje y la polea. Cada uno gira sobre su propio eje y también da vueltas alrededor del eje. Fíjate en la franja roja de un rodillo." },
    shaft: { name: "Eje", note: "El pasador grueso del centro que lleva la polea. Está fijo a la placa de atrás." },
    rope: { name: "Cuerda", note: "Pasa por encima de cada polea y cuelga por los dos lados. Las marcas rojas muestran lo rápido que se mueve." }
  },
  controls: { shaft: { label: "Eje", options: { "0": "Quieto", "0.5": "Gira en el mismo sentido", "-0.5": "Gira en el otro sentido" } } },
  readouts: { p: "Polea", o: "Rodillos alrededor", s: "Rodillos girando" },
  how: [
    "A la izquierda ves la polea desde fuera: una placa redonda con pernos y el extremo del eje en el centro. A la derecha la misma polea está abierta en corte. Entre el eje y la rueda hay seis rodillos pequeños.",
    "La cuerda hace girar la rueda. El agujero de la rueda rueda sobre los rodillos, y los rodillos ruedan sobre el eje. Nada se desliza. Un rodillo da la vuelta al eje más despacio de lo que gira la rueda, y gira sobre su propio eje más deprisa que la rueda.",
    "Prueba los tres ajustes del eje. Con el eje quieto, los rodillos dan vueltas a su alrededor. Si el eje también gira, los rodillos dan la vuelta más deprisa o más despacio, pero nunca resbalan."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra una polea desde fuera y la misma polea abierta en corte, con una cuerda sobre cada una. La placa de atrás y la base, los extremos del eje, los pernos, el número y el tamaño de los rodillos y las velocidades son inventados. Aquí los rodillos no tienen jaula que los mantenga separados. Brown dibuja los extremos de la cuerda colgando; aquí siguen hasta salir de la vista.",
  values: {},
  text: "Cojinete antifricción para una polea."
});
