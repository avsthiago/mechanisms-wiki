M507.tr(106, {
  title: "Leva ranurada, primera forma",
  lede: "Una ranura recorre el exterior de un tambor que gira, inclinándose de un lado al otro y vuelta. Un pasador de una barra deslizante está en la ranura. La barra se desliza de ida y vuelta a lo largo del tambor a una velocidad constante en cada sentido, una vez por cada vuelta.",
  alt: "Un tambor ancho sobre un eje horizontal, visto de frente. Una ranura suave curva su cara como una S suave. Encima, una barra recta se desliza por dos guías colgantes, y un brazo corto de la barra termina en un pasador que está en la ranura, en lo alto del tambor.",
  parts: {
    drum: { name: "Tambor con ranura", note: "Un tambor ancho que gira sobre su eje. La ranura cortada alrededor de su exterior es lo único que mueve la barra." },
    pin: { name: "Pasador", note: "Una clavija corta que encaja en la ranura. Míralo: se desliza a lo largo del tambor y vuelve una vez por cada vuelta." },
    rod: { name: "Barra deslizante", note: "Pasa por dos guías sobre el tambor. El pasador la lleva de ida y vuelta, de lado a lado." }
  },
  controls: { stroke: { label: "Cuánto se desliza la barra", options: { "12": "Poco", "20": "Medio", "30": "Mucho" } } },
  readouts: { pos: "Posición de la barra", vel: "Velocidad de la barra" },
  how: [
    "Mira el pasador. El tambor gira, y la ranura pasa deslizándose por debajo de él. La ranura se inclina hacia un lado, así que su pared empuja el pasador de lado. El pasador empuja la barra. Después de media vuelta la ranura se ha inclinado todo lo que puede, y la barra está en el extremo lejano.",
    "Luego la ranura se inclina hacia el otro lado, y la otra pared devuelve el pasador a su sitio. La ranura está cortada de modo que la barra se mueve la misma distancia en cada segundo de giro. La lectura de la velocidad se queda igual todo el recorrido, y solo cambia su signo. Solo baja un momento en cada extremo, donde la barra da la vuelta.",
    "No hace falta un resorte, porque el pasador no puede salir de la ranura. Prueba Poco, Medio y Mucho. Un deslizamiento más largo significa que la barra tiene que ir más rápido para recorrerlo en la misma vuelta."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El pasador, el brazo, la barra, las dos guías, el techo, los soportes del eje y la base son inventados. También lo son la profundidad y el ancho de la ranura. La ranura tiene una forma tal que el pasador se mueve a velocidad constante, salvo por un giro corto y suave en cada extremo. La elección del recorrido se añadió para mostrar cómo cambia la velocidad.",
  text: "Movimiento rectilíneo alternativo uniforme, producido por el movimiento giratorio de levas con ranura."
});
