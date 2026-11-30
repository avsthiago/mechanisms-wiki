M507.tr(230, {
  title: "Dos manivelas en ángulo recto",
  lede: "Dos ejes giran juntos porque unas bielas largas unen sus manivelas. Hay dos pares de bielas, colocados a un cuarto de vuelta uno del otro. Cuando un par no tira, el otro par tira con toda su fuerza, así que los ejes nunca se atascan.",
  alt: "Dos ejes paralelos, uno sobre el otro. Cada uno tiene una manivela en el extremo lejano y un disco en el extremo cercano. Una biela larga une las dos manivelas y una segunda biela une los dos discos.",
  parts: {
    drive: { name: "Eje motriz", note: "El eje de arriba. Lleva una manivela en el extremo lejano y un disco en el extremo cercano." },
    driven: { name: "Eje movido", note: "El eje de abajo. Lo mueven las bielas y siempre va al compás del de arriba." },
    link: { name: "Bielas", note: "Una barra une las dos manivelas lejanas y otra une los dos discos. Cada barra se mantiene derecha y se desliza dando vueltas en un círculo." },
    pin: { name: "Muñequillas", note: "Unen las bielas a las manivelas y a los discos. Fíjate en cómo dan vueltas a un cuarto de vuelta una de la otra." }
  },
  controls: { ang: { label: "Ángulo entre los dos pares", unit: "°", presets: { 90: "Ángulo recto", 45: "A medias", 0: "Mismo ángulo" } } },
  readouts: { far: "Biela lejana tira", near: "Biela cercana tira" },
  how: [
    "Fíjate en las dos bielas largas. Las manivelas tienen la misma longitud y las bielas son tan largas como la distancia entre los ejes. Así cada biela se mantiene derecha al dar vueltas, y el eje de abajo gira exactamente con el de arriba.",
    "Una biela no puede hacer girar una manivela cuando la manivela apunta justo en la dirección de la biela. Eso es un punto muerto. La manivela lejana y el disco cercano están colocados a un cuarto de vuelta uno del otro. Cuando una biela está en un punto muerto, la otra tira con toda su fuerza. Las lecturas muestran con cuánta fuerza puede tirar cada biela.",
    "Prueba el control del ángulo. En ángulo recto, las dos lecturas se turnan y siempre hay una fuerte. Pon el mismo ángulo y las dos caen a cero a la vez. Por eso Brown no necesita un volante pesado para pasar los ejes por el punto muerto."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dibuja los ejes en el aire, así que no hay cojinetes dibujados. Las dos bielas largas se muestran como barras planas delante de las manivelas y los discos. Todos los tamaños están inventados. Las lecturas de tirón muestran qué parte de cada manivela queda de lado respecto a su biela, como porcentaje de lo máximo. Brown muestra solo ángulos rectos, y el control deslizante se añadió.",
  values: {},
  text: "Movimiento circular en otro igual. Las bielas están dispuestas de modo que, cuando un par de eslabones conectados está sobre el punto muerto, o en el extremo de su carrera, el otro está en ángulo recto; así se asegura el movimiento continuo sin volante de inercia."
});
