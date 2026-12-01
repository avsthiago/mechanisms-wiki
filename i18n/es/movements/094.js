M507.tr(94, {
  title: "Manivela variable",
  lede: "Dos placas giran juntas sobre un mismo eje, y un perno pasa por las dos. Una placa tiene ranuras que salen del centro. La otra tiene una ranura en espiral. Gira una placa un poco respecto a la otra y el perno se desliza hacia dentro o hacia fuera, así que la manivela se alarga o se acorta mientras sigue girando.",
  alt: "Dos placas redondas sobre un mismo eje, vistas de frente. La placa de delante tiene seis radios con una ranura en cada uno. Por los huecos se ve una placa detrás con una ranura en espiral oscura. Un perno rojo pasa por una ranura y por la espiral, y una barra lo une a un deslizador sobre una guía recta.",
  parts: {
    slots: { name: "Placa con ranuras", note: "La placa de delante. Cada uno de sus seis radios tiene una ranura que sale del centro. Está fijada al eje. La pequeña lengüeta azul de su borde muestra cómo gira." },
    spiral: { name: "Placa en espiral", note: "La placa de atrás, con una ranura en espiral cortada de lado a lado. La lengüeta oscura de su borde muestra cuánto ha girado respecto a la placa de delante." },
    bolt: { name: "Perno", note: "Pasa a la vez por una ranura y por la espiral. Fíjate cómo camina a lo largo de su ranura mientras la espiral pasa." },
    link: { name: "Barra y deslizador", note: "La barra une el perno con un deslizador sobre una guía recta. El deslizador muestra cuánto empuja la manivela." }
  },
  controls: { m: { label: "Placa en espiral", options: { auto: "Girando despacio", short: "Fija, manivela corta", mid: "Fija, a media", long: "Fija, manivela larga" } } },
  readouts: { r: "Radio de la manivela", k: "Carrera" },
  how: [
    "El perno pasa por una ranura de la placa de delante y por la espiral de la placa de atrás. La ranura es una línea recta que sale del centro. La espiral se va abriendo hacia fuera. El perno solo puede estar donde las dos se cruzan.",
    "Aquí la placa de atrás gira despacio respecto a la de delante. Mira cómo la lengüeta oscura pasa por la azul. El punto de cruce se mueve a lo largo de la ranura, y el perno va con él. El perno es la muñequilla, así que su distancia al centro es la longitud de la manivela. El deslizador recorre el doble de esa distancia en cada vuelta.",
    "Cuando las dos placas se mantienen juntas, la manivela tiene una longitud fija. Prueba Fija, manivela corta, luego Fija, manivela larga, y compara la carrera del deslizador."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo las placas y el perno. El eje, el soporte, la barra y el deslizador son inventados, para mostrar lo que hace la manivela. Aquí la espiral da una vuelta, mientras que el dibujo muestra más, para que el perno siempre encuentre la espiral en un solo lugar. El giro lento de la placa en espiral se añadió para mostrar el ajuste. No se muestra cómo se sujetan las dos placas entre sí.",
  text: "Manivela variable, dos placas circulares que giran sobre el mismo centro. En una hay una ranura en espiral; en la otra, una serie de ranuras que parten del centro. Al girar una de estas placas alrededor de su centro, el perno mostrado cerca de la parte de abajo de la figura, que pasa por la ranura en espiral y por las ranuras radiales, se ve obligado a moverse hacia el centro de las placas o a alejarse de él."
});
