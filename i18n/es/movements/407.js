M507.tr(407, {
  title: "Dibujar arcos apuntados",
  lede: "Una tira de madera flexible se dobla en curva con un cordón. Un lápiz que recorre la tira doblada dibuja la curva. Así se obtiene un arco apuntado y suave sin compás, por ancha que sea la abertura.",
  alt: "Una barra larga y plana está en la parte de abajo, con una ranura y una corredera. Una tira delgada y curva de madera se alza desde su extremo izquierdo junto a una pared, se curva hacia la derecha y la sujeta hacia abajo un cordón atado a la corredera.",
  parts: {
    bar: { name: "Barra ranurada", note: "La barra larga y plana de abajo. Está apoyada contra el pie de la pared. Un pequeño bloque en su extremo izquierdo mantiene la tira en vertical." },
    slide: { name: "Corredera y clavija", note: "Se desliza por la ranura y lleva la clavija a la que se ata el cordón. Al moverla se decide lo ancho que será el arco." },
    arch: { name: "Tira flexible", note: "Una tira delgada de madera elástica. Está en vertical por su pie y se dobla cuando el cordón tira de su extremo hacia abajo." },
    cord: { name: "Cordón", note: "Une el extremo de la tira con la clavija de la corredera. Se mantiene recto y tira de la tira hacia un lado." },
    pencil: { name: "Lápiz", note: "Recorre el borde exterior de la tira doblada. Fíjate en la línea roja que deja." }
  },
  controls: { w: { label: "Anchura del arco", presets: { "170": "Estrecho", "215": "Medio", "240": "Ancho" } } },
  speed: { label: "Velocidad", unit: " ciclos por min" },
  readouts: { s: "Corredera", h: "Altura" },
  how: [
    "La tira está en vertical por su pie, sujeta por un pequeño bloque. El cordón tira directamente hacia abajo de su otro extremo. Mira cómo la tira se curva hacia la derecha al alejarse la corredera por la ranura.",
    "Una tira flexible se dobla más donde el tirón es más fuerte, y eso es cerca de su pie. Así se dobla suavemente a lo largo de toda su longitud y nunca hace un quiebro. El lápiz de su extremo dibuja esa curva suave en el papel.",
    "La corredera puede pararse en cualquier punto de la ranura. Prueba Estrecho, luego Ancho, y mira cómo el arco se hace más bajo y más plano cuanto más ancho es."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El papel de detrás, la pared y el lápiz se han añadido para mostrar la línea. Brown fija el lápiz a la tira, así que aquí simplemente se pasa por la tira una vez doblada. La tira se dobla como lo hace una tira flexible real, calculando su forma para cada posición de la corredera. Brown no dice cómo se mantiene el cordón con la longitud correcta, así que aquí simplemente se acorta al doblarse la tira. Los tamaños son inventados.",
  text: "Instrumento para describir arcos apuntados. La barra horizontal está ranurada y provista de una corredera con una clavija para el lazo del cordón. La barra del arco, de madera elástica, está fija en horizontal en ángulo recto. La barra horizontal se coloca con la parte superior sobre y detrás de la barra del arco, con un borde en la línea de arranque, alineado con la jamba de la abertura, y esta última barra se dobla hasta que su lado superior alcanza el vértice del arco, asegurando una pieza de apoyo en su base que conserve su relación tangencial con la jamba; el lápiz va sujeto a la barra del arco en su unión con el cordón."
});
