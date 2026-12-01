M507.tr(400, {
  title: "Avance de cuatro movimientos",
  lede: "Esto mueve la tela bajo la aguja de una máquina de coser, una puntada cada vez. Un pequeño garfio dentado sube, empuja hacia delante, baja y se desliza hacia atrás. Su camino tiene forma de caja y se dibuja en rojo mientras funciona.",
  alt: "Una barra larga con horquilla está en horizontal sobre un eje giratorio con una leva. Una segunda barra está dentro de la horquilla, articulada en su extremo izquierdo, y sobresale por la derecha con pequeños dientes arriba. Un resorte helicoidal está en el extremo izquierdo de la barra con horquilla. Sobre los dientes hay una tira de tela sobre una mesa transparente.",
  parts: {
    cam: { name: "Leva", note: "Gira con el eje. Una parte elevada de su borde levanta la barra de avance. La cara inclinada de su lado derecho empuja la barra con horquilla hacia delante." },
    fork: { name: "Barra con horquilla", note: "Se desliza a izquierda y derecha en dos guías. La leva la empuja hacia la derecha; el resorte la devuelve." },
    feed: { name: "Barra de avance", note: "Articulada dentro de la horquilla, así que se desliza con ella y también puede inclinarse hacia arriba. Lleva el garfio dentado. Fíjate en el diente rojo." },
    spring: { name: "Resorte", note: "Se comprime cuando la barra con horquilla va hacia delante. Empuja la barra de vuelta." },
    cloth: { name: "Tela", note: "Está sobre la mesa. Los dientes del garfio la agarran desde abajo mientras avanzan." }
  },
  controls: { st: { label: "Longitud de la puntada", options: { long: "Larga", short: "Corta" } } },
  speed: { label: "Velocidad del eje" },
  readouts: { fed: "Tela avanzada", st: "Longitud de la puntada" },
  how: [
    "Fíjate en el diente rojo. Sube, avanza, baja y retrocede, y luego espera. Esos son los cuatro movimientos. La línea roja muestra su camino en forma de caja.",
    "El eje hace girar la leva. Primero, una parte elevada del borde de la leva levanta la barra de avance, así que los dientes suben por la mesa y agarran la tela. Después, la cara inclinada del lado de la leva empuja la barra con horquilla hacia delante. La barra de avance va con ella y lleva la tela una puntada. Luego pasa la parte elevada, y la barra de avance cae por su propio peso. Por último, el resorte empuja la barra con horquilla hacia atrás mientras los dientes están bajo la tela.",
    "Una tuerca en la varilla junto al resorte detiene la barra con horquilla en su vuelta. Prueba Larga, luego Corta. Con Corta la barra se detiene antes, la leva la alcanza más tarde, y cada puntada es más corta."
  ],
  note: "Este modelo está reconstruido a partir de la descripción y el dibujo de Brown. Las dos guías de la barra con horquilla, los cojinetes, la base, la mesa y la tela, la tuerca de tope y todos los tamaños y tiempos son inventados. El dibujo de Brown muestra la leva solo de frente, así que su forma exacta es una suposición nuestra: una parte elevada en el borde para levantar y una cara inclinada en el lado para empujar.",
  text: "Avance de cuatro movimientos (patente de A. B. Wilson), usado en las máquinas de coser de Wheeler y Wilson, de Sloat y otras. La barra, A, tiene horquilla, y una segunda barra, B (que lleva el garfio o alimentador), está articulada en dicha horquilla. La barra, B, es levantada por una proyección radial de la leva, C, al mismo tiempo que las dos barras son llevadas hacia delante. Un resorte produce la carrera de retorno, y la barra, B, cae por su propia gravedad."
});
