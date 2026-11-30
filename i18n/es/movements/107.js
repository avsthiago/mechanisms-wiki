M507.tr(107, {
  title: "Leva ranurada, segunda forma",
  lede: "Una ranura serpentea de un lado a otro por el exterior de un tambor que gira, como una serpiente. Un pasador de una barra deslizante está en la ranura. La barra se desliza de ida y vuelta a lo largo del tambor varias veces por cada vuelta, siempre a una velocidad constante.",
  alt: "Un tambor ancho sobre un eje horizontal, visto de frente. Una ranura sube por su cara en una hilera de curvas cerradas en zigzag, de lado a lado. Encima, una barra recta se desliza por dos guías colgantes, y un brazo corto de la barra termina en un pasador que está en la ranura, en lo alto del tambor.",
  parts: {
    drum: { name: "Tambor sinuoso", note: "Un tambor ancho que gira sobre su eje. La ranura sinuosa cortada alrededor de su exterior es lo único que mueve la barra." },
    pin: { name: "Pasador", note: "Una clavija corta que encaja en la ranura. Míralo: se desliza a lo largo del tambor y vuelve varias veces por cada vuelta." },
    rod: { name: "Barra deslizante", note: "Pasa por dos guías sobre el tambor. El pasador la lleva de ida y vuelta, de lado a lado." }
  },
  controls: { stroke: { label: "Cuánto se desliza la barra", options: { "10": "Poco", "16": "Medio", "22": "Mucho" } } },
  readouts: { pos: "Posición de la barra", vel: "Velocidad de la barra" },
  how: [
    "Mira el pasador. El tambor gira, y la ranura pasa deslizándose por debajo de él. Cada tramo inclinado de la ranura empuja el pasador hacia un lado, y el pasador empuja la barra. En cada curva de la ranura la barra se detiene un momento y da la vuelta.",
    "La ranura tiene varias curvas a cada lado en una vuelta, así que la barra va a la derecha y vuelve a la izquierda varias veces mientras el tambor da una sola vuelta. Cada tramo está cortado con la misma inclinación. Por eso la barra se mueve a una velocidad constante, y la lectura de la velocidad solo cambia de signo.",
    "Nada tira de la barra hacia atrás, porque el pasador no puede salir de la ranura. Prueba Poco, Medio y Mucho. Un deslizamiento más largo necesita una ranura más inclinada, así que la barra va más rápido con el mismo giro."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El pasador, el brazo, la barra, las dos guías, el techo, los soportes del eje y la base son inventados. También lo son la profundidad y el ancho de la ranura y el número de curvas. Brown dibuja las curvas como líneas suaves, y aquí también lo son. Entre las curvas la ranura está cortada para que el pasador se mueva a velocidad constante. La elección del recorrido se añadió para mostrar cómo cambia la velocidad.",
  text: "Movimiento rectilíneo alternativo uniforme, producido por el movimiento giratorio de levas con ranura."
});
