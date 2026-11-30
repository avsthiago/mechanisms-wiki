M507.tr(450, {
  title: "Bomba impelente",
  lede: "Una bomba que empuja el agua hacia fuera en lugar de levantarla. El pistón es macizo, así que aspira agua al subir y la aprieta hacia fuera al bajar. Puede mandar el agua por un tubo tan alto como seas capaz de empujar.",
  alt: "Una bomba cortada por la mitad. Un pistón macizo se desliza en un tubo abierto por arriba, movido por una palanca con un eslabón corto que se balancea. Una charnela cubre el agujero del fondo. Un conducto lateral sale del fondo del tubo, va a la izquierda y arriba hasta una válvula de tapa, y sigue por un tubo alto. Puntos azules muestran el agua.",
  parts: {
    handle: { name: "Palanca y varilla", note: "La palanca cuelga de un eslabón corto que se balancea a la izquierda, para que la varilla pueda ir recta hacia arriba y hacia abajo." },
    piston: { name: "Pistón", note: "Macizo, con una banda de cuero alrededor. No puede pasar agua por él." },
    valves: { name: "Válvulas", note: "Una charnela en el fondo deja entrar el agua. Una tapa bajo la cúpula la deja salir. Fíjate en las marcas rojas: nunca se abren a la vez." },
    body: { name: "Cuerpo de la bomba", note: "El tubo por el que se desliza el pistón, el tubo del pozo de abajo y el conducto hacia el tubo alto de salida." }
  },
  speed: { label: "Golpes", unit: " por min" },
  readouts: { q: "Bombeado", s: "Golpe" },
  closed: "Bomba",
  how: [
    "Fíjate en el pistón mientras sube. Deja un espacio vacío debajo, y el agua del pozo sube empujada por la charnela del fondo para llenarlo. La tapa bajo la cúpula sigue cerrada, así que nada baja por el tubo de salida.",
    "Ahora el pistón baja. La charnela del fondo se cierra de golpe, así que el agua no puede volver al pozo. Solo tiene una salida: por el conducto, hacia arriba pasando la tapa y al tubo alto. El agua solo sale en este golpe, a chorros.",
    "Cuanto más fuerte empujas, más alto puede llegar el agua. Prueba una velocidad lenta, luego una rápida, y mira los chorros arriba del tubo. Elige Cerrado para ver la bomba como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que es un corte. La mitad delantera de la bomba está quitada para que veas dentro. El conducto desde el tubo hasta la cúpula se dibuja como un solo tubo sencillo. Las medidas, la forma de las válvulas y el tamaño inventado que se usa para los litros no son del libro. El tubo de salida está cortado, y el modelo empieza con la bomba ya llena de agua.",
  values: { "Up": "Subiendo", "Down": "Bajando", "Stopped": "Parada" },
  text: "Bomba impelente ordinaria, con dos válvulas. El cilindro está sobre el agua y lleva un pistón macizo; una válvula cierra el tubo de salida, y la otra cierra el tubo de aspiración. Cuando el pistón sube, la válvula de aspiración está abierta, y el agua entra a toda prisa en el cilindro, estando cerrada la válvula de salida. Al bajar el pistón, la válvula de aspiración se cierra, y el agua es forzada a subir por la válvula de salida hasta cualquier distancia o elevación."
});
