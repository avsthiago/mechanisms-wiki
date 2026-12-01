M507.tr(36, {
  title: "Rueda de calandria y piñón",
  lede: "Un engranaje pequeño gira siempre en el mismo sentido, pero la rueda grande gira en un sentido y luego vuelve atrás. El engranaje pequeño recorre los dos lados de una tira curva de dientes. Las calandrias, máquinas que prensan la ropa mojada entre rodillos, lo usaban para mover la tela de un lado a otro.",
  alt: "Una rueda grande de pie con una tira de dientes en forma de C fijada a su cara. Un engranaje pequeño, abajo, engrana con la tira. Su eje pasa por una ranura de una barra vertical.",
  parts: {
    pinion: { name: "Piñón", note: "El engranaje pequeño. Siempre gira en el mismo sentido. Recorre el exterior de la tira, rodea el extremo y vuelve por el interior." },
    wheel: { name: "Rueda de calandria", note: "La rueda grande. Gira en un sentido, se detiene y vuelve atrás. La ranura de su cara sujeta el extremo del eje del piñón para que los dientes se mantengan juntos." },
    track: { name: "Tira de dientes", note: "Fijada a la rueda, con dientes en los dos bordes y alrededor de los dos extremos. Fíjate en qué borde está el piñón cuando la rueda cambia de sentido." },
    bar: { name: "Barra con ranura", note: "Está quieta. El eje del piñón se desliza arriba y abajo por su ranura, así que el piñón puede pasar de un borde de la tira al otro." }
  },
  controls: { strip: { label: "Tira de dientes", options: { long: "Larga", short: "Corta" } } },
  readouts: { in: "Piñón", out: "Rueda" },
  how: [
    "El engranaje pequeño, llamado piñón, gira a velocidad constante. Recorre el exterior de la tira roja de dientes y empuja la rueda. Al llegar al final de la tira rodea el extremo y vuelve por el interior.",
    "Por el interior, el mismo giro empuja la rueda en sentido contrario, así que la rueda vuelve atrás. Un signo menos en el indicador significa el otro sentido. El borde interior es un círculo más pequeño que el exterior, así que la rueda retrocede algo más rápido. El eje del piñón se desliza arriba y abajo por la ranura de la barra verde para cambiar de lado. Una ranura de la rueda sujeta el extremo del eje, así que los dientes no se pueden separar.",
    "Prueba Larga, luego Corta. Mira cuánto gira la rueda antes de volver atrás."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El soporte detrás de la rueda, la base, los tamaños y el número de dientes son inventados. Brown dibuja la ranura más lejos de los dientes cerca del centro de la rueda. Aquí mantiene la misma distancia a los dientes en todo el recorrido, para que el piñón siga engranado. La tira corta se añadió para mostrar qué cambia la longitud.",
  values: {},
  text: "Rueda de calandria y piñón, llamados así por su aplicación en las calandrias, convierten el movimiento giratorio continuo del piñón en movimiento giratorio alternativo de la rueda. El eje del piñón tiene un movimiento oscilante, y trabaja en una ranura recta practicada en la barra fija vertical para que el piñón pueda subir y bajar y trabajar por dentro y por fuera del dentado de la rueda. La ranura practicada en la cara de la rueda de calandria, que sigue su contorno, sirve para recibir y guiar el eje del piñón y mantener el piñón engranado."
});
