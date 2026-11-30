M507.tr(371, {
  title: "Rueda de vaivén con dientes en las dos caras",
  lede: "Un engranaje pequeño gira de forma constante en un sentido, pero la rueda grande gira casi una vuelta entera en un sentido y luego de vuelta. La rueda tiene dientes en su cara de delante y en su cara de atrás, y un hueco en su borde deja que el engranaje pequeño pase de una cara a la otra.",
  alt: "Una rueda grande vertical. Cuatro radios curvos llevan un tambor ancho, y una placa delgada une el tambor con un borde ancho. El borde lleva dientes en las dos caras y está cortado en la parte inferior izquierda. Un engranaje pequeño en un eje horizontal engrana con los dientes de la cara delantera, a la izquierda. Una clavija en el extremo interior del piñón corre en una ranura en lazo alrededor de un tambor en el centro de la rueda. El eje sale por un cojinete que se desliza entre dos raíles, hasta una manivela.",
  parts: {
    pinion: { name: "Piñón", note: "El engranaje pequeño. Siempre gira en el mismo sentido. Una clavija en su extremo interior corre en la ranura, así que sus dientes se mantienen en los dientes de cualquiera de las caras." },
    wheel: { name: "Rueda de vaivén", note: "La rueda grande. Su borde tiene dientes en las dos caras, y los dientes rodean los dos extremos del borde en el hueco. Una placa delgada en el medio une el borde con el tambor guía, y los radios unen el tambor con el cubo. Fíjate en la marca roja para seguir la rueda cuando va en un sentido y vuelve." },
    slide: { name: "Cojinete deslizante", note: "El bloque en el que gira el eje del piñón. Se desliza de un lado a otro entre dos raíles, así que el piñón puede pasar de la parte de delante del borde a la de atrás. La ranura decide por dónde va." },
    guide: { name: "Tambor guía", note: "Fijo a la rueda dentro del borde. Una ranura cerrada corre por su frente, rodea un extremo del hueco, sigue por su parte de atrás y rodea el otro extremo. La clavija del extremo del piñón corre en ella." },
    crank: { name: "Manivela", note: "El asa que hace girar el piñón. En una máquina real lo haría un motor." }
  },
  speed: { label: "Velocidad de entrada" },
  readouts: { in: "Piñón", out: "Rueda", face: "El piñón está" },
  how: [
    "Gira la manivela y el engranaje pequeño, llamado piñón, gira con ella. Su eje apunta al centro de la rueda, así que sus dientes se encuentran con los dientes que sobresalen de la cara del borde. En la imagen está en la cara de delante, empujando la rueda.",
    "Cuando el hueco del borde llega, el piñón rueda alrededor del extremo dentado del borde y pasa por el hueco. Ahora está detrás del borde, en la cara de atrás. El mismo giro ahora empuja la rueda en el otro sentido. Una clavija en el extremo del piñón corre en una ranura de la rueda. La ranura mantiene el piñón a la profundidad correcta en cada cara y lo guía alrededor del extremo del borde.",
    "Mira la lectura de la rueda mientras el piñón pasa por el hueco. La rueda se frena, se detiene y gira al revés. Un signo menos significa el otro sentido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La manivela, el cojinete deslizante, el poste, la base, los tamaños y el número de dientes se inventaron. Brown no dice qué mueve el piñón de un lado al otro. Aquí una ranura en un tambor dentro del borde guía una clavija en el extremo del piñón, como en otras ruedas de vaivén. Los dientes alrededor de los dos extremos del borde están algo inclinados, y son algo más delgados y cortos, para que el piñón los encuentre limpiamente al pasar.",
  values: { "in front": "delante", "behind": "detrás", "crossing": "cruzando" },
  text: "Modificación del movimiento de rueda de vaivén. La rueda grande tiene dientes en las dos caras, y un movimiento circular alternativo se produce por la revolución uniforme del piñón, que pasa de un lado de la rueda al otro a través de una abertura a la izquierda de la figura."
});
