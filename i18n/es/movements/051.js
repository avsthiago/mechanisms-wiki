M507.tr(51, {
  title: "Junta universal",
  lede: "Una junta universal deja que un eje haga girar a otro que lo encuentra en ángulo. Cada eje termina en una horquilla de pletina pesada y plana, abierta por el lado lejano. Una cruz unida con pasadores entre las dos horquillas las une, así que el giro pasa por el codo.",
  alt: "Dos ejes bajan inclinados hacia la izquierda y hacia la derecha, como un tejado poco inclinado. Cada uno se ensancha en una horquilla de pletina ancha y plana que se curva como un óvalo pero queda abierta por el extremo lejano. Las dos horquillas se cruzan, y una cruz plana y pesada con cuatro extremos anchos está unida con pasadores entre ellas, en las puntas de las horquillas. Cada eje termina en un pequeño cojinete sobre un poste y lleva un puntero rojo.",
  parts: {
    drive: { name: "Eje motriz", note: "Gira a velocidad constante. Su horquilla está unida con pasadores a dos extremos de la cruz. Fíjate en su puntero rojo." },
    driven: { name: "Eje conducido", note: "Su horquilla está unida con pasadores a los otros dos extremos de la cruz. Fíjate cómo su puntero rojo se adelanta y se retrasa cuando la junta está doblada." },
    cross: { name: "Cruz", note: "Una pieza plana con cuatro brazos, estrecha en el medio y ancha en los extremos. Dos extremos están unidos con pasadores en cada horquilla, así que las horquillas pueden inclinarse una respecto a la otra y seguir girando juntas." }
  },
  controls: { bend: { label: "Curva entre los ejes", presets: { 0: "Recto", 20: "Un poco curvo", 40: "Como en el dibujo" } } },
  readouts: { in: "Motriz", out: "Conducido" },
  how: [
    "El eje de la izquierda gira, y su horquilla lleva consigo dos extremos de la cruz. Los otros dos extremos están unidos con pasadores a la horquilla del eje de la derecha, así que ese eje también tiene que girar. Cada horquilla puede balancearse sobre su propio par de pasadores. El lado abierto de cada horquilla deja espacio para que la otra horquilla pase. Eso es lo que permite que los dos ejes se encuentren en ángulo.",
    "Cuando los ejes están en línea recta, los dos giran a la misma velocidad. Cuando están doblados, el eje conducido sigue dando una vuelta por cada vuelta del eje motriz, pero no de forma pareja. Dos veces en cada vuelta va más rápido que el eje motriz, y dos veces va más lento. La cruz tiene que bambolearse al girar, y el bamboleo empuja al eje conducido hacia delante y luego lo deja caer hacia atrás.",
    "Prueba Recto, luego Un poco curvo, luego Como en el dibujo. Fíjate en el indicador Conducido y en los dos punteros rojos. Cuanto más se dobla la junta, más oscila la velocidad."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown solo muestra los dos extremos de eje, sus horquillas y la cruz. Los cojinetes, los postes y la base, los punteros rojos y todos los tamaños son inventados. El control de curva se añadió para mostrar qué cambia el ángulo.",
  values: {},
  text: "Dos clases de juntas universales."
});
