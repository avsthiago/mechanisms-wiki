M507.tr(425, {
  title: "Máquina rotativa excéntrica",
  lede: "Esta máquina de vapor no tiene un pistón que suba y baje. Un pistón redondo está colocado descentrado en el eje y toca la pared del cilindro en un solo punto. El vapor lo empuja por un lado y hace girar el eje una y otra vez.",
  alt: "Un cilindro redondo sobre un pie, dibujado sin la tapa delantera. Dentro, un gran disco naranja está descentrado en un eje y toca la pared por abajo. Una placa amarilla baja desde una ranura alta de la parte de arriba y se apoya en el disco, entre dos tubos.",
  parts: {
    case: { name: "Cilindro", note: "La carcasa redonda con un tubo a cada lado de la parte de arriba. Está quieta. La tapa delantera está quitada para que veas el interior." },
    piston: { name: "Pistón", note: "Un disco redondo fijado descentrado en el eje. Fíjate en su franja roja. Siempre toca la pared en un punto, y ese punto da la vuelta." },
    gate: { name: "Placa deslizante", note: "Una placa que se desliza arriba y abajo en una ranura entre los dos tubos. Se apoya en el pistón y mantiene separado el vapor nuevo del vapor usado." }
  },
  controls: { steam: { label: "El vapor entra por", options: { left: "Tubo izquierdo", right: "Tubo derecho" } } },
  readouts: { rpm: "Eje", lift: "Placa levantada" },
  closed: "Cilindro",
  how: [
    "Mira el pistón naranja. El eje no pasa por su centro, así que el pistón gira descentrado. Siempre toca la pared del cilindro en un punto, y ese punto da la vuelta a la pared.",
    "Una placa amarilla baja desde arriba y se apoya en el pistón. La placa y el punto de contacto dividen el espacio en dos cuartos. El vapor entra junto a la placa y llena un cuarto, que se ve con puntos azul oscuro. No puede pasar la placa, así que empuja el pistón y lo hace girar. Los puntos pálidos del otro cuarto son vapor usado, que sale por el otro tubo.",
    "La placa debe subir y bajar una vez en cada vuelta para dejar pasar el pistón por debajo. La lectura muestra cuánto está levantada. Ahora deja entrar el vapor por el tubo izquierdo. Los cuartos se intercambian y el eje gira al revés. Elige Cerrado para ver la máquina como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La tapa delantera está quitada, y el vapor se dibuja como bolitas azules para que lo veas moverse. Brown no muestra qué sujeta la placa contra el pistón, así que aquí simplemente lo sigue. Las medidas, la forma del pie y la elección del tubo son inventadas.",
  text: "Una de las muchas formas de máquina rotativa. A es el cilindro, con el eje B pasando por su centro. El pistón C es simplemente una excéntrica fija al eje que trabaja en contacto con el cilindro en un punto. La admisión y la descarga del vapor se hacen como indican las flechas, y la presión del vapor sobre un lado del pistón produce su rotación y la del eje. El tope deslizante D, entre las lumbreras de admisión y de descarga, se aparta del camino del pistón para dejarlo pasar."
});
