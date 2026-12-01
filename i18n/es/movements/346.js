M507.tr(346, {
  title: "Máquina de mesa",
  lede: "El vapor empuja un pistón arriba y abajo dentro de un cilindro vertical que está sobre una mesa. Un bloque deslizante en lo alto del vástago se mantiene recto con guías. Dos varillas largas bajan junto al cilindro hasta unas manivelas bajo la mesa y convierten el empuje en un giro.",
  alt: "Un cilindro de vapor vertical, abierto para mostrar el pistón, sobre una mesa. Unas guías altas arriba sujetan un bloque deslizante, y dos varillas van desde el bloque hasta dos manivelas en un eje bajo la mesa.",
  parts: {
    cyl: { name: "Cilindro", note: "Abierto por delante para que veas el interior. Está fijo a la mesa y no se mueve." },
    piston: { name: "Pistón, vástago y bloque deslizante", note: "El pistón se desliza arriba y abajo. Su vástago lleva un bloque deslizante que se desliza en las guías altas de arriba." },
    rods: { name: "Bielas", note: "Dos varillas, una a cada lado del cilindro. Unen el bloque con las dos manivelas." },
    crank: { name: "Manivelas y eje", note: "Dos brazos en un mismo eje bajo la mesa. Giran juntos." },
    pin: { name: "Muñequillas", note: "Donde las varillas se unen a las manivelas. Fíjate en cómo recorren un círculo." }
  },
  controls: { arm: { label: "Brazo de la manivela", presets: { 16: "Corto", 26: "Medio", 34: "Largo" } } },
  readouts: { tr: "Recorrido del pistón", tl: "Inclinación de la biela" },
  closed: "Cilindro",
  how: [
    "Mira el bloque de arriba. Se desliza recto arriba y abajo en sus guías, y el pistón bajo él sube y baja con él. Las dos varillas largas se inclinan primero hacia un lado y luego hacia el otro.",
    "Las varillas están unidas al bloque por arriba y a las muñequillas por abajo. Las muñequillas dan vueltas en círculo y el bloque solo puede moverse arriba y abajo. Por eso las varillas tienen que inclinarse. Las guías reciben el empuje lateral de las varillas, así que el vástago del pistón se mantiene recto.",
    "Prueba un brazo de manivela corto, luego uno largo. El brazo largo hace que el pistón recorra más camino y que las varillas se inclinen más. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La mitad delantera del cilindro está cortada para que se vea el pistón. La mesa, sus patas, los dos cojinetes bajo ella, las ranuras de la tapa de la mesa para las varillas, la forma de las guías y todos los tamaños son inventados. Se quitaron las tuberías de vapor y las válvulas.",
  text: "Máquina de mesa. El cilindro está fijo sobre una base en forma de mesa. El vástago del pistón tiene una cruceta que trabaja en guías rectas ranuradas fijas sobre el cilindro, y está conectado por dos bielas laterales con dos manivelas paralelas en un eje bajo la mesa."
});
