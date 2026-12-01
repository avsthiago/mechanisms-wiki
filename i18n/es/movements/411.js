M507.tr(411, {
  title: "Nivel con registro automático",
  lede: "Un topógrafo empuja este carro por el terreno, y dibuja un registro de cada pendiente en un rollo de papel. Un péndulo colgante se mantiene vertical mientras el carro se inclina, y el lápiz que lleva se mueve a lo ancho del papel.",
  alt: "Un carro con una rueda de radios en cada extremo y un alto armazón arqueado entre ellas, sobre un terreno con colinas. Un tambor de papel rayado atraviesa el centro, y lo hace girar un tornillo con un engranaje desde la rueda izquierda. Un péndulo cuelga de lo alto del arco con un lápiz que presiona el tambor.",
  parts: {
    frame: { name: "Carro", note: "El armazón arqueado y el mango. Las dos ruedas están en las esquinas de un triángulo, así que el carro se inclina exactamente lo mismo que el terreno entre ellas." },
    wheels: { name: "Ruedas", note: "Una rueda en cada extremo. Cada rueda da una vuelta en la distancia que hay entre las dos ruedas." },
    gear: { name: "Tornillo y engranaje", note: "Un tornillo del eje izquierdo hace girar un engranaje del eje del tambor. Cada vuelta de la rueda avanza el engranaje un diente, así que el tambor gira despacio." },
    drum: { name: "Tambor de papel", note: "Lleva papel rayado. Gira al moverse el carro, así que el papel se mueve bajo el lápiz." },
    pend: { name: "Péndulo", note: "Cuelga de lo alto del arco y apunta siempre hacia abajo. Fíjate en la punta roja del lápiz que lleva." }
  },
  controls: { g: { label: "Terreno", options: { level: "Llano", gentle: "Suave", hilly: "Con colinas" } } },
  readouts: { s: "Pendiente", t: "Recorrido" },
  speed: { label: "Velocidad de la rueda" },
  values: { " turns": " vueltas" },
  how: [
    "El carro rueda por el terreno y se inclina arriba y abajo con él. El péndulo cuelga de lo alto del arco y sigue apuntando hacia abajo. Así, cuando el carro se inclina, el lápiz del péndulo se desliza por el tambor, hacia la izquierda en las subidas y hacia la derecha en las bajadas.",
    "El tambor lo hace girar la rueda izquierda, así que el papel avanza al moverse el carro. La línea del lápiz se desplaza a lo ancho del tambor tanto como inclinado sea el terreno. A lo largo del tambor, sigue el ritmo de la distancia recorrida. La línea del papel es un registro de la pendiente en cada punto del camino.",
    "Prueba Llano, luego Suave, luego Con colinas. En terreno llano el lápiz se queda en la línea del centro. En terreno con colinas la línea se aleja más en los tramos empinados."
  ],
  note: "Este modelo está reconstruido a partir de la descripción y el dibujo de Brown. El tornillo y el engranaje que hacen girar el tambor, los soportes que lo sujetan, los tamaños y la forma del terreno son inventados. El péndulo se muestra colgando quieto; uno real se balancearía un poco después de cada bache. El tambor de Brown también puede deslizarse hacia un lado para empezar una tira de papel nueva; aquí la línea antigua simplemente se borra tras cada vuelta del tambor.",
  text: "Nivel con registro automático para topógrafos. Consiste en un carruaje cuya forma se rige por un triángulo isósceles de base horizontal. La circunferencia de cada rueda es igual a la base del triángulo. Un péndulo, cuando el instrumento está en terreno llano, biseca la base, y cuando está en una pendiente gravita a derecha o izquierda del centro según corresponda. Un tambor, movido por engranajes desde una de las ruedas del carruaje, lleva papel rayado por secciones, sobre el cual el lápiz del péndulo traza un perfil correspondiente al del terreno recorrido. El tambor puede desplazarse en vertical para ajustarse a cualquier escala dada, y en horizontal, para evitar retirar el papel ya lleno."
});
