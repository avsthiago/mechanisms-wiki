M507.tr(285, {
  title: "Contrapunto de un torno",
  lede: "Esta es la cabeza deslizante de un torno. Gira el volante y dentro de ella gira un tornillo. El tornillo empuja el husillo, con su punta en forma de cono, hacia dentro o hacia fuera. La punta sujeta el extremo de la pieza que se está tornando.",
  alt: "El contrapunto de un torno, cortado para verlo por dentro. Un volante a la derecha hace girar un tornillo largo. El tornillo corre dentro de un husillo hueco con una punta cónica en su extremo izquierdo.",
  parts: {
    wheel: { name: "Volante de mano", note: "Lo giras por su manilla. Está fijado al tornillo, así que el tornillo gira con él." },
    screw: { name: "Tornillo", note: "Un tornillo largo que gira sobre el sitio y no puede deslizarse. Su rosca tira de la tuerca que hay dentro del husillo." },
    spindle: { name: "Husillo", note: "Un tubo hueco con una tuerca en su extremo interior. No puede girar, así que la tuerca lo hace deslizarse por el tornillo." },
    centre: { name: "Punta", note: "El cono del extremo del husillo. Sujeta la pieza. Fíjate en cómo sale y entra." }
  },
  controls: { dir: { label: "Gira el volante para", options: { out: "Sacar", in: "Meter" } } },
  speed: { label: "Velocidad del volante", unit: " rpm" },
  closed: "Fundición",
  readouts: { t: "Vueltas dadas", s: "Punta fuera" },
  how: [
    "El volante está fijado a un tornillo. El tornillo puede girar, pero no puede deslizarse. El husillo es un tubo hueco con una tuerca en su extremo interior, y la tuerca agarra la rosca del tornillo.",
    "El husillo está sujeto de modo que no pueda girar. Así que cuando el tornillo gira, la tuerca tiene que deslizarse por él, y todo el husillo se desliza también. Una vuelta del volante mueve el husillo solo un trecho pequeño y fijo. Por eso puedes colocar la punta con mucha exactitud.",
    "Elige sacar y fíjate en cómo se mueve hacia fuera la punta roja. Luego elige meter. El husillo se detiene en cada extremo de su recorrido, así que el volante también se detiene. Elige Cerrado para ver el contrapunto como se ve desde fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La mitad delantera de la fundición está cortada para que veas el interior, como en la imagen. La abrazadera de arriba y el perno de la abrazadera de abajo están dibujados, pero no se mueven. La bancada, la manera de impedir que el husillo gire, los radios del volante y todos los tamaños son inventados.",
  values: { " turns": " vueltas" },
  text: "El cabezal móvil de un torno de tornear. Al girar el volante hacia la derecha, se comunica movimiento al tornillo, que produce un movimiento rectilíneo del husillo en cuyo extremo está fijada la punta."
});
