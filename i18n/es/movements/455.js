M507.tr(455, {
  title: "Bomba rotativa antigua",
  lede: "Un tambor gira dentro de una carcasa redonda y lleva dos aletas articuladas, llamadas válvulas. Cada válvula arrastra el agua desde el tubo de abajo hasta el tubo de arriba. Un bloque fijo pliega cada válvula para que pueda pasar y empezar de nuevo.",
  alt: "Una carcasa redonda sin la tapa delantera, con un tubo que entra por abajo y otro que sale por la parte superior derecha. Un tambor hueco naranja en el centro lleva dos aletas curvas verdes que llegan hasta la pared de la carcasa, una a la izquierda y otra a la derecha. Un bloque amarillo llena el espacio entre el tambor y la pared, abajo a la derecha.",
  parts: {
    case: { name: "Cilindro", note: "La carcasa redonda. Está quieta. El agua entra por el tubo de abajo y sale por el tubo de arriba a la derecha. La tapa delantera se ha quitado para que veas el interior." },
    drum: { name: "Tambor", note: "La pieza central. Gira sobre su eje y lleva las dos válvulas. Fíjate en su franja roja para ver cómo gira." },
    valve: { name: "Válvulas", note: "Dos aletas curvas articuladas en el tambor. Cada una se abre hasta que su borde roza la pared de la carcasa, y empuja el agua que tiene delante. Una tiene un borde rojo para seguirla." },
    block: { name: "Tope", note: "Un bloque fijo que toca el tambor. Impide que el agua vuelva del tubo de arriba al tubo de abajo. Su parte superior inclinada pliega cada válvula contra el tambor." }
  },
  closed: "Carcasa",
  readouts: { rpm: "Tambor", valve: "Válvula roja" },
  how: [
    "Mira las dos válvulas verdes. Cada una es una aleta curva articulada en el tambor. Se abre hasta que su borde toca la pared de la carcasa. Entonces funciona como una puerta que cierra el espacio entre el tambor y la pared.",
    "El tambor gira y cada válvula empuja el agua que tiene delante, mostrada con puntos azules. El agua sube por el lado izquierdo, pasa por arriba y sale por el tubo superior. Detrás de la válvula el espacio crece, y eso aspira agua nueva por el tubo de abajo.",
    "El bloque amarillo llena el espacio entre los dos tubos, así que el agua no puede dar otra vuelta. Pero la válvula tiene que pasar por él. Sigue la válvula roja. La parte superior inclinada del bloque la pliega contra un hueco del tambor. Una vez pasado el bloque, se abre otra vez y recoge la siguiente carga. Elige Cerrada para ver la bomba como es por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La tapa delantera se ha quitado, y el agua se dibuja como pequeñas bolas azules para que se vea cómo se mueve. Brown no muestra qué abre las válvulas, así que aquí simplemente se abren hasta donde lo permiten la pared y el bloque. La pendiente exacta del bloque, el tambor hueco con su nervio y su eje, y todos los tamaños son inventados. Un poco de agua entre el tubo de arriba y el bloque tiene que escurrirse por la válvula al plegarse, y el modelo no lo muestra.",
  values: { "shut": "cerrada", "open": "abierta", "half open": "medio abierta" },
  text: "Bomba rotativa antigua. La abertura inferior es la entrada del agua, y la superior la salida. La parte central gira con sus válvulas, que ajustan con exactitud a la superficie interior del cilindro exterior. La saliente que se ve en la parte inferior del cilindro es un tope para cerrar las válvulas cuando llegan a ese punto."
});
