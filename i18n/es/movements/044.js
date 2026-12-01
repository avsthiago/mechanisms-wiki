M507.tr(44, {
  title: "Engranajes escalonados",
  lede: "Cada engranaje está hecho de varios engranajes delgados fijados uno junto a otro, cada uno girado un poco respecto al de al lado, así que los dientes forman escalones como una escalera. Cuando un diente de un engranaje delgado suelta, un diente del siguiente ya está empujando, así que el empuje nunca se interrumpe. Engranajes fuertes y suaves como estos movían las hélices de los barcos.",
  alt: "Dos engranajes anchos vistos de canto, uno sobre otro, en ejes horizontales sujetos entre dos postes. Cada uno está hecho de cuatro engranajes delgados puestos uno junto a otro, con los dientes de cada uno colocados algo más allá que los del anterior. Una hilera de dientes del engranaje de arriba es roja.",
  parts: {
    drive: { name: "Engranaje motriz", note: "El engranaje de arriba. Son varios engranajes delgados fijados juntos, cada uno girado una parte de diente respecto al de al lado." },
    driven: { name: "Engranaje conducido", note: "El engranaje de abajo. Sus escalones van en sentido contrario, así que cada engranaje delgado encaja con el de arriba." },
    tooth: { name: "Dientes marcados", note: "Un diente de cada engranaje delgado está pintado de rojo. Fíjate cómo llegan al lugar de encuentro uno tras otro." }
  },
  controls: { steps: { label: "Engranajes delgados en cada engranaje" } },
  readouts: { in: "Motriz", out: "Conducido" },
  how: [
    "El engranaje de arriba gira y sus dientes empujan al engranaje de abajo en sentido contrario. Los dos engranajes tienen el mismo tamaño, así que giran a la misma velocidad. Un signo menos en el indicador significa el otro sentido.",
    "Sigue los dientes rojos. No llegan al engranaje de abajo todos juntos. El de un extremo llega primero, luego su vecino, luego el siguiente. Cada engranaje delgado recoge el empuje justo después del anterior. Así siempre entra en su sitio un diente nuevo, y el empuje se mantiene constante.",
    "Con un solo engranaje liso, cada diente se encuentra con su pareja a lo largo de toda su longitud a la vez, con un pequeño golpe. Prueba 1, luego 2, luego 4, y mira cómo llegan los dientes rojos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que muestra cuatro engranajes delgados en cada engranaje. Los postes, la base, los tamaños y el número de dientes son inventados. La opción de 1 o 2 engranajes delgados se añadió para comparar.",
  values: {},
  text: "Un tipo de engranaje que se usa para transmitir una gran fuerza y dar un apoyo continuo a los dientes. Cada rueda se compone de dos, tres o más engranajes rectos distintos. Los dientes, en vez de estar alineados, se disponen en escalones para dar un apoyo continuo. Este sistema se usa a veces para mover hélices de tornillo y a veces, con una cremallera de carácter similar, para mover las mesas de grandes máquinas cepilladoras de hierro."
});
