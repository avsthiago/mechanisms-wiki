M507.tr(1, {
  title: "Poleas y correa abierta",
  lede: "Una correa pasa alrededor de dos ruedas llamadas poleas. Cuando una polea gira, la correa arrastra a la otra. Las dos giran en el mismo sentido, y los ejes pueden estar muy separados.",
  alt: "Dos poleas con radios, una sobre la otra, unidas por una correa plana que sube recta por los dos lados. La polea de abajo mueve y la de arriba la sigue.",
  parts: {
    drive: { name: "Polea motriz", note: "La polea de abajo. Un motor hace girar su eje, y ella tira de la correa." },
    driven: { name: "Polea conducida", note: "La polea de arriba. La correa la hace girar. Fíjate en su radio oscuro para ver a qué velocidad va." },
    belt: { name: "Correa", note: "Un aro plano de cuero. Se agarra a las poleas y no resbala. Fíjate en la marca roja mientras da vueltas." },
    shaft: { name: "Ejes", note: "Cada polea está fija a un eje. Los ejes giran en cojinetes del armazón de atrás." }
  },
  controls: { size: { label: "Tamaño de la polea de arriba", options: { "0.5": "La mitad", "1": "Igual", "2": "El doble" } } },
  readouts: { in: "Polea de abajo", out: "Polea de arriba" },
  how: [
    "La polea de abajo gira y tira de la correa. La correa sube por un lado y baja por el otro. Arrastra a la polea de arriba en el mismo sentido.",
    "La correa no resbala, así que los dos bordes van tan rápido como la correa. Una polea el doble de ancha debe girar a la mitad de velocidad para seguirla.",
    "Prueba la polea de arriba con la mitad de tamaño, luego con el doble. Compara cada vez su velocidad con la de la polea de abajo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los tamaños, la distancia entre los ejes y el armazón de atrás son inventados. Brown dibuja las dos poleas del mismo tamaño; los otros dos tamaños se añadieron para mostrar el cambio de velocidad. Una correa de verdad se estira y resbala un poco, así que la polea de arriba perdería algunas vueltas.",
  text: "Ilustra la transmisión de fuerza mediante poleas simples y una correa abierta. En este caso las dos poleas giran en el mismo sentido."
});
