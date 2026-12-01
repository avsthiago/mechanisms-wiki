M507.tr(220, {
  title: "Manivelas desplazadas con ranura",
  lede: "Dos ejes están uno al lado del otro, no en línea. Una clavija de una manivela se desliza arriba y abajo por una ranura de la otra. El primer eje gira a velocidad constante, pero el segundo acelera y frena.",
  alt: "Dos ejes paralelos desplazados lateralmente uno del otro. Una manivela corta en el eje cercano lleva una clavija que está en la ranura larga de una segunda manivela en el eje lejano.",
  parts: {
    drive: { name: "Manivela motriz", note: "Gira a velocidad constante y lleva la clavija en un círculo." },
    driven: { name: "Manivela con ranura", note: "Tiene una ranura larga. La clavija la empuja y gira más rápido y más despacio en cada vuelta." },
    pin: { name: "Muñequilla", note: "Está fija a la manivela motriz y se desliza libremente por la ranura. Fíjate en lo lejos que está del segundo eje." }
  },
  controls: { gap: { label: "Distancia entre los ejes", unit: " mm", presets: { 0: "Ninguna", 14: "Pequeña", 28: "Media", 40: "Grande" } } },
  readouts: { in: "Motriz", out: "Movida", reach: "Alcance de la clavija" },
  how: [
    "Fíjate en la clavija roja. La manivela motriz la lleva en un círculo. La clavija está en la ranura de la segunda manivela, así que la empuja y la hace girar con ella.",
    "Mientras la clavija gira, se desliza por la ranura. Cerca del segundo eje solo tiene una palanca corta, y la segunda manivela gira rápido. Lejos del eje la palanca es larga y la manivela gira despacio. Así el segundo eje acelera y frena en cada vuelta, mientras el primero se mantiene constante.",
    "Prueba el control de la distancia. Sin distancia, los ejes están en línea y los dos giran a la misma velocidad. Luego prueba una distancia grande y mira cómo oscila la lectura de Movida."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibuja los ejes en el aire, así que no hay cojinetes dibujados. Las dos manivelas están en capas planas vecinas y la clavija es lo bastante larga para atravesar la ranura. Todos los tamaños están inventados. Brown muestra una distancia fija, y el control deslizante se añadió.",
  values: {},
  text: "Los dos ejes con manivela son paralelos en dirección, pero no están alineados entre sí. La revolución de cualquiera de ellos comunicará movimiento al otro con una velocidad variable, porque la muñequilla de una manivela que trabaja en la ranura de la otra cambia continuamente su distancia al eje de esta última."
});
