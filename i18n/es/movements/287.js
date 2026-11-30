M507.tr(287, {
  title: "Regulador de resortes",
  lede: "Dos bolas están fijadas en el centro de dos resortes de acero curvados que giran con un husillo. Al subir la velocidad, las bolas tiran de los resortes hacia fuera. Los resortes se acortan de extremo a extremo, así que levantan un manguito que puede accionar la válvula de vapor de la máquina.",
  alt: "Un husillo vertical con un collar cerca de la parte alta y un manguito deslizante cerca de la parte baja. Dos resortes planos se curvan hacia fuera entre el collar y el manguito, como los lados de un barril. Una bola aplastada está en el centro de cada resorte. Un anillo en una ranura del manguito mueve una palanca sobre un soporte.",
  parts: {
    drive: { name: "Husillo y collar superior", note: "La máquina hace girar el husillo. El collar superior está fijado a él y sujeta los extremos de arriba de los resortes." },
    springs: { name: "Resortes", note: "Tiras planas de acero, curvadas hacia fuera. Se doblan más cuando las bolas tiran y vuelven a su forma cuando el tirón disminuye." },
    balls: { name: "Bolas", note: "Fijadas al centro de cada resorte. Fíjate en cómo salen hacia fuera y hacia arriba cuando sube la velocidad." },
    sleeve: { name: "Manguito deslizante", note: "Se desliza arriba y abajo por el husillo y sujeta los extremos de abajo de los resortes. Gira con ellos." },
    lever: { name: "Anillo y palanca", note: "El anillo está en la ranura del manguito y no gira. Mueve la palanca, que iría a la válvula de vapor." }
  },
  controls: { k: { label: "Resortes", options: { soft: "Blandos", mid: "Medios", stiff: "Duros" } } },
  speed: { label: "Velocidad de la máquina", unit: " rpm" },
  readouts: { out: "Bolas hacia fuera", lift: "Manguito arriba" },
  how: [
    "La máquina hace girar el husillo. Los resortes y las bolas giran con él. Las cosas que giran intentan salir despedidas hacia fuera, así que las bolas apartan del husillo el centro de cada resorte.",
    "Un resorte no puede alargarse. Así que cuando su centro se curva más hacia fuera, sus dos extremos tienen que acercarse. El extremo de arriba está fijo, así que el manguito de abajo sube. Cuando la máquina se frena, los resortes se enderezan y empujan el manguito hacia abajo. El anillo y la palanca pasan este movimiento de subida y bajada a la válvula de vapor.",
    "Sube y baja el control de velocidad y fíjate en las bolas y el manguito. Luego prueba resortes blandos. Dejan que las bolas salgan despedidas a menor velocidad. Los resortes duros las sujetan hasta que la máquina va más deprisa."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra dos resortes, así que aquí hay dos. El suelo, el cojinete, el anillo, la palanca y su soporte son inventados. Cada resorte está dibujado como media onda cuya longitud nunca cambia. Su rigidez se calcula como si solo se doblara, lo que basta para pequeños cambios de su curvatura. Los pesos de la bola y del manguito, la fuerza de los resortes y el roce que calma el movimiento se eligieron para que se vea bien. Unos topes impiden que los resortes se enderecen del todo o se curven demasiado.",
  values: {},
  text: "Regulador de Pickering. Las bolas están unidas a resortes, cada uno de los cuales tiene su extremo superior unido a un collar fijo en el husillo, y el inferior a un collar del manguito deslizante. Los resortes ceden en la debida medida a la fuerza centrífuga de las bolas y suben el manguito; y al disminuir la fuerza centrífuga, acercan las bolas al husillo y bajan el manguito."
});
