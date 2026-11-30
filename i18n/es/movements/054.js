M507.tr(54, {
  title: "Rueda de estrella",
  lede: "Un engranaje pequeño gira siempre en el mismo sentido, pero la rueda grande gira en un sentido y luego vuelve atrás. El engranaje pequeño trabaja en la parte delantera de un anillo de barras, luego pasa por un hueco y trabaja en la parte de atrás. Las calandrias, máquinas que prensan la ropa mojada entre rodillos, lo usaban para mover la tela de un lado a otro.",
  alt: "Una rueda grande de pie con cuatro radios y un anillo de barras alrededor del borde, como los peldaños de una escalera doblada en círculo. Un engranaje pequeño, abajo, está atravesado sobre el anillo con su eje apuntando hacia abajo, a través de una placa con ranura, hasta una manivela. Hay un hueco en el anillo donde no hay barras.",
  parts: {
    pinion: { name: "Piñón", note: "El engranaje pequeño. Siempre gira en el mismo sentido. Sus dientes agarran las barras del anillo, primero por delante y luego por detrás." },
    wheel: { name: "Rueda de estrella", note: "La rueda grande. Gira en un sentido, se detiene y vuelve atrás." },
    bars: { name: "Anillo de barras", note: "Barras puestas como radios entre dos aros. Hay un hueco donde faltan unas cuantas barras. Fíjate cómo el piñón rodea la última barra y entra en el hueco." },
    guide: { name: "Placa con ranura", note: "Está quieta. El eje del piñón se desliza de un lado a otro por su ranura, así que el piñón puede pasar de la parte delantera del anillo a la de atrás." },
    crank: { name: "Manivela", note: "El mango que hace girar el piñón. En una máquina de verdad lo haría un motor o una rueda hidráulica." }
  },
  controls: { ring: { label: "Anillo de barras", options: { full: "Casi todo alrededor", half: "La mitad alrededor" } } },
  readouts: { in: "Piñón", out: "Rueda" },
  how: [
    "Gira la manivela y el engranaje pequeño, llamado piñón, gira con ella. Está atravesado sobre el anillo, con los dientes entre las barras. En la parte delantera del anillo empuja las barras hacia un lado, y la rueda gira.",
    "Cuando la última barra llega al piñón, el piñón rodea esa barra, entra en el hueco y sale por detrás del anillo. Ahora sus dientes empujan la parte de atrás de las barras. Sigue girando en el mismo sentido, pero la parte de atrás de las barras se mueve al revés, así que la rueda vuelve atrás. Un signo menos en el indicador significa el otro sentido. El eje del piñón se desliza por la ranura de la placa verde para cambiar de lado.",
    "Prueba Casi todo alrededor, luego La mitad alrededor. Mira cuánto gira la rueda antes de volver atrás."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibuja el anillo sin hueco, pero el piñón necesita uno para pasar de delante a atrás, así que se abrió un hueco y se partió el aro exterior en ese punto. Brown también dibuja un segundo engranaje pequeño a la izquierda; el dibujo no muestra qué hace, así que se ha dejado fuera. La manivela, la placa con ranura, el poste detrás de la rueda, la base, los tamaños y el número de barras son inventados. El medio anillo se añadió para mostrar qué cambia la longitud del anillo.",
  values: {},
  text: "Calandria o rueda de estrella, para producir un movimiento giratorio alterno."
});
