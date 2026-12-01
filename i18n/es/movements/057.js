M507.tr(57, {
  title: "Correas que mueven dos engranajes y un piñón errante",
  lede: "Una polea pequeña mueve dos correas. Estas hacen girar un anillo grande y un engranaje que está dentro de él en sentidos opuestos. Un engranaje pequeño entre ellos gira sobre sí mismo y también recorre el centro, así que una polea que gira da tres movimientos distintos.",
  alt: "Una polea pequeña, arriba. Una correa va de ella alrededor del exterior de un anillo grande con dientes por dentro. Una segunda correa se cruza y baja hasta una polea de un engranaje en el medio del anillo. Un engranaje rojo pequeño, abajo, engrana con los dos y lo sujeta un brazo que oscila alrededor del centro.",
  parts: {
    drive: { name: "Polea motriz", note: "La polea pequeña de arriba. Las dos correas pasan por ella, así que mueve todo lo demás." },
    ring: { name: "Anillo", note: "Un anillo grande con dientes por dentro. La correa simple rodea su borde exterior, así que gira en el mismo sentido que la polea motriz. Fíjate en su franja oscura." },
    pinion: { name: "Piñón", note: "Un engranaje pequeño, llamado piñón, atrapado entre el anillo y el engranaje interior. Fíjate cómo gira sobre su pasador y a la vez recorre el centro." },
    inner: { name: "Engranaje interior", note: "Un engranaje en el medio del anillo, con una polea fija en su cara delantera. La correa cruzada lo hace girar en sentido contrario al anillo." },
    arm: { name: "Brazo oscilante", note: "Sujeta el pasador del piñón. Oscila libre alrededor del mismo centro que el anillo, así que el piñón puede dar la vuelta." },
    belt: { name: "Correas", note: "Dos correas planas de cuero. La que rodea el anillo es abierta. La que va al engranaje interior se cruza, así que hace girar su polea en sentido contrario. Fíjate en las marcas rojas." }
  },
  controls: { sun: { label: "Polea del engranaje interior", presets: { 40: "Pequeña", 91: "El brazo se queda quieto", 130: "Grande" } } },
  readouts: { ring: "Anillo", sun: "Engranaje interior", arm: "Brazo del piñón" },
  how: [
    "La polea de arriba gira y las dos correas se mueven. La correa simple hace girar el anillo en el mismo sentido que la polea de arriba. La correa cruzada hace girar el engranaje interior en sentido contrario. El piñón rojo está entre ellos, con los dientes en los dos.",
    "El anillo empuja el piñón hacia un lado y el engranaje interior lo empuja hacia el otro. Si un empujón es más fuerte, el brazo del piñón se lleva consigo. Así el piñón gira sobre su pasador y también vaga alrededor del centro.",
    "Prueba la polea pequeña, luego El brazo se queda quieto, luego la polea grande. Una polea más grande hace girar el engranaje interior más despacio. Mira cómo el brazo se detiene y luego avanza poco a poco en el mismo sentido que el anillo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra cómo se sujetan las piezas. La placa, los postes, los radios detrás del anillo y el brazo que lleva el piñón son inventados, igual que los tamaños y el número de dientes. La elección del tamaño de la polea del engranaje interior se añadió para mostrar cómo dirige el brazo.",
  values: {},
  text: "La polea pequeña de arriba, que es la motriz, hace que el engranaje grande de dentado interior y el engranaje concéntrico de su interior sean movidos por las correas en sentidos opuestos, y a la vez transmitan movimiento al piñón intermedio de abajo, tanto alrededor de su propio centro como alrededor del centro común de los dos engranajes concéntricos."
});
