M507.tr(352, {
  title: "Torno chino, segunda forma",
  lede: "Una cuerda se enrolla en la parte gruesa de un tambor y se desenrolla de la parte fina. Sube sobre dos poleas pequeñas y baja hasta un peso colgante. Un pequeño giro de la manivela acorta un poco la cuerda y el peso sube.",
  alt: "Un armazón alto en forma de A. Dentro, un tambor con una mitad gruesa y una mitad fina gira sobre un eje horizontal. Una cuerda sube desde cada mitad hasta una polea pequeña colgada de cada pata, y luego baja en pendiente hasta una polea pequeña que lleva un peso en forma de campana.",
  parts: {
    handle: { name: "Manivela", note: "Una barra que atraviesa la mitad gruesa del tambor. Gírala y todo el tambor gira." },
    barrel: { name: "Tambor", note: "Una mitad gruesa y una mitad fina en el mismo eje, así que giran juntas. La cuerda está enrollada en las dos." },
    rope: { name: "Cuerda", note: "Una sola cuerda. Se enrolla en la mitad gruesa y se desenrolla de la mitad fina. El resto forma un lazo que sostiene el peso." },
    pulley: { name: "Poleas", note: "Dos ruedas pequeñas colgadas del armazón y una que cuelga en el lazo. Giran cuando la cuerda corre sobre ellas." },
    weight: { name: "Peso", note: "Un peso en forma de campana colgado de la polea pequeña. Fíjate en cómo sube." }
  },
  controls: { small: { label: "Mitad fina del tambor", options: { 22: "Casi igual de gruesa", 18: "Un poco más fina", 14: "Más fina", 8: "Mucho más fina" } } },
  readouts: { t: "Manivela", h: "Subida del peso" },
  how: [
    "Gira la manivela. El tambor gira. La cuerda se enrolla en la mitad gruesa y se desenrolla de la mitad fina. La mitad gruesa recoge más cuerda de la que suelta la mitad fina, así que el lazo que sostiene el peso se acorta.",
    "Las dos partes inclinadas de la cuerda se acortan cada una la mitad de esa diferencia. Al acortarse, el peso es tirado hacia arriba, hacia las dos poleas. Cuanto más plana se vuelve la cuerda, más rápido sube el peso por cada vuelta y más fuerte tiene que tirar la cuerda.",
    "Una diferencia pequeña entre las mitades significa un acortamiento pequeño por cada vuelta. Prueba la mitad fina Casi igual de gruesa, luego Mucho más fina, y mira las vueltas que necesita la manivela para la misma subida."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los pies del armazón, la base, los postes que sujetan el eje, la manivela y todos los tamaños son inventados. La cuerda tiene una pendiente algo más empinada que en el dibujo, para que el peso tenga espacio para subir. Brown muestra dos cadenas cortas cerca del peso; aquí es una sola cuerda lisa con una polea pequeña.",
  values: { " turns": " vueltas" },
  text: "Otra disposición del torno chino ilustrado en el N.º 129 de esta tabla."
});
