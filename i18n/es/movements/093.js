M507.tr(93, {
  title: "Manivela en horquilla con ranura",
  lede: "Una manivela hace que una clavija dé vueltas en círculo. La clavija se desliza por una ranura larga de una horquilla. La horquilla solo se mueve hacia arriba y hacia abajo, y lleva consigo una barra recta. No hace falta una biela articulada.",
  alt: "Un disco de manivela redondo con una clavija roja, detrás de un marco horizontal largo con una ranura. La clavija está dentro de la ranura. Una barra vertical fijada al marco pasa por una guía arriba y otra abajo.",
  parts: {
    disc: { name: "Disco de la manivela", note: "Un disco fijado a un eje. La clavija está fija cerca del borde, así que recorre un círculo cuando gira el eje." },
    pin: { name: "Muñequilla", note: "La clavija roja que está dentro de la ranura. Mírala. Recorre un círculo y se desliza de un lado a otro por la ranura." },
    yoke: { name: "Horquilla con ranura", note: "Un marco plano con una ranura larga. La clavija empuja sus lados hacia arriba y hacia abajo, pero queda libre para deslizarse por la ranura." },
    rod: { name: "Barra", note: "Fijada a la horquilla, arriba y abajo. Se desliza por dos guías fijas, así que solo se mueve hacia arriba y hacia abajo." }
  },
  controls: { r: { label: "Distancia de la clavija al eje", options: { "30": "Cerca", "48": "En medio", "66": "Como en el dibujo" } } },
  readouts: { y: "Recorrido de la barra" },
  how: [
    "El eje gira, y la clavija roja da vueltas en círculo. La clavija está en la ranura de la horquilla. La ranura es larga y recta, y está atravesada respecto al camino de la barra.",
    "Cuando la clavija sube, levanta la horquilla. Cuando baja, la baja. Cuando va a la izquierda o a la derecha, solo se desliza por la ranura y no empuja. Así la barra solo sube y baja. Es más rápida cuando la clavija está a la altura del eje, y se detiene un momento arriba y abajo.",
    "La barra recorre el doble de la distancia que hay de la clavija al eje. Prueba Cerca, luego Como en el dibujo, y fíjate cómo cambia el recorrido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las guías, la placa detrás del eje, la base y todas las medidas son inventadas. El disco está dibujado detrás de la horquilla para que se vea la clavija en la ranura. Las otras distancias de la clavija se añadieron para comparar.",
  text: "Movimiento de manivela, con la muñequilla trabajando en una horquilla con ranura, con lo que se prescinde de la biela oscilante."
});
