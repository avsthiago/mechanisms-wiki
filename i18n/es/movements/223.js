M507.tr(223, {
  title: "Sectores en planos distintos",
  lede: "El eje de arriba lleva dos sectores dentados, trozos de engranajes de distinto tamaño, uno delante del otro. Cada uno mueve un sector igual en el eje de abajo. El eje de arriba gira a velocidad constante, pero el de abajo gira rápido durante parte de cada vuelta y despacio durante el resto.",
  alt: "Dos ejes, uno sobre el otro, salen de una placa vertical. Cada uno lleva dos trozos de engranaje con dientes, uno justo delante del otro. En el eje de arriba, un cuarto grande está delante y un trozo menor de tres cuartos, detrás. En el eje de abajo, una mitad pequeña está delante y una mitad más grande, detrás. Una franja roja marca el trozo pequeño de delante del eje de abajo.",
  parts: {
    drive: { name: "Sectores de arriba", note: "Dos trozos de engranaje en el eje motriz. El de delante es grande, pero solo un cuarto de círculo. El de atrás es menor y cubre los otros tres cuartos." },
    driven: { name: "Sectores de abajo", note: "Dos trozos en el eje movido, cada uno en el mismo plano que un trozo de arriba. El de delante es pequeño y el de atrás es grande." },
    stripe: { name: "Marca roja", note: "Marca el trozo pequeño de delante del eje de abajo. Mira cómo corre y luego se arrastra." }
  },
  readouts: { in: "Motriz", out: "Movido" },
  how: [
    "El eje de arriba gira a velocidad constante. En cada vuelta, su trozo de delante y su trozo de atrás se turnan para mover. Solo un par de trozos engrana a la vez, porque los dos pares están en planos distintos.",
    "Durante un cuarto de vuelta, el trozo grande de delante mueve al trozo pequeño de delante. Un engranaje grande que mueve a uno pequeño lo hace ir rápido, así que el eje de abajo da media vuelta en ese cuarto. Durante los otros tres cuartos, el trozo pequeño de atrás mueve al trozo grande de atrás. Eso es trabajo lento, y el eje de abajo da solo la otra media vuelta.",
    "Mira cómo la lectura de Movido salta entre rápido y lento. La marca roja se apresura en su media vuelta y luego se arrastra en la otra mitad. El eje de arriba nunca cambia de velocidad."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibuja los trozos en cuartos y partes de cuartos; aquí cada eje tiene solo dos trozos, uno en cada plano, con tamaños que reparten una vuelta entera. La placa, la base, los tamaños y el número de dientes están inventados. Donde un par pasa el movimiento al otro, los dientes reales necesitarían una forma cuidadosa para pasar el impulso con suavidad.",
  values: {},
  text: "Una disposición para obtener movimiento circular variable. Los sectores están dispuestos en planos distintos, y la velocidad relativa cambia según los diámetros respectivos de los sectores."
});
