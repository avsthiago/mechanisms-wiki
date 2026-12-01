M507.tr(266, {
  title: "Tornillo diferencial",
  lede: "Un eje lleva dos tornillos con roscas de paso distinto. Al girar el eje, un cojinete deslizante se mueve solo la pequeña diferencia entre ellos. Da un empuje muy fino, lento y fuerte con una manivela corriente.",
  alt: "Un eje horizontal con una manivela en su extremo izquierdo. Un tornillo cerca de la izquierda pasa por un cojinete alto fijo a una base. Un segundo tornillo cerca de la derecha pasa por un cojinete más pequeño que está suelto sobre la base y puede deslizarse.",
  parts: {
    shaft: { name: "Eje y tornillos", note: "Un eje con dos tornillos. La rosca de la izquierda tiene un paso un poco más ancho que la de la derecha. La franja oscura muestra cómo gira." },
    fixed: { name: "Cojinete fijo", note: "Una tuerca fija a la base. Al girar el eje en ella, todo el eje se va enroscando hacia delante." },
    slide: { name: "Cojinete deslizante", note: "Una tuerca que puede deslizarse sobre la base pero no puede girar. Fíjate en cómo avanza poco a poco la línea roja de su pie." },
    crank: { name: "Manivela", note: "El mango que hace girar el eje." }
  },
  controls: { p2: { label: "Tornillo de la derecha", options: { "14": "Misma rosca", "12": "Un poco más fina", "8": "Mucho más fina" } } },
  readouts: { s: "Eje desplazado", b: "Cojinete desplazado", t: "Por vuelta" },
  how: [
    "Gira la manivela y el eje se enrosca a través del cojinete fijo, así que todo el eje se desliza hacia delante. El tornillo de la derecha gira a la vez dentro del cojinete deslizante. El cojinete deslizante también se mueve, pero mucho menos que el eje.",
    "En cada vuelta, el tornillo de la izquierda lleva el eje hacia delante un paso ancho de rosca. En la misma vuelta, el tornillo de la derecha tira del cojinete deslizante hacia atrás un paso estrecho de rosca. Lo que queda es la pequeña diferencia entre los dos, así que el cojinete avanza poco a poco.",
    "Prueba Misma rosca y el cojinete deslizante se queda quieto mientras el eje se mueve. Luego prueba Un poco más fina y Mucho más fina, y fíjate en la línea roja."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los pasos de rosca y los tamaños son inventados. Brown no muestra cómo se impide que el cojinete deslizante gire; aquí simplemente descansa sobre la base. Un eje real solo puede enroscarse hasta cierto punto, así que el modelo gira la manivela al revés en cada extremo del recorrido.",
  values: {},
  text: "El eje tiene dos tornillos de pasos diferentes tallados en él, uno que se enrosca en un cojinete fijo y el otro en un cojinete libre de ir y venir. El movimiento giratorio del eje da un movimiento rectilíneo al cojinete móvil, a una distancia igual a la diferencia de pasos, en cada revolución."
});
