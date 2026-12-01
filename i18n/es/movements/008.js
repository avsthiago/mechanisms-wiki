M507.tr(8, {
  title: "Poleas escalonadas de velocidad",
  lede: "Dos poleas escalonadas están unidas por una correa. Si pasas la correa a otro par de escalones, cambia la velocidad del eje de abajo. Un torno la usa para girar despacio en trabajos grandes y duros, y rápido en los pequeños.",
  alt: "Dos poleas escalonadas en ejes horizontales, una sobre la otra, cada una con una pila de tres escalones. Las pilas están orientadas en sentidos opuestos. Una correa plana va entre un par de escalones que se corresponden.",
  parts: {
    drive: { name: "Polea de arriba", note: "Tres escalones en un eje, movido por un motor a velocidad constante. Tira de la correa. Fíjate en su franja oscura." },
    driven: { name: "Polea de abajo", note: "Tres escalones orientados al revés, en el eje que mueve el torno. Su velocidad depende de en qué escalones esté la correa." },
    belt: { name: "Correa", note: "Un aro plano de cuero. Sirve para todos los pares de escalones sin hacerla más larga ni más corta. Fíjate en la marca roja mientras da vueltas." }
  },
  controls: { step: { label: "Correa en", options: { "2": "Lenta", "1": "Media", "0": "Rápida" } } },
  readouts: { in: "Arriba", out: "Abajo" },
  how: [
    "La polea de arriba gira a velocidad constante y tira de la correa. La correa hace girar la polea de abajo. Cada polea es una pila de tres escalones. Las pilas están orientadas al revés, así que un escalón grande siempre queda frente a uno pequeño.",
    "La correa recorre la misma distancia en las dos poleas. Por eso un escalón pequeño debe dar más vueltas que uno grande. En Rápida, la correa va de un escalón grande arriba a uno pequeño abajo, y la polea de abajo gira más rápido. En Lenta es al revés.",
    "Una sola correa debe servir para todos los pares de escalones. Grande más pequeño no basta del todo: cuando los dos escalones se diferencian mucho, la correa necesita un poco más. Por eso los escalones pequeños se hacen algo más pequeños. Prueba Lenta, Media y Rápida. La misma correa sirve para cada par sin quedar floja."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y la descripción de Brown. Los tamaños, el número de escalones y el armazón son inventados. Brown no dice qué polea mueve; aquí lo hace la de arriba. Los escalones de abajo se calcularon con el largo exacto de una correa abierta, así que la misma correa sirve para los tres pares. En un taller de verdad la correa se mueve a mano con la máquina parada. Aquí se desliza mientras gira, para que puedas seguirla.",
  text: "Poleas de velocidad usadas en tornos y otras herramientas mecánicas, para variar la velocidad según el trabajo que se realiza."
});
