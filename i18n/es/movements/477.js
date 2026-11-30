M507.tr(477, {
  title: "Purgador de vapor de diafragma",
  lede: "El vapor de una tubería de calefacción se va convirtiendo poco a poco en agua, y el agua hay que dejarla salir. Esta caja deja salir el agua pero mantiene el vapor dentro. Una válvula sellada llena de líquido se hincha cuando le llega vapor y se encoge cuando le llega agua.",
  alt: "Una caja redonda cortada por la mitad, con un tubo que entra por arriba y otro que sale por abajo. Dentro, una válvula hueca con un vástago largo cuelga en el tubo de arriba. Su fondo ancho es una lámina delgada abombada que descansa sobre una barra que cruza la salida.",
  parts: {
    box: { name: "Caja", note: "El agua y el vapor entran por el tubo de arriba y salen por el tubo de abajo. El anillo bajo el tubo de arriba es el asiento contra el que cierra la válvula." },
    valve: { name: "Válvula hueca", note: "Cerrada herméticamente y llena de líquido. Su vástago largo llega hasta el tubo de arriba, donde nota si hay vapor o agua." },
    skin: { name: "Fondo flexible", note: "Una lámina delgada que cierra el fondo de la válvula y descansa sobre la barra que cruza la salida. Mira cómo se abomba hacia abajo al calentarse el líquido, levantando la válvula." },
    bar: { name: "Barra", note: "Un puente sobre la boca del tubo de salida. La válvula se apoya en él, y el agua sale por su lado." }
  },
  controls: { cond: { label: "Agua formada en los tubos", options: { little: "Poca", lots: "Mucha" } } },
  speed: false,
  readouts: { g: "Válvula", t: "Líquido" },
  closed: "Caja",
  how: [
    "El vapor entra por arriba. Mientras el vapor llena la caja, la válvula es empujada contra el anillo y no puede salir nada. El agua que entra se reúne en el tubo de arriba, alrededor del vástago de la válvula. Mira cómo sube.",
    "El líquido sellado dentro de la válvula crece cuando está caliente y se encoge cuando se enfría. Caliente, abomba hacia abajo el fondo delgado sobre la barra y levanta la válvula hasta cerrarla. El agua está más fría que el vapor, así que cuando el agua se acumula alrededor del vástago el líquido se encoge. La válvula baja, y el agua pasa por su lado y sale por abajo. Cuando llega vapor otra vez, la válvula se calienta y se cierra de nuevo.",
    "Prueba poca agua, luego mucha. Mira con qué frecuencia se abre la válvula. Elige Cerrada para ver el purgador como es por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La mitad delantera está cortada para que se vea el interior, como en el grabado. El abombamiento de la lámina del fondo y el movimiento de la válvula son mucho mayores que en un purgador real, para que puedas verlos. Las temperaturas, los tiempos y los tamaños son inventados. Los puntos muestran el vapor y el agua.",
  values: { " mm": " mm", " °C": " °C" },
  text: "Purgador de vapor para retener el vapor, pero dejando escapar el agua de serpentines y radiadores de vapor (patente de Hoard y Wiggin). Consta de una caja, conectada en A con el extremo del serpentín o del tubo de desagüe, que tiene una salida en B, y está provista de una válvula hueca, D, cuyo fondo está compuesto por un diafragma flexible. La válvula está llena de líquido y sellada herméticamente, y su diafragma descansa sobre un puente sobre el tubo de salida. La presencia de vapor en la caja exterior calienta de tal modo el agua de la válvula que el diafragma se dilata y levanta la válvula hasta el asiento, a, a. El agua de condensación que se acumula reduce la temperatura de la válvula ; y como el líquido de la válvula se contrae, el diafragma permite que la válvula descienda y deje salir el agua."
});
