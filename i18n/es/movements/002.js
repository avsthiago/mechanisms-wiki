M507.tr(2, {
  title: "Poleas y correa cruzada",
  lede: "Dos poleas están unidas por una correa que se cruza consigo misma entre ellas. El cruce hace que la polea de arriba gire al revés que la de abajo. Es una forma sencilla de hacer que un eje gire hacia atrás.",
  alt: "Dos poleas con radios, una sobre la otra, unidas por una correa plana que se cruza consigo misma entre ellas. La polea de abajo mueve y la de arriba gira al revés.",
  parts: {
    drive: { name: "Polea motriz", note: "La polea de abajo. Un motor hace girar su eje, y ella tira de la correa." },
    driven: { name: "Polea conducida", note: "La polea de arriba. La correa la hace girar al revés. Fíjate en su radio oscuro para ver a qué velocidad va." },
    belt: { name: "Correa", note: "Un aro plano de cuero, cruzado entre las poleas. Cada mitad da media vuelta de torsión, así que siempre toca las poleas el mismo lado. Fíjate en la marca roja mientras da vueltas." },
    shaft: { name: "Ejes", note: "Cada polea está fija a un eje. Los ejes giran en cojinetes del armazón de atrás." }
  },
  controls: { size: { label: "Tamaño de la polea de arriba", options: { "0.5": "La mitad", "1": "Igual", "2": "El doble" } } },
  readouts: { in: "Polea de abajo", out: "Polea de arriba" },
  how: [
    "La correa sale de la polea de abajo por un lado y llega a la de arriba por el otro. Por eso hace girar la polea de arriba al revés. Las dos mitades de la correa se rozan donde se cruzan.",
    "La correa no resbala, así que los dos bordes van tan rápido como la correa. Una polea el doble de ancha gira a la mitad de velocidad.",
    "Prueba la polea de arriba con la mitad de tamaño, luego con el doble. Fíjate en dónde se cruza la correa. Se acerca a la polea más pequeña."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los tamaños, la distancia entre los ejes y el armazón de atrás son inventados. Brown dibuja las dos poleas del mismo tamaño; los otros dos tamaños se añadieron para mostrar el cambio de velocidad. Su texto también describe tres poleas y dos correas para hacer girar un eje en cualquier sentido; eso no se muestra aquí.",
  text: "Se diferencia de la 1 en que una correa cruzada sustituye a la abierta. En este caso el sentido de giro de las poleas se invierte. Colocando tres poleas, una al lado de otra, sobre el eje que se quiere mover, la del medio fija y las otras dos locas sobre él, y usando a la vez una correa abierta y una cruzada, se puede invertir el sentido de giro de dicho eje sin detener ni invertir el motor. Una correa irá siempre sobre la polea fija, y la otra sobre una de las poleas locas. El eje girará en un sentido o en el otro según la correa abierta o la cruzada esté sobre la polea fija."
});
