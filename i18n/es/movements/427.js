M507.tr(427, {
  title: "Máquina rotativa con eje excéntrico",
  lede: "En esta máquina de vapor el eje no está en el centro del cilindro. Su cubo toca la pared por arriba y deja un hueco ancho por abajo. Dos pistones cruzan el hueco, y el vapor los empuja en círculo.",
  alt: "Un cilindro redondo sobre un pie con dos tubos arriba, sin la tapa delantera. Un cubo azul está colocado alto dentro y toca la pared por arriba. Dos barras naranjas van desde un pasador en el centro del cilindro, a través de barras redondas amarillas del cubo, hasta la pared.",
  parts: {
    case: { name: "Cilindro", note: "La carcasa redonda con dos tubos arriba. Está quieta. La tapa delantera está quitada para que veas el interior." },
    hub: { name: "Cubo", note: "Un tambor hueco fijado al eje. Fíjate en su franja roja. Está más alto que el centro del cilindro, así que toca la pared solo por arriba." },
    vane: { name: "Pistones", note: "Dos barras planas, cada una sujeta en un anillo alrededor de un pasador en el centro del cilindro. Siempre apuntan rectas hacia fuera desde ese centro, así que sus puntas siempre llegan a la pared." },
    pack: { name: "Empaquetaduras rodantes", note: "Dos barras redondas colocadas en el cubo. Cada pistón se desliza a través de una. La barra redonda pivota un poco para que el pistón se incline mientras gira el cubo." }
  },
  controls: { steam: { label: "El vapor entra por", options: { left: "Tubo izquierdo", right: "Tubo derecho" } } },
  readouts: { rpm: "Eje", out: "Pistón fuera" },
  closed: "Cilindro",
  how: [
    "Mira el cubo azul. Su eje está por encima del centro del cilindro. Así el cubo toca la pared por arriba, entre los dos tubos, y deja un hueco ancho por toda la parte de abajo.",
    "Los pistones naranjas no están fijados al cubo. Cada uno está sujeto en un anillo alrededor de un pasador en el centro mismo del cilindro. Eso mantiene su punta rozando la pared todo el camino. El cubo se lleva los pistones consigo. Al girar, entran y salen por las barras redondas amarillas.",
    "El vapor entra por un tubo y empuja un pistón por el hueco ancho hasta el otro tubo. Los puntos azul oscuro son vapor nuevo y los pálidos son vapor usado. Los puntos encerrados entre los dos pistones se expanden y se vuelven más pálidos a medida que crece su cámara. Fíjate cuánto sobresale un pistón del cubo. Luego cambia los tubos. Elige Cerrado para ver la máquina como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La tapa delantera está quitada, y el vapor se dibuja como bolitas azules para que lo veas moverse. El pasador del centro pertenece a esa tapa, así que se dibuja gris y transparente. Brown dibuja los dos pistones en una sola línea recta. Solo se alinean dos veces en cada vuelta, así que el modelo empieza en otro momento. Las medidas, la forma del pie y la elección del tubo son inventadas.",
  text: "Otra máquina rotativa, en la que el eje B trabaja en cojinetes fijos excéntricos respecto al cilindro. Los pistones, A, A, están ajustados para entrar y salir de ranuras del cubo, C, que es concéntrico con el eje, pero siempre son radiales respecto al cilindro, manteniéndose así por anillos (mostrados con puntos) que encajan en cubos de las tapas del cilindro. Los pistones se deslizan a través de empaquetaduras rodantes, a, a, en el cubo, C."
});
