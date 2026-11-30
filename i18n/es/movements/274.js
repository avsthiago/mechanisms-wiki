M507.tr(274, {
  title: "Regulador con brazos guía curvos",
  lede: "Dos bolas giran con un husillo vertical. Unas ruedecillas las llevan hacia arriba y hacia fuera por dos brazos curvos cuando sube la velocidad. La curva tiene una forma tal que las bolas se equilibran casi a una sola velocidad, así que el regulador mantiene la máquina muy cerca de esa velocidad.",
  alt: "Un husillo vertical con una barra cruzada en la parte superior. De los extremos de la barra cuelgan dos brazos curvos que bajan hacia dentro hasta un bloque del husillo, como el contorno de un corazón. Una ruedecilla se apoya en cada brazo, cerca de la parte baja. Cada rueda lleva una bola en un brazo corto y una varilla larga hasta un manguito del husillo. Un anillo bajo el manguito mueve una palanca sobre un soporte.",
  parts: {
    drive: { name: "Husillo y brazos curvos", note: "La máquina hace girar el husillo. La barra de arriba y los dos brazos curvos están fijados a él y giran con él." },
    wheels: { name: "Ruedas", note: "Pequeñas ruedas que ruedan por el borde superior de los brazos curvos. El radio oscuro muestra que ruedan." },
    balls: { name: "Bolas", note: "Cada bola cuelga de un brazo corto de una rueda. Fíjate en cómo suben por la curva cuando aumenta la velocidad." },
    rods: { name: "Varillas y manguito", note: "Las varillas largas unen las ruedas con un manguito que se desliza por el husillo. Cuando las ruedas suben, el manguito sube con ellas." },
    lever: { name: "Anillo y palanca", note: "El anillo está bajo el manguito y no gira. Levanta la palanca, que iría a la válvula de vapor." }
  },
  speed: { label: "Velocidad de la máquina", unit: " rpm" },
  readouts: { out: "Bolas hacia fuera", lift: "Manguito arriba" },
  how: [
    "La máquina hace girar el husillo, y las bolas giran con él. Las cosas que giran intentan salir despedidas hacia fuera. Aquí cada bola solo puede moverse haciendo rodar su rueda por un brazo curvo. Para ir más lejos, también tiene que subir.",
    "Los brazos son curvos como un cuenco, una forma llamada parábola. Es más empinada cuanto más lejos del centro. Esa pendiente crece justo al mismo ritmo que el empuje hacia fuera. Así, a una sola velocidad las bolas se equilibran en cualquier punto de la curva. Un poco más deprisa, y suben hasta arriba del todo. Un poco más despacio, y bajan rodando hasta el fondo. Las varillas suben el manguito con ellas, y la palanca cierra la válvula de vapor.",
    "El modelo se abre a la velocidad a la que las bolas descansan. Sube el control de velocidad un paso y mira cómo se van abriendo. Luego otro paso más. Después baja unos pasos. Un cambio mínimo de velocidad mueve el manguito todo su recorrido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El suelo, el cojinete, el anillo bajo el manguito, la palanca y su soporte son inventados. Los pesos de las bolas y del manguito, la curva y el roce que frena las bolas se eligieron para que las bolas descansen donde Brown las dibujó a la velocidad inicial. Unos topes impiden que las ruedas se salgan de la curva. El peso del manguito hace que la velocidad de equilibrio suba un poco a medida que las bolas se abren, así que es casi una sola velocidad, pero no exactamente.",
  values: {},
  text: "Un regulador de máquina. La subida y la bajada de las bolas, K, están guiadas por los brazos curvos parabólicos, B, sobre los que ruedan las ruedas antifricción, L. Las varillas, F, que unen las ruedas, L, con el manguito lo mueven arriba y abajo por el husillo, C, D."
});
