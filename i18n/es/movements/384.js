M507.tr(384, {
  title: "Helicógrafo",
  lede: "Una rueda pequeña da vueltas alrededor de un alfiler clavado en el papel y dibuja una espiral. La rueda va en un tornillo, así que cada vez que rueda también avanza por el tornillo. Eso la aleja poco a poco del alfiler, o la acerca a él.",
  alt: "Un alfiler de cabeza plana está clavado en una hoja de papel. Una varilla roscada está fija a una placa en el alfiler y queda tendida sobre el papel. Cerca de su extremo lejano, una rueda pequeña de borde moleteado, sujeta por una tuerca, descansa sobre el papel.",
  parts: {
    pin: { name: "Alfiler central", note: "Clavado en el papel, no se mueve. Todo lo demás gira a su alrededor." },
    arm: { name: "Varilla roscada", note: "Una varilla con rosca de tornillo, fija a una placa que gira sobre el alfiler. No gira sobre su propia longitud." },
    wheel: { name: "Rueda y tuerca", note: "La rueda está enroscada en la varilla. Rueda sobre el papel, y al girar avanza por la rosca. Fíjate en la franja roja para verla girar." },
    paper: { name: "Papel", note: "Papel de calco de color está puesto boca abajo sobre él, así que la rueda al presionar deja una línea." }
  },
  controls: { pitch: { label: "Rosca de la varilla", options: { "3": "Fina", "6": "Gruesa" } } },
  speed: { label: "Velocidad del giro" },
  readouts: { n: "Vueltas", r: "Distancia al alfiler", g: "Espacio entre líneas" },
  viewLabels: { top: "Papel" },
  how: [
    "Empuja la varilla alrededor del alfiler y la rueda rueda sobre el papel. La rueda está enroscada en la varilla como una tuerca en un perno. Así que mientras rueda, también avanza por la varilla. La línea que deja no es un círculo sino una espiral.",
    "Cuanto más lejos del alfiler está la rueda, más largo es su camino de una vuelta, y más veces gira. Más giros significan más rosca, así que avanza más cada vez. Por eso los espacios entre las líneas se hacen más anchos hacia fuera. Gira la varilla al otro lado y la rueda vuelve hacia dentro por la misma espiral.",
    "La rosca fija cuánto avanza la rueda en cada giro. Prueba Fina, luego Gruesa, y compara lo cerca que quedan las líneas."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los tamaños de la rueda, la varilla y la rosca se inventaron. La varilla se hace girar por ti, hasta el final de la rosca y luego de vuelta. La línea dibujada se muestra donde la rueda toca; el papel de calco en sí se dejó fuera.",
  values: {},
  text: "Helicógrafo, o instrumento para describir hélices. La rueda pequeña, al girar alrededor del punto central fijo, describe una voluta o espiral al avanzar por el eje roscado en cualquier sentido, y la transmite al papel de dibujo sobre el que se coloca papel de calco con el lado de color hacia abajo."
});
