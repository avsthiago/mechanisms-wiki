M507.tr(7, {
  title: "Engranaje para conectar, desconectar e invertir",
  lede: "Una sola correa puede hacer girar un eje vertical en un sentido, en el otro, o no hacerlo girar. Solo tienes que deslizar la correa hacia un lado, a otra polea. El motor de arriba nunca tiene que pararse ni cambiar de sentido.",
  alt: "Una polea ancha arriba mueve, con una correa, tres poleas estrechas en un eje horizontal. Un eje fino gira dentro de uno hueco. Dos engranajes cónicos en ellos se miran de frente y los dos engranan con un tercer engranaje cónico de un eje vertical. Una horquilla sujeta la correa.",
  parts: {
    drive: { name: "Polea motriz", note: "Una polea ancha en el eje de arriba, movida por un motor. Siempre gira en el mismo sentido. Es lo bastante ancha para la correa en cualquier posición." },
    hollow: { name: "Eje hueco", note: "Un tubo con la polea izquierda fija en un extremo y el engranaje cónico derecho en el otro. La franja oscura muestra que gira." },
    out: { name: "Eje vertical", note: "Lo mueve el engranaje cónico de arriba, que está entre los dos de abajo. Fíjate en el puntero rojo para ver en qué sentido gira." },
    belt: { name: "Correa y horquilla", note: "La correa lleva el giro hacia abajo, a una de las tres poleas estrechas. La horquilla la desliza hacia un lado, de una polea a la siguiente." },
    loose: { name: "Polea loca", note: "La polea del medio. No está fija a su eje. Con la correa encima, solo gira por su cuenta." },
    inner: { name: "Eje interior", note: "Pasa por dentro del tubo y sobresale por los dos extremos. La polea derecha está fija a un extremo y el engranaje cónico izquierdo al otro." }
  },
  controls: { belt: { label: "Posición de la correa", options: { fwd: "Hacia delante", loose: "Suelta", rev: "Marcha atrás" } } },
  readouts: { b: "Hueco", a: "Interior", c: "Vertical" },
  how: [
    "Tres poleas estrechas están una junto a otra bajo la correa. Solo la que está bajo la correa gira. La horquilla desliza la correa de una polea a la siguiente, mientras la polea de arriba sigue girando en el mismo sentido.",
    "La polea izquierda está fija a un tubo hueco, que lleva un engranaje cónico. La polea derecha está fija a un eje fino que pasa por dentro del tubo y lleva un segundo engranaje cónico en el extremo lejano. Estos dos engranajes se miran de frente a ambos lados del engranaje de arriba. Así, uno hace girar el eje vertical en un sentido, y el otro lo hace girar en el otro.",
    "La polea del medio es loca, así que gira sola y nada más se mueve. Prueba hacia delante, luego suelta, luego marcha atrás, y fíjate en el puntero rojo. Un signo menos significa que un eje gira al revés que la correa. El eje interior y el hueco siempre giran en sentidos opuestos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y la descripción de Brown. Los tamaños, el número de dientes y el armazón son inventados. Brown no muestra cómo se mueve la correa, así que se añadió la horquilla deslizante. No dice sobre qué gira la polea del medio; aquí está suelta sobre el eje hueco.",
  text: "Un método para conectar, desconectar e invertir el eje vertical de la izquierda. La correa aparece sobre la del medio de las tres poleas de los ejes inferiores, a, b, y esa polea es loca, y por tanto no se comunica ningún movimiento a dichos ejes. Cuando la correa se desplaza a la polea de la izquierda, que es fija en el eje hueco, b, que lleva el engranaje cónico, B, se comunica movimiento en un sentido al eje vertical; y al desplazarla a la polea de la derecha, el movimiento se transmite por el engranaje, A, fijo en el eje, a, que corre dentro de b, y se invierte el sentido del eje vertical."
});
