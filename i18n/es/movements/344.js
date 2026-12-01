M507.tr(344, {
  title: "Máquina oscilante",
  lede: "El vapor empuja un pistón de un lado a otro dentro de un cilindro, y una manivela convierte ese empuje en un giro. Aquí el cilindro está sujeto por su parte media sobre dos clavijas, así que puede oscilar. El vástago del pistón puede unirse entonces directamente a la manivela, sin corredera que lo guíe.",
  alt: "Un cilindro de vapor, abierto para mostrar el pistón, sujeto por su parte media sobre clavijas. Una varilla sube desde el pistón hasta el pasador de una manivela arriba, y el cilindro oscila mientras gira la manivela.",
  parts: {
    cyl: { name: "Cilindro", note: "Abierto por delante para que veas el interior. Se apoya en dos clavijas en su parte media y oscila de lado a lado." },
    piston: { name: "Pistón y vástago", note: "El pistón se desliza dentro del cilindro. Su vástago sube recto hasta la manivela." },
    crank: { name: "Manivela", note: "Un brazo fijo a un eje que gira. Convierte el empuje de ida y vuelta del pistón en un giro." },
    pin: { name: "Muñequilla", note: "Donde el vástago se une a la manivela. Fíjate en cómo recorre un círculo." }
  },
  controls: { arm: { label: "Brazo de la manivela", presets: { 20: "Corto", 30: "Medio", 42: "Largo" } } },
  readouts: { sw: "Oscilación", tr: "Recorrido del pistón" },
  closed: "Cilindro",
  how: [
    "Mira el cilindro. No se queda quieto. Oscila un poco hacia un lado y luego hacia el otro, una vez por cada vuelta de la manivela. Las clavijas de su parte media son el pivote.",
    "El vástago es parte del pistón y está unido a la muñequilla. La muñequilla da vueltas en círculo, así que el vástago siempre apunta hacia ella. El cilindro tiene que girar para seguirla. Como gira con el vástago, nada empuja el pistón hacia un lado y no hace falta guía.",
    "Prueba un brazo de manivela corto, luego uno largo. El brazo largo hace que el pistón recorra más camino y que el cilindro oscile más. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La mitad delantera del cilindro está cortada para que se vea el pistón. Las dos vigas fijas, las clavijas, el eje y todos los tamaños son inventados. Se quitaron las tuberías de vapor y las válvulas.",
  text: "Máquina oscilante. El cilindro tiene muñones en la parte media de su longitud que trabajan en cojinetes fijos, y el vástago del pistón está conectado directamente con la manivela, y no se usan guías."
});
