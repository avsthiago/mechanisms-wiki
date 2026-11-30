M507.tr(261, {
  title: "Pesa con bajada corta",
  lede: "Un disco que gira hace que una pesa suba y baje colgada de un cordón. El cordón también se enrolla en un tambor del disco. Así cada subida es más larga que cada bajada, y la pesa sube un poco con cada vuelta.",
  alt: "Un disco gira sobre un soporte fijo a una pared. Un eslabón une un pasador del disco con un brazo que oscila desde un pivote alto de la pared. Una polea en el extremo del brazo lleva un cordón. Un extremo del cordón cuelga hasta una pesa y el otro baja hasta un tambor del disco.",
  parts: {
    disc: { name: "Disco", note: "Gira sobre un soporte fijo a la pared. Una muñequilla en él mueve el eslabón." },
    link: { name: "Eslabón", note: "Une la muñequilla con el brazo oscilante, así que el brazo se balancea arriba y abajo una vez por vuelta." },
    arm: { name: "Brazo oscilante y polea", note: "Pivota en lo alto de la pared y lleva la polea en su extremo lejano. El cordón pasa por la polea." },
    drum: { name: "Tambor", note: "Un tambor pequeño en la parte delantera del disco. Enrolla el cordón al girar. Fíjate en la franja roja de su borde." },
    cord: { name: "Cordón", note: "Atado al tambor, pasa por la polea y baja hasta la pesa." },
    w: { name: "Pesa", note: "Cuelga del cordón. Fíjate en cuánto sube y cuánto baja." }
  },
  controls: { end: { label: "Extremo del cordón", options: { drum: "En el tambor que gira", still: "Quieto" } } },
  readouts: { u: "Última subida", d: "Última bajada" },
  how: [
    "Haz girar el disco y el eslabón balancea el brazo arriba y abajo. La polea del brazo levanta el cordón y lo vuelve a bajar. La pesa sube y baja, mucho más lejos de lo que se mueve la polea.",
    "Cuando la polea sube, recoge cordón por los dos lados a la vez. Así la pesa sube el doble que la polea. Al mismo tiempo, el tambor sigue enrollando un poco de cordón en cada vuelta. Eso se suma a cada subida y se resta de cada bajada, así que la pesa va subiendo poco a poco.",
    "Prueba Quieto y el tambor se para, como si el cordón estuviera atado a un clavo. Ahora la subida y la bajada son iguales. Luego vuelve a En el tambor que gira y compara los indicadores."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los tamaños, la pared y los soportes son inventados. Quieto detiene el tambor, que es lo mismo que la idea de Brown de atar el cordón a un punto fijo. Enrollándose en el tambor, la pesa llegaría pronto a la polea, así que el modelo hace girar el disco hacia atrás cuando se acerca. Entonces las bajadas son más largas que las subidas hasta que la pesa vuelve a estar abajo.",
  values: {},
  text: "Un movimiento combinado, en el que la pesa, W, se mueve verticalmente con un movimiento de vaivén; la bajada es más corta que la subida. B es un disco giratorio que lleva un tambor que enrolla en sí mismo el cordón, D. Un brazo, C, está articulado al disco y al brazo superior, A, de modo que cuando el disco gira el brazo, A, se mueve arriba y abajo, vibrando sobre el punto, G. Este brazo lleva consigo la polea, E. Supongamos que desprendemos el cordón del tambor y lo atamos a un punto fijo, y luego movemos el brazo, A, arriba y abajo: la pesa, W, se moverá la misma distancia y, además, el movimiento que le da el cordón, es decir, el movimiento se duplicará. Ahora unamos el cordón al tambor y hagamos girar el disco, B, y la pesa se moverá verticalmente con el movimiento de vaivén en el que la bajada será más corta que la subida, porque el tambor va recogiendo continuamente el cordón."
});
