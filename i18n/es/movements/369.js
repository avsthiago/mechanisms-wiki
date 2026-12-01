M507.tr(369, {
  title: "Péndulo cicloidal",
  lede: "Un péndulo cuyo cordón se enrolla contra dos mejillas curvas mientras oscila. Las mejillas doblan el camino de la lenteja del péndulo hasta darle una curva llamada cicloide. Así cada oscilación dura exactamente lo mismo, grande o pequeña, que es lo que necesita un reloj.",
  alt: "Una barra con dos mejillas curvas colgadas debajo, una a cada lado de un cordón. Una lenteja violeta en el cordón oscila a lo largo de una curva de puntos, y el cordón se apoya en una mejilla en cada extremo de la oscilación. Delante, un péndulo pálido de cordón recto oscila para comparar.",
  parts: {
    cheeks: { name: "Mejillas", note: "Dos placas curvas fijas bajo la barra. Sus bordes están cortados en forma de cicloide, la curva que traza un punto del borde de una rueda que rueda." },
    cord: { name: "Cordón", note: "Cuelga de la barra entre las mejillas. Cuando la lenteja oscila hacia fuera, el cordón se apoya en una mejilla, así que la parte que oscila se acorta." },
    bob: { name: "Lenteja del péndulo", note: "El peso. Recorre la curva de puntos, que también es una cicloide. Fíjate en que tarda lo mismo en cada oscilación." },
    ghost: { name: "Péndulo simple", note: "Un péndulo común de la misma longitud con un cordón recto, que oscila desde una clavija delante. Está para comparar." }
  },
  controls: { amp: { label: "Tamaño de la oscilación", options: { small: "Pequeña", mid: "Media", large: "Grande" } } },
  readouts: { cyc: "Oscilación cicloidal", circ: "Oscilación simple" },
  how: [
    "La lenteja del péndulo oscila de un lado a otro. Cerca de los extremos de su recorrido, el cordón se apoya en una de las mejillas curvas. Solo puede oscilar la parte que queda debajo de la mejilla, así que la lenteja sube más empinada que con un cordón simple.",
    "En un péndulo simple, una oscilación grande tarda un poco más que una pequeña. Las mejillas lo arreglan. Hacen que la lenteja siga una cicloide, y en esa curva la pendiente siempre tira hacia atrás en proporción a la distancia al centro. Así una oscilación amplia va más rápido en la medida justa, y cada oscilación dura lo mismo.",
    "Las dos lecturas miden una oscilación completa, de ida y vuelta. Prueba Pequeña, luego Grande. El tiempo de la cicloide se mantiene igual. El péndulo simple se vuelve más lento y se queda atrás respecto a la lenteja."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La clavija y el péndulo simple pálido de delante se añadieron para comparar. La barra se muestra sola, sin la pared o la caja de reloj a la que iría fijada. El tiempo de una oscilación se inventó. El aire y el roce se dejaron fuera, así que las oscilaciones nunca se apagan.",
  values: { "timing": "midiendo" },
  text: "Superficies cicloidales, que hacen que el péndulo se mueva en una curva cicloidal, haciendo las oscilaciones isócronas o de igual duración."
});
