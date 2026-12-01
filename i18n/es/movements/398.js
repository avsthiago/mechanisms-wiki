M507.tr(398, {
  title: "Rueda intermitente movida por una leva",
  lede: "Un disco con una ranura de tres lóbulos gira de forma constante. Una clavija en la ranura empuja un bastidor hacia dentro y hacia fuera, y una varilla del bastidor hace girar una rueda. La rueda gira a saltos y se detiene dos veces en cada vuelta.",
  alt: "A la izquierda, un disco redondo con una ranura con forma de trébol de tres hojas. Una clavija corre por la ranura, en el extremo de una varilla. La varilla está fija a un pequeño bastidor deslizante con un carrete en el centro. Del bastidor sale hacia la derecha una varilla larga hasta una manivela corta de una rueda grande.",
  parts: {
    cam: { name: "Leva", note: "Un disco que gira de forma constante. En su cara hay una ranura con tres lóbulos." },
    slide: { name: "Bastidor deslizante", note: "Su clavija corre por la ranura. Solo puede deslizarse a izquierda y derecha, entre los dos rieles fijos." },
    rod: { name: "Biela y manivela", note: "La biela larga une el bastidor con una manivela corta de la rueda." },
    wheel: { name: "Rueda", note: "La hace girar la manivela. Fíjate en el radio rojo: se detiene y luego sigue." }
  },
  controls: { dw: { label: "Paradas en la ranura", options: { short: "Cortas", long: "Largas" } } },
  speed: { label: "Velocidad de la leva" },
  readouts: { w: "Rueda", n: "Vueltas" },
  how: [
    "La leva gira de forma constante. Su clavija no puede salir de la ranura, y el bastidor solo puede deslizarse hacia los lados. Así, a medida que cambia la distancia de la ranura al centro, el bastidor es empujado hacia fuera y tirado hacia dentro. La biela lo pasa a la manivela de la rueda.",
    "Cada lóbulo de la ranura empuja el bastidor hacia fuera y hacia dentro una vez, y eso hace girar la manivela una vuelta. Tres lóbulos dan tres vueltas de la rueda por cada vuelta de la leva. Entre un movimiento y otro, partes de la ranura recorren un círculo alrededor del centro. Ahí la clavija se mantiene a la misma distancia, el bastidor se queda quieto, y la rueda también.",
    "Prueba Cortas, luego Largas. Largas da una ranura con partes circulares más largas, así que la rueda espera más tiempo y luego se mueve más rápido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los rieles, la placa trasera, la forma exacta de la ranura y todos los tamaños son inventados. Brown no dice dónde se detiene la rueda; aquí se detiene con la manivela en ángulo recto con la biela, así que nunca se para en un punto muerto. El carrete del bastidor está dibujado como lo muestra Brown, pero aquí no hace nada.",
  text: "Movimiento circular continuo convertido en circular intermitente; la leva, C, es la motriz."
});
