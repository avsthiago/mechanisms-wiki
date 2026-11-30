M507.tr(41, {
  title: "Engranajes de dientes inclinados",
  lede: "Dos engranajes con los dientes tallados en diagonal se pasan el giro de un eje al siguiente. Cada diente se desliza dentro de su pareja poco a poco, en vez de entrar de golpe. Así funcionan con más suavidad y en más silencio que los engranajes de dientes rectos.",
  alt: "Dos engranajes iguales vistos de canto, uno sobre otro, en ejes horizontales sujetos entre dos postes. Sus dientes cruzan el borde en diagonal y encajan donde se juntan los engranajes. Un diente del engranaje de arriba es rojo.",
  parts: {
    drive: { name: "Engranaje motriz", note: "El engranaje de arriba. Sus dientes cruzan el borde en diagonal, como parte de una rosca de tornillo." },
    driven: { name: "Engranaje conducido", note: "El engranaje de abajo. Sus dientes se inclinan en sentido contrario, así que encajan con los de arriba donde se juntan." },
    tooth: { name: "Diente marcado", note: "Un diente pintado de rojo. Fíjate cuando pasa por el lugar donde se juntan los engranajes." }
  },
  controls: { teeth: { label: "Dientes", options: { slant: "Inclinados", straight: "Rectos" } } },
  readouts: { in: "Motriz", out: "Conducido" },
  how: [
    "El engranaje de arriba gira y sus dientes empujan al engranaje de abajo en sentido contrario. Los dos engranajes tienen el mismo tamaño, así que giran a la misma velocidad. Un signo menos en el indicador significa el otro sentido.",
    "Mira dónde se juntan los engranajes. Un diente inclinado toca primero a su pareja por un extremo. El punto de contacto se desliza luego a lo largo del diente hasta el otro extremo. Antes de que ese diente suelte, el siguiente ya ha empezado. Así siempre hay algún diente que lleva el empuje. Los engranajes así se llaman engranajes helicoidales. La inclinación tiene un precio: también empuja cada engranaje de lado a lo largo de su eje, así que los ejes deben estar bien sujetos.",
    "Un diente recto se encuentra con su pareja a lo largo de toda su longitud a la vez, con un pequeño golpe. Prueba Rectos, luego Inclinados, y mira cómo el diente rojo pasa por el lugar de encuentro."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown solo muestra los dos engranajes en sus ejes. Los postes, la base, los tamaños, la inclinación y el número de dientes son inventados. Brown dibuja los dos engranajes con los dientes inclinados hacia el mismo lado, pero para encajar tienen que inclinarse en sentidos opuestos, y el modelo lo muestra así. Los dientes rectos se añadieron para comparar.",
  values: {},
  text: "Movimiento giratorio convertido en giratorio. Los dientes de estos engranajes, al ser oblicuos, dan un apoyo más continuo que los engranajes rectos ordinarios."
});
