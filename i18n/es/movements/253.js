M507.tr(253, {
  title: "Ganchos de seguridad centrífugos",
  lede: "Un seguro para el tambor que enrolla la cuerda de una mina. Si el tambor llega a girar demasiado deprisa, unos ganchos salen despedidos y se enganchan en unas clavijas fijas. El tambor se detiene antes de que la carga caiga por el pozo.",
  alt: "Una placa grande y redonda con tres clavijas redondas. Delante de ella gira un tambor, que lleva un disco más pequeño con tres ganchos largos sobre pasadores. Una cuerda pasa por encima del tambor y cuelga por los dos lados.",
  parts: {
    drum: { name: "Tambor y disco", note: "La cuerda está enrollada en el tambor. El disco de detrás gira con el tambor y lleva los ganchos." },
    hooks: { name: "Ganchos", note: "Tres ganchos sobre pasadores cerca del centro del disco. Unos resortes los mantienen plegados. Fíjate en cómo salen hacia fuera cuando el tambor va demasiado rápido." },
    springs: { name: "Resortes", note: "Cada resorte tira de su gancho hacia dentro, contra un pequeño tope. Un tambor más rápido lanza el gancho con más fuerza, y por encima de cierta velocidad el resorte pierde." },
    frame: { name: "Armazón y clavijas", note: "Una placa fija en el lado del pozo de la mina, con tres clavijas fuertes. Un gancho que sale despedido se engancha en una de ellas." },
    rope: { name: "Cuerda", note: "Pasa por el tambor y baja por el pozo. Las marcas rojas muestran hacia dónde va." }
  },
  controls: { run: { label: "Tambor", options: { safe: "Velocidad normal", fast: "Desbocado" } } },
  readouts: { w: "Tambor", h: "Ganchos" },
  how: [
    "El tambor enrolla la cuerda que baja una jaula o una carga de mineral. A velocidad normal los ganchos se quedan plegados contra el disco. Sus puntas pasan por dentro de las clavijas, así que nada se toca.",
    "Un resorte tira de cada gancho hacia dentro. Al girar el tambor, el gancho también es lanzado hacia fuera, como una piedra que haces girar atada a una cuerda. Ese tirón hacia fuera crece deprisa: al doble de velocidad es cuatro veces más fuerte. Por encima de cierta velocidad vence al resorte y el gancho sale hacia fuera.",
    "Un gancho que está fuera llega más allá de las clavijas. La primera clavija que encuentra cae en el hueco del gancho y el tambor se para en seco. Prueba la velocidad normal, luego Desbocado, y fíjate en qué gancho se engancha."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra los ganchos hacia fuera; la posición plegada, los resortes y los pequeños topes se añadieron para mostrar cómo se mantienen dentro a velocidad normal. Los extremos de la cuerda, los tamaños y las velocidades son inventados. Brown dice también que el tambor debería tener su propio resorte para suavizar el tirón cuando se detiene; eso se dejó fuera, así que aquí se detiene de golpe.",
  values: { "caught": "enganchados", "freeing": "soltándose", "held in": "recogidos", "folding in": "recogiéndose", "flying out": "saliendo despedidos" },
  text: "Ganchos de seguridad centrífugos, para evitar accidentes si se rompe la máquina que sube y baja a obreros, minerales, etc., en las minas. A es un armazón fijo al lado del pozo de la mina, con unas clavijas fijas, D, unidas a él. El tambor en el que se enrolla la cuerda tiene una brida, B, a la que están unidos los ganchos de seguridad. Si el tambor adquiere un movimiento peligrosamente rápido, los ganchos salen despedidos por la fuerza centrífuga, y uno u otro, o todos, se agarran a las clavijas, D, y detienen el tambor y el descenso de lo que esté unido a la cuerda. Además de esto, el tambor debería tener un resorte aplicado, pues de lo contrario el tirón producido por la parada súbita de la cuerda podría tener peores efectos que su rápido movimiento."
});
