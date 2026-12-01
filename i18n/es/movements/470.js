M507.tr(470, {
  title: "Martillo de vapor",
  lede: "Un martillo pesado cuelga de un pistón dentro de un cilindro de vapor. El vapor que entra bajo el pistón levanta el martillo. Cuando se deja salir el vapor, el martillo cae sobre el hierro caliente y lo aplasta.",
  alt: "Un alto armazón de hierro sobre dos patas curvas, con un cilindro de vapor encima. Una varilla baja del cilindro hasta un pesado bloque martillo sobre un yunque. Un tubo de vapor llega por la izquierda, y una varilla larga a la derecha baja hasta una palanca de mano.",
  parts: {
    cyl: { name: "Cilindro", note: "Fijo en lo alto del armazón. Se dibuja transparente para que veas el pistón de dentro." },
    ham: { name: "Pistón y martillo", note: "El pistón, su vástago y el bloque martillo son una sola pieza. El vapor lo levanta, y su propio peso lo hace bajar." },
    valve: { name: "Válvula de corredera", note: "Un pequeño bloque en la caja de vapor, delante del cilindro. Arriba, deja entrar vapor bajo el pistón. Abajo, deja salir el vapor. Mira cómo se mueve justo antes de cada subida y de cada caída." },
    gear: { name: "Varillas de la válvula y mango", note: "El mango de abajo a la derecha acciona la válvula mediante las varillas largas. El operario lo mueve en los momentos justos." },
    work: { name: "Hierro caliente", note: "La pieza que se forja. Cada golpe la hace un poco más fina y más ancha." }
  },
  speed: false,
  controls: { lift: { label: "Altura antes de soltar el vapor", presets: { "30": "Golpecito", "55": "Media", "85": "Golpe fuerte" } } },
  readouts: { st: "Vapor", bl: "Último golpe", wk: "Hierro" },
  closed: "Cilindro",
  how: [
    "Mira la válvula roja en la parte delantera del cilindro. Cuando sube, el vapor entra con fuerza bajo el pistón. El vapor empuja más fuerte de lo que pesa el martillo, así que el martillo sube.",
    "Luego la válvula baja y el vapor escapa. Ahora nada sostiene el martillo, así que cae libremente, cada vez más rápido, como una piedra soltada. Golpea el hierro con toda la velocidad que ha ganado al bajar.",
    "Prueba un golpecito, luego un golpe fuerte. Una altura mayor da una caída más rápida y un golpe más duro. Mira cuánto más fino se queda el hierro cada vez. Elige Cerrado para ver el cilindro como es por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El cilindro se dibuja transparente, y la caja de vapor se muestra como una caja sencilla con un bloque deslizante dentro. En un martillo real un operario mueve el mango; aquí lo mueve el modelo cuando el martillo cae y cuando llega a la altura elegida. Las varillas hasta el mango, el bloque del yunque, el hierro caliente y todos los tamaños y presiones son inventados. Los puntos azules muestran el vapor: oscuros cuando es nuevo, pálidos cuando sale.",
  values: { "Coming in": "Entrando", "Going out": "Saliendo", " m/s": " m/s", "None yet": "Ninguno aún", " cm": " cm" },
  text: "Martillo de vapor. Cilindro fijo arriba y martillo unido al extremo inferior del vástago del pistón. El vapor, admitido alternativamente por debajo del pistón y dejado escapar, levanta y deja caer el martillo."
});
