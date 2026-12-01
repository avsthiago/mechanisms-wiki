M507.tr(108, {
  title: "Cilindro de ranuras cruzadas",
  lede: "Un cilindro tiene dos ranuras que lo rodean en sentidos opuestos, así que se cruzan. Un puntero pequeño va por la ranura y se desliza arriba y abajo por una barra. El cilindro solo gira en un sentido, pero el puntero sube y luego vuelve a bajar a una velocidad pareja.",
  alt: "Un cilindro vertical entre una placa de arriba y una placa de abajo, con ranuras oscuras que se cruzan sobre su superficie formando rombos. Debajo hay un engranaje. Una barra a la izquierda lleva un bloque deslizante con un brazo que termina en un puntero rojo que toca el cilindro.",
  parts: {
    cyl: { name: "Cilindro con ranuras", note: "La pieza motriz. Sus ranuras oscuras lo rodean en los dos sentidos y se unen en los extremos, así que forman una sola pista larga y cerrada. El engranaje de debajo lo hace girar." },
    shoe: { name: "Puntero", note: "Una zapata con punta que va por la ranura. Míralo: es empujado hacia arriba en un sentido, y luego hacia abajo en el otro. Es lo bastante largo para no tomar el camino equivocado donde las ranuras se cruzan." },
    carriage: { name: "Bloque deslizante", note: "Un bloque que se desliza por la barra vertical y lleva el puntero. Solo puede moverse recto hacia arriba y hacia abajo." }
  },
  controls: { turns: { label: "Ranuras", options: { "2": "Muy separadas", "3": "Medias", "4": "Juntas" } } },
  readouts: { t: "Cilindro", s: "Puntero" },
  how: [
    "Mira el puntero rojo. Está en una ranura del cilindro, y el bloque al que está fijado solo puede deslizarse arriba y abajo por la barra. Al girar el cilindro, la ranura empuja el puntero a lo largo.",
    "Una ranura sube por el cilindro como una rosca de tornillo. Cuando llega al extremo, se curva y vuelve a bajar en el otro sentido. Así el puntero es llevado hasta arriba, y luego otra vez hasta abajo, a la misma velocidad pareja. Donde las dos ranuras se cruzan, el puntero sigue recto.",
    "El cilindro nunca cambia de sentido. Prueba Muy separadas, luego Juntas. Las ranuras juntas necesitan más vueltas para cada viaje, así que el puntero se mueve más despacio."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El armazón, la barra, el bloque deslizante, el engranaje y todas las medidas son inventados. Brown muestra ranuras cortadas. Aquí están dibujadas como bandas oscuras en relieve, con el puntero apoyado en ellas. Las ranuras tienen las esquinas redondeadas en los extremos para que el puntero gire con suavidad. La elección de cuánto se separan las ranuras se añadió.",
  values: { " turns": " vueltas" },
  text: "Movimiento rectilíneo alternativo uniforme a partir del movimiento giratorio uniforme de un cilindro, en el que se cortan roscas o ranuras inversas, que forzosamente se cruzan dos veces en cada revolución. Un punto introducido en la ranura recorrerá el cilindro de un extremo al otro."
});
