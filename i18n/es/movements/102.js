M507.tr(102, {
  title: "Tornillo y tuerca",
  lede: "Un perno tiene un resalte enrollado como una rampa en espiral. Cuando el perno gira y se impide que la tuerca gire, la tuerca se desliza por el perno en línea recta. Así es como una manivela que gira produce un empuje o un tirón recto.",
  alt: "Un perno vertical con una gran cabeza de seis lados arriba y una rosca espiral gruesa debajo. Una gran tuerca de seis lados está en la rosca cerca de abajo. Un brazo pequeño de la tuerca se desliza por una barra vertical, así que la tuerca no puede girar. Una franja roja marca la cabeza del perno.",
  parts: {
    bolt: { name: "Perno", note: "Una barra con un resalte espiral grueso, llamado rosca, y una cabeza de seis lados. Fíjate en la franja roja bajo la cabeza para contar sus vueltas." },
    nut: { name: "Tuerca", note: "Un bloque de seis lados con una ranura espiral por dentro que encaja en la rosca. Un brazo pequeño le impide girar, así que sube y baja por el perno. Fíjate en la marca roja del brazo." },
    guide: { name: "Barras guía", note: "Dos barras verticales. Una pasa por el brazo de la tuerca, así que la tuerca solo puede moverse recta hacia arriba o hacia abajo." }
  },
  controls: { pitch: { label: "Rosca", options: { fine: "Fina", coarse: "Gruesa" } } },
  readouts: { turns: "Perno", dist: "Avance de la tuerca" },
  how: [
    "Gira el perno y la tuerca se desliza por él, pero no gira. Un brazo de la tuerca se desliza por una barra vertical, así que la tuerca solo puede ir recta hacia arriba o hacia abajo. Cada vez que el perno da una vuelta, la tuerca avanza la distancia que hay de un resalte de la rosca al siguiente.",
    "Esa distancia se llama paso. Las lecturas lo muestran: la distancia que ha avanzado la tuerca es el número de vueltas por el paso. Un tornillo cambia el giro en un empuje recto, y puede empujar con muchísima fuerza, porque la tuerca avanza solo un poco por cada vuelta. Cuando la tuerca se acerca a la cabeza, el modelo gira el perno al otro lado para que la tuerca vuelva.",
    "Prueba Fina, luego Gruesa. Fíjate en la marca roja del brazo y cuenta las vueltas del perno. ¿Qué rosca hace avanzar más la tuerca en cada vuelta?"
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo el perno y la tuerca. La placa que sujeta la cabeza del perno, las dos barras, el brazo de la tuerca, la base, las medidas y las dos opciones de rosca son inventadas. La tuerca se muestra maciza, así que no se dibuja su rosca interior. El modelo hace girar el perno al revés cuando la tuerca se acerca a un extremo, para que puedas seguir mirando.",
  values: { " turns": " vueltas" },
  text: "Perno de tornillo y tuerca comunes; movimiento rectilíneo obtenido a partir de un movimiento circular."
});
