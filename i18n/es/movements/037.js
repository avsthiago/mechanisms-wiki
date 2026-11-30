M507.tr(37, {
  title: "Piñón cónico y clavijas en espiral",
  lede: "Un cono dentado gira a velocidad constante. Mueve un segundo cono que se acelera durante cada vuelta y luego vuelve a ir despacio. El truco es una hilera de clavijas que sube en espiral alrededor del segundo cono.",
  alt: "Dos conos de pie, uno junto al otro, sobre ejes verticales. El cono de la izquierda es ancho por arriba y tiene dientes largos en toda su cara inclinada. El cono de la derecha es ancho por abajo y lleva una hilera de clavijas que sube en espiral a su alrededor. Las clavijas encajan entre los dientes donde se juntan las dos pendientes.",
  parts: {
    drive: { name: "Cono dentado", note: "Un cono con dientes que recorren toda la longitud de su pendiente. Gira a velocidad constante y es el que mueve." },
    driven: { name: "Rueda de clavijas", note: "Un cono al revés, movido por sus clavijas. Va despacio cuando se empuja una clavija baja y rápido cuando se empuja una alta." },
    studs: { name: "Clavijas", note: "Pequeños pasadores colocados en una espiral que sube alrededor de la rueda de clavijas. Fíjate en la roja. Es la clavija que están empujando los dientes ahora." }
  },
  controls: { spiral: { label: "Espiral de clavijas", options: { steep: "Subida pronunciada", gentle: "Subida suave" } } },
  readouts: { in: "Motriz", out: "Conducida" },
  how: [
    "El cono de la izquierda gira a ritmo constante. Uno de sus dientes engancha una clavija del cono de la derecha y la empuja. Luego el siguiente diente engancha la siguiente clavija. La clavija que se está empujando se muestra en rojo. Los dos conos giran en sentidos opuestos, así que la velocidad conducida lleva un signo menos.",
    "Las clavijas suben en espiral alrededor del cono de la derecha. Abajo, el cono dentado es estrecho y la rueda de clavijas es ancha, así que la rueda de clavijas gira despacio. Más arriba, el cono dentado es ancho y la rueda de clavijas es estrecha, así que el mismo empujón hace girar la rueda de clavijas mucho más rápido. Cada clavija está más alta que la anterior, así que la rueda de clavijas se acelera escalón a escalón.",
    "Después de la clavija más alta, vuelve la más baja y la velocidad cae de golpe. Prueba Subida pronunciada, luego Subida suave. Fíjate en la velocidad conducida y mira qué espiral la cambia más."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no dice qué cono mueve, cuánto sube la espiral ni qué pasa cuando termina. Aquí mueve el cono dentado y la espiral da una vuelta entera, así que la rueda de clavijas pasa de su velocidad máxima a la mínima con un golpe en cada vuelta. La velocidad cambia en pequeños escalones, uno por cada clavija. El soporte, los tamaños, el número de dientes y de clavijas y la espiral suave son inventados.",
  values: {},
  text: "Movimiento giratorio uniforme convertido en variable. La rueda cónica o piñón de la izquierda tiene dientes tallados en todo el ancho de su cara. Sus dientes trabajan con una serie de clavijas dispuestas en espiral sobre una rueda cónica."
});
