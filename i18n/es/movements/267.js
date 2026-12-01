M507.tr(267, {
  title: "Polea de fricción con brazos excéntricos",
  lede: "Un borde de polea que mueve su eje en un solo sentido. Girado en un sentido, cuatro brazos de su interior se atascan contra el borde y el eje gira con él. Girado en el otro sentido, los brazos resbalan y el eje se queda quieto.",
  alt: "Un borde ancho visto de frente, con un cubo cuadrado en el centro sobre el eje. De cada esquina del cubo sale un brazo curvo cuyo extremo ancho descansa en el interior del borde. Unos resortes pequeños empujan los brazos hacia fuera. Una flecha sobre la parte superior derecha del borde apunta en el sentido de las agujas del reloj.",
  parts: {
    rim: { name: "Borde", note: "El borde de la polea. Gira suelto sobre el eje y siempre es movido." },
    hub: { name: "Cubo y eje", note: "Fijo al eje. Solo gira cuando los brazos agarran el borde." },
    arms: { name: "Brazos", note: "Cada uno gira sobre un pasador en una esquina del cubo. Su extremo curvo tiene una forma tal que, al girar el brazo hacia delante, se aprieta más contra el borde." },
    springs: { name: "Resortes", note: "Pequeños resortes que mantienen el extremo de cada brazo ligeramente apretado contra el borde." }
  },
  controls: { dir: { label: "El borde gira", options: { against: "Contra la flecha", with: "Con la flecha" } } },
  readouts: { rim: "Borde", shaft: "Eje", arms: "Brazos" },
  viewLabels: { "3d": "Frente", side: "Lado", top: "3D" },
  how: [
    "El borde gira suelto sobre el eje. El cubo está fijo al eje. Cuatro brazos cuelgan de pasadores en las esquinas del cubo, y unos resortes presionan sus extremos curvos contra el interior del borde.",
    "Cada brazo está inclinado un poco hacia atrás respecto a la posición recta hacia fuera. Cuando el borde gira contra la flecha, arrastra el extremo del brazo hacia delante. Eso intenta enderezar más el brazo, y para eso haría falta más espacio del que hay. Así el brazo se atasca con fuerza y el borde arrastra consigo el cubo y el eje. Cuando el borde gira con la flecha, arrastra el extremo del brazo hacia atrás. Eso solo inclina más el brazo, así que no puede atascarse. El borde resbala y el eje se queda quieto.",
    "Prueba contra la flecha, luego con la flecha, y fíjate en la lectura del Eje. Los brazos agarran en un sentido y resbalan en el otro, así que el eje solo gira en un sentido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las formas de los brazos y del cubo siguen el dibujo de forma aproximada. Los extremos de trabajo de los brazos tienen una forma tal que se inclinan hacia atrás respecto al borde el mismo ángulo pequeño en cualquier punto donde lo toquen, que es menor que el ángulo en que resbalarían. Los resortes, el alma detrás del borde, el cojinete y la base son inventados. Cuando los brazos resbalan, se supone que una carga en el eje lo mantiene quieto.",
  values: { "Gripping": "Agarrando", "Slipping": "Resbalando" },
  text: "Polea de fricción. Cuando el borde gira en sentido contrario a la flecha, da movimiento al eje por medio de los brazos excéntricos articulados; pero cuando gira en el sentido de la flecha, los brazos giran sobre sus pivotes y el eje queda en reposo. Los brazos son mantenidos contra el borde por resortes."
});
