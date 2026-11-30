M507.tr(178, {
  title: "Velocidad variable para una herramienta mortajadora",
  lede: "Una manivela gira a velocidad constante, pero su bloque deslizante está sujeto por una ranura redonda que queda a un lado del eje. Al girar la manivela, se hace más larga y más corta. La corredera de la herramienta se mueve despacio mientras corta y rápido al volver, así que se pierde poco tiempo.",
  alt: "Una placa redonda grande con una ranura circular. Una manivela larga con ranura se levanta desde un eje cerca del fondo de la ranura. Un bloque rojo se desliza en la ranura de la manivela y en la ranura circular. Una biela va desde el extremo de la manivela hasta una corredera de herramienta en el extremo izquierdo, que se mueve entre dos rieles.",
  parts: {
    crank: { name: "Manivela con ranura", note: "Una barra larga con una ranura a lo largo. Está fija al eje y gira a velocidad constante. Es la única pieza que se mueve por sí sola." },
    block: { name: "Bloque deslizante", note: "El bloque rojo está a la vez en la ranura de la manivela y en la ranura redonda. Fíjate en cuánto se aleja del eje mientras da la vuelta." },
    slot: { name: "Ranura circular", note: "Una ranura redonda en la placa fija. Su centro está a un lado del eje, así que el bloque está cerca del eje en un lado y lejos en el otro." },
    rod: { name: "Biela", note: "Una barra larga. Un extremo está unido con una clavija al extremo de la barra deslizante de la manivela. El otro extremo tira de la corredera de la herramienta." },
    slide: { name: "Corredera de la herramienta", note: "Un carro que se mueve en línea recta entre dos rieles. Lleva la herramienta de corte." }
  },
  controls: { e: { label: "Desplazamiento de la ranura", presets: { 0: "Ninguno", 21: "Pequeño", 42: "Grande" } } },
  readouts: { x: "Corredera", s: "Carrera" },
  how: [
    "La manivela gira a velocidad constante. Un bloque rojo va en la ranura de la manivela. El bloque también está sujeto en una ranura redonda de la placa fija. La ranura no está centrada en el eje.",
    "Cerca del fondo de la ranura el bloque está cerca del eje, así que la manivela es corta ahí y la biela se mueve despacio. Esta es la carrera de corte. En el lado lejano el bloque está lejos del eje, así que la manivela es larga y la biela se mueve rápido. Este es el retorno. La manivela en sí nunca cambia de velocidad.",
    "Pon el desplazamiento en Ninguno y el bloque se queda siempre a la misma distancia del eje. Luego prueba Pequeño y Grande. Mira la lectura de la carrera y cómo la corredera de la herramienta acelera y frena."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra la manivela con ranura, la ranura redonda y el comienzo de una biela. La placa trasera, los rieles, la corredera de la herramienta, la cuchilla de corte, la longitud de la biela y la base son inventados. La barra deslizante que lleva la clavija de la biela se dibuja a lo largo de la ranura de la manivela. El control de desplazamiento se añadió para comparar.",
  values: { "Cutting": "Cortando", "Returning": "Volviendo" },
  text: "Dispositivo para variar la velocidad de la corredera que lleva la herramienta de corte en máquinas mortajadoras y cepilladoras, etc. El eje motor trabaja a través de una abertura en un disco fijo, en el que hay una ranura circular. En el extremo de dicho eje hay una manivela con ranura. Una corredera encaja en la ranura de la manivela y en la ranura circular; y al extremo exterior de esa corredera está unida la biela que mueve la corredera que lleva la herramienta de corte. Cuando gira el eje motor, la manivela es arrastrada, y la corredera que lleva el extremo de la biela es guiada por la ranura circular, que está colocada excéntricamente respecto al eje; por tanto, a medida que la corredera se acerca al fondo, se acorta la longitud de la manivela y disminuye la velocidad de la biela."
});
