M507.tr(52, {
  title: "Embrague de clavijas",
  lede: "Dos discos están cara a cara en dos ejes. Uno tiene dos clavijas que sobresalen, el otro tiene dos agujeros. Júntalos y las clavijas entran en los agujeros, así que los dos ejes giran como uno solo.",
  alt: "Un disco con dos clavijas cortas en la cara, fijo a un eje que gira. Un segundo disco con dos agujeros se desliza por otro eje, movido por una palanca acodada de abajo. Un acoplamiento está en el extremo lejano.",
  parts: {
    drive: { name: "Disco de clavijas", note: "Fijo al eje motriz, que nunca se detiene. Dos clavijas cortas sobresalen de su cara." },
    clutch: { name: "Disco deslizante", note: "Tiene dos agujeros que coinciden con las clavijas. Se desliza por el eje conducido sobre una chaveta larga, llamada lengüeta, así que siempre gira con ese eje." },
    out: { name: "Eje conducido", note: "Arranca y se detiene con el disco deslizante. Su extremo gira libre en un agujero del disco de clavijas. Fíjate en la franja oscura." },
    lever: { name: "Palanca", note: "Empuja el disco deslizante contra el disco de clavijas o lo aparta. Un anillo en una ranura deja que el disco gire mientras la palanca lo sujeta." }
  },
  controls: { clutch: { label: "Embrague", options: { in: "Acoplado", out: "Desacoplado" } } },
  readouts: { in: "Eje motriz", out: "Eje conducido" },
  how: [
    "El disco de clavijas gira todo el tiempo. El disco deslizante está a cierta distancia, así que el eje conducido está quieto. Nada se toca.",
    "Empuja el disco deslizante hacia dentro y llega a las puntas de las clavijas. Tiene que esperar a que sus agujeros lleguen a las clavijas. Entonces las clavijas entran y los dos discos quedan trabados. El eje conducido salta directamente a la misma velocidad.",
    "Prueba Acoplado y cuenta cuánto espera el disco. Con solo dos clavijas puede esperar hasta media vuelta. Luego prueba Desacoplado y mira cómo el eje se va frenando."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los tamaños, los soportes y el mango de la palanca son inventados. Brown no muestra dónde se encuentran los dos ejes; aquí el extremo del eje conducido gira en un agujero del disco de clavijas. El acoplamiento del extremo derecho del eje conducido está copiado del dibujo; uniría el eje con el siguiente.",
  values: {},
  text: "Otra clase de caja de embrague. El disco de la derecha tiene dos agujeros, que corresponden a las clavijas fijadas en el otro disco; y, al presionarlo contra él, las clavijas entran en los agujeros, y los dos discos giran juntos."
});
