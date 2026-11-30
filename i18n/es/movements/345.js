M507.tr(345, {
  title: "Máquina de péndulo",
  lede: "El vapor empuja un pistón de un lado a otro dentro de un cilindro, y una manivela convierte ese empuje en un giro. Aquí el cilindro cuelga de clavijas en su extremo superior y se balancea como un péndulo. La manivela está debajo y el vástago del pistón se une directamente a ella.",
  alt: "Un cilindro de vapor, abierto para mostrar el pistón, colgado de clavijas en su extremo superior. Una varilla baja desde el pistón hasta el pasador de una manivela debajo, y el cilindro se balancea mientras gira la manivela.",
  parts: {
    cyl: { name: "Cilindro", note: "Abierto por delante para que veas el interior. Cuelga de clavijas en su extremo superior y se balancea de lado a lado." },
    piston: { name: "Pistón y vástago", note: "El pistón se desliza dentro del cilindro. Su vástago baja recto hasta la manivela." },
    crank: { name: "Manivela", note: "Un brazo fijo a un eje que gira. Convierte el empuje de ida y vuelta del pistón en un giro." },
    pin: { name: "Muñequilla", note: "Donde el vástago se une a la manivela. Fíjate en cómo recorre un círculo." }
  },
  controls: { arm: { label: "Brazo de la manivela", presets: { 18: "Corto", 28: "Medio", 38: "Largo" } } },
  readouts: { sw: "Oscilación", tr: "Recorrido del pistón" },
  closed: "Cilindro",
  how: [
    "Mira el cilindro. Cuelga de su extremo superior y se balancea un poco hacia un lado y luego hacia el otro, una vez por cada vuelta de la manivela. Se mueve como la pesa del péndulo de un reloj.",
    "El vástago es parte del pistón y está unido a la muñequilla. La muñequilla da vueltas en círculo, así que el vástago siempre apunta hacia ella. El cilindro tiene que balancearse para seguirla. Como se balancea con el vástago, nada empuja el pistón hacia un lado y no hace falta guía.",
    "Prueba un brazo de manivela corto, luego uno largo. El brazo largo hace que el pistón recorra más camino y que el cilindro se balancee más. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La mitad delantera del cilindro está cortada para que se vea el pistón. Las dos vigas fijas, las clavijas, el eje y todos los tamaños son inventados. Se quitaron las tuberías de vapor y las válvulas.",
  text: "Máquina oscilante invertida, o de péndulo. El cilindro tiene muñones en su extremo superior y se balancea como un péndulo. El cigüeñal está debajo, y el vástago del pistón está conectado directamente con la manivela."
});
