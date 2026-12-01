M507.tr(97, {
  title: "Leva de corazón con ranura",
  lede: "Una ranura con forma de corazón está cortada en un disco que gira, y un pasador de una barra corre por la ranura. La ranura empuja la barra hacia fuera y tira de ella hacia atrás, a una velocidad constante en cada sentido. No hace falta ningún resorte.",
  alt: "Un disco redondo sobre un eje con un canal en forma de corazón cortado en su cara, con la punta del corazón a la izquierda. Un pasador pequeño va por el canal, en la hendidura de la derecha. El pasador está en el extremo de una barra recta que va hacia la derecha por dos guías.",
  parts: {
    cam: { name: "Disco con ranura", note: "Un disco redondo con un canal en forma de corazón cortado en su cara. El canal es lo único que mueve la barra." },
    pin: { name: "Pasador", note: "Una clavija corta que encaja en la ranura y se desliza por ella. Míralo: sale y vuelve una vez por cada vuelta." },
    bar: { name: "Barra", note: "Se desliza recta por sus guías. El pasador la lleva hacia fuera y hacia atrás." }
  },
  controls: { size: { label: "Tamaño del corazón", options: { "40": "Pequeño", "68": "Mediano", "90": "Grande" } } },
  readouts: { pos: "Posición de la barra", vel: "Velocidad de la barra" },
  how: [
    "Mira el pasador. Empieza en la hendidura de la derecha, donde la ranura está más cerca del centro. Al girar el disco, la ranura se aleja de forma recta y constante. Su pared empuja el pasador, y el pasador empuja la barra. Media vuelta después, la punta del corazón llega al pasador, y la barra está lo más lejos que llega.",
    "Luego la ranura vuelve hacia dentro con la misma constancia. Ahora la otra pared de la ranura empuja el pasador hacia atrás y devuelve la barra a su sitio. Una leva sencilla necesita un resorte para esto, pero aquí el pasador no puede salir de la ranura. La barra se mueve a la misma velocidad todo el tiempo y solo da la vuelta en cada extremo. La lectura de la velocidad se queda igual, y solo cambia su signo.",
    "La forma es el mismo corazón de una leva sencilla, con la ranura cortada por su centro. Prueba Pequeño, Mediano y Grande. Un corazón más grande da un empuje más largo, así que la barra va más rápido con el mismo giro."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El pasador, la barra, las guías, la placa trasera y el eje son inventados, y también la profundidad de la ranura. La ranura tiene una forma tal que el centro del pasador se mueve exactamente en línea recta y a velocidad constante. La elección del tamaño del corazón se añadió para mostrar cómo cambia el empuje.",
  text: "Esta es una leva en forma de corazón, parecida a la 96, salvo que tiene ranura."
});
