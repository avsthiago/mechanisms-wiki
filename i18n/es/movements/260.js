M507.tr(260, {
  title: "Accionamiento de tornillo diferencial",
  lede: "Un tornillo y su tuerca giran los dos, cada uno movido por su engranaje, en el mismo sentido. Si giran igual de deprisa, el tornillo se queda en su sitio. Cuando uno gira un poco más deprisa, el tornillo avanza muy despacio y con gran fuerza.",
  alt: "Un piñón largo y delgado en un eje de arriba mueve un engranaje grande en un eje de abajo. Un piñón más pequeño en el mismo eje de arriba mueve un segundo engranaje grande. Un tornillo va desde el primer engranaje, atraviesa el cubo del segundo engranaje y pasa por un soporte corto.",
  parts: {
    drive: { name: "Eje motor", note: "El eje de arriba con dos engranajes pequeños, llamados piñones. El piñón largo mueve el engranaje del tornillo y el corto mueve el engranaje de la tuerca." },
    dw: { name: "Engranaje del tornillo", note: "Fijo al tornillo, así que los dos giran juntos. Se desliza a lo largo del piñón largo cuando el tornillo se mueve." },
    screw: { name: "Tornillo", note: "Gira con su engranaje y atraviesa la tuerca. Fíjate en cómo avanza o retrocede por el soporte corto." },
    ew: { name: "Engranaje de la tuerca", note: "Su cubo es la tuerca. Gira en el soporte corto pero no puede moverse hacia los lados." }
  },
  controls: { set: { label: "Velocidades de los engranajes", options: { same: "Iguales", near: "Casi iguales", far: "Muy distintas" } } },
  speed: { label: "Eje motor" },
  readouts: { d: "Engranaje del tornillo", e: "Engranaje de la tuerca", x: "Tornillo" },
  how: [
    "El eje de arriba hace girar los dos engranajes grandes en el mismo sentido. Un engranaje sujeta el tornillo. El otro sujeta la tuerca, así que la tuerca gira alrededor del tornillo.",
    "Un tornillo solo avanza por su tuerca cuando uno gira más deprisa que la otra. Si los dos giran igual de deprisa, giran juntos como una sola pieza y el tornillo se queda donde está. Si la tuerca gana un poco en cada vuelta, el tornillo avanza ese poquito. Así el tornillo avanza según la diferencia de velocidad, no según la velocidad misma.",
    "Prueba Iguales y el tornillo se queda quieto mientras todo gira. Luego prueba Casi iguales y Muy distintas, y compara lo deprisa que avanza el tornillo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los tamaños, el número de dientes y el paso de la rosca son inventados. La base y el soporte de atrás que sujeta el extremo derecho del eje de arriba se añadieron; Brown deja ese extremo suelto. Un tornillo solo puede avanzar hasta cierto punto, así que el modelo gira el eje motor al revés en cada extremo del recorrido.",
  values: {},
  text: "Un movimiento diferencial. El tornillo, C, trabaja en una tuerca fijada al cubo de la rueda, E, y la tuerca puede girar libremente en un cojinete del soporte más corto, pero el cojinete le impide cualquier movimiento lateral. El eje del tornillo está fijado en la rueda, D. El eje motor, A, lleva dos piñones, F y B. Si estos piñones tuvieran tal tamaño que hicieran girar las dos ruedas, D y E, con igual velocidad, el tornillo permanecería en reposo; pero como las dichas ruedas se mueven con velocidades desiguales, el tornillo avanza según la diferencia de velocidad."
});
