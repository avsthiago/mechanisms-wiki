M507.tr(28, {
  title: "Ruedas de cepillo",
  lede: "Un disco plano gira en un eje vertical. Una rueda pequeña se apoya en su cara y gira por rozamiento. Si deslizas la rueda pequeña más cerca del borde, gira más rápido, sin parar la máquina.",
  alt: "Un disco plano y ancho en un eje vertical, recubierto de goma oscura. Encima, un eje horizontal entre dos soportes lleva una rueda pequeña que se apoya en la cara del disco y puede deslizarse por el eje.",
  parts: {
    disc: { name: "Disco", note: "Una rueda plana y ancha en un eje vertical. Es la que mueve. Su cara de arriba está recubierta de goma para que agarre mejor." },
    wheel: { name: "Rueda pequeña", note: "Se apoya en el disco y gira por rozamiento. Puede deslizarse por su eje. Fíjate en la marca roja para ver a qué velocidad gira." },
    shaft: { name: "Eje conducido", note: "El eje horizontal que mueve la rueda pequeña. Una tira larga y fina en él, llamada chaveta, encaja en una ranura de la rueda. La rueda puede deslizarse pero no puede girar por su cuenta." }
  },
  controls: { d: { label: "Lugar de la rueda pequeña", unit: "% hacia el borde", presets: { "15": "Cerca del centro", "45": "En el medio", "85": "Cerca del borde", "-45": "Al otro lado" } } },
  readouts: { disc: "Disco", wheel: "Rueda pequeña" },
  how: [
    "El disco gira y la rueda pequeña gira con él, porque las dos se rozan. Nada más las une. La goma de la cara del disco ayuda a que agarre.",
    "Un punto cerca del borde del disco recorre un camino largo en cada vuelta. Un punto cerca del centro casi no se mueve. El borde de la rueda pequeña debe seguir a la parte del disco en la que está. Por eso cerca del borde gira rápido, y cerca del centro casi no gira.",
    "Prueba a mover la rueda pequeña desde cerca del centro hasta cerca del borde mientras funciona. Luego deslízala más allá del centro, al otro lado, y mira cómo gira en sentido contrario."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo el disco, su eje y la rueda pequeña. Los soportes, el cojinete de pivote, la base y la chaveta del eje son inventados, igual que todos los tamaños. Una transmisión por fricción de verdad resbala un poco, así que la rueda pequeña gira algo más despacio de lo mostrado.",
  text: "A veces se llaman \"ruedas de cepillo\". Las velocidades relativas pueden variarse cambiando la distancia de la rueda superior al centro de la inferior. Una mueve a la otra por fricción o adherencia, y esta puede aumentarse recubriendo la inferior con goma de la India."
});
