M507.tr(426, {
  title: "Máquina rotativa con pistones deslizantes",
  lede: "El vapor hace girar un cubo redondo dentro de una carcasa con dos abultamientos. Dos pistones planos entran y salen del cubo para llegar siempre a la pared. El vapor empuja los dos pistones a la vez, así que el eje gira de forma pareja.",
  alt: "Una carcasa sobre un pie, sin la tapa delantera. Un cubo redondo azul en el centro toca la carcasa a la izquierda y a la derecha. Dos barras naranjas salen del cubo, una hacia arriba hasta una cámara curva y otra hacia abajo hasta otra. Entran dos tubos a cada lado.",
  parts: {
    case: { name: "Cilindro", note: "La carcasa. Se abulta por arriba y por abajo del cubo, y se cierra hasta tocar el cubo a la izquierda y a la derecha. Esos dos puntos de contacto están quietos y bloquean el vapor." },
    hub: { name: "Cubo", note: "Un bloque redondo fijado al eje. Fíjate en su franja roja. Dos ranuras que tiene tallada sujetan los pistones." },
    vane: { name: "Pistones deslizantes", note: "Dos barras planas que se deslizan en ranuras del cubo. Cada una sale para llegar a la pared y vuelve a entrar para pasar los puntos de contacto." }
  },
  controls: { steam: { label: "El vapor de arriba entra por", options: { left: "Tubo izquierdo", right: "Tubo derecho" } } },
  readouts: { rpm: "Eje", out: "Pistón fuera" },
  closed: "Cilindro",
  how: [
    "Mira las dos cámaras curvas, una encima del cubo y otra debajo. Un pistón naranja cruza cada cámara como una puerta. El vapor entra detrás del pistón, con puntos azul oscuro, y lo empuja. Los puntos pálidos delante de él son vapor usado que va saliendo.",
    "A la izquierda y a la derecha la carcasa se cierra hasta tocar el cubo. El vapor no puede pasar por ahí. Pero los pistones sí deben pasar, así que se meten de nuevo en el cubo. Una vez que pasan, vuelven a salir hacia la cámara siguiente.",
    "Cada cámara tiene su propio tubo de entrada y su propio tubo de salida. Así los dos pistones reciben empuje a la vez, en lados opuestos del eje. Fíjate cuánto sobresale un pistón mientras da la vuelta. Luego cambia los tubos y el eje gira al revés. Elige Cerrado para ver la máquina como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La tapa delantera está quitada, y el vapor se dibuja como bolitas azules para que lo veas moverse. Brown no muestra qué empuja los pistones contra la pared, así que aquí simplemente la siguen. Durante un instante, mientras un pistón cruza la boca de un tubo, nada separa los dos tubos de esa cámara. Los tubos rectos, la curva exacta de la pared, las medidas y la elección del tubo son inventados.",
  text: "Otra forma de máquina rotativa, en la que hay dos topes fijos, D, D, dentro del cilindro, y los dos pistones, A, A, para poder pasar los topes, se hacen deslizar radialmente en ranuras del cubo, C, del eje principal, B. El vapor actúa sobre ambos pistones a la vez para producir la rotación del cubo y del eje. La admisión y la descarga se indican con flechas."
});
