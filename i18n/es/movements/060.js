M507.tr(60, {
  title: "Dos velocidades con correas",
  lede: "Dos correas de dos tambores pueden hacer girar un eje a dos velocidades. Una sola barra deslizante mueve las dos correas a la vez. Solo una correa mueve cada vez, mientras la otra corre sobre una polea loca.",
  alt: "Un eje de arriba lleva un tambor grande a la izquierda y un tambor pequeño a la derecha. Cada tambor mueve una correa que baja hasta un par de poleas de un eje inferior. En cada par, la polea exterior es loca y la interior es fija. Una barra con dos horquillas sujeta las dos correas.",
  parts: {
    drive: { name: "Tambores", note: "Un tambor grande y uno pequeño fijos en el eje de arriba, movidos por un motor. Siempre giran juntos a la misma velocidad." },
    out: { name: "Eje inferior", note: "Lleva las dos poleas interiores, que están fijas a él. Su velocidad depende de qué correa esté en su polea fija." },
    belt: { name: "Correas, horquilla y poleas locas", note: "Una barra con dos horquillas mueve las dos correas a la vez. Las dos poleas exteriores son locas. Una correa en una de ellas solo la hace girar sola." }
  },
  controls: { speed: { label: "Velocidad", options: { slow: "Lenta", fast: "Rápida" } } },
  readouts: { d: "Tambores", l: "Eje inferior" },
  how: [
    "El eje de arriba lleva un tambor grande y uno pequeño. Cada tambor tiene su propia correa que baja hasta un par de poleas. En cada par, la polea exterior es loca y la interior está fija al eje inferior.",
    "Una correa hace que el borde de su polea vaya tan deprisa como el borde de su tambor. El tambor pequeño mueve una polea grande, así que el eje inferior gira más despacio que los tambores. El tambor grande mueve una polea del mismo tamaño, así que el eje inferior sigue el ritmo de los tambores.",
    "Para cambiar de velocidad, las dos correas se mueven una polea hacia la derecha. Una correa sale de su polea fija mientras la otra entra, así que nunca se estorban. Prueba Lenta, luego Rápida, y fíjate en el eje inferior."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y de la descripción de Brown. Los tamaños, los cojinetes y el armazón son inventados. Brown no muestra cómo se mueven las correas. Las dos se mueven igual para cambiar de velocidad, así que aquí una barra con dos horquillas las mueve juntas.",
  values: {},
  text: "Para transmitir dos velocidades por medio de correas. Hay cuatro poleas en el eje inferior, las dos exteriores locas y las dos interiores fijas. La correa de la izquierda se muestra en su polea loca, la de la derecha en su polea fija; en consecuencia se transmite un movimiento lento al eje inferior. Cuando la correa de la derecha se pasa a su polea loca, y la de la izquierda a su polea fija, se transmite un movimiento más rápido."
});
