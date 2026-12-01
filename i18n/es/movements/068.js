M507.tr(68, {
  title: "Diente único y rueda con muescas",
  lede: "Una rueda con un solo diente hace girar una rueda con muescas, una muesca cada vez. Entre empujones, el borde redondo de la primera rueda mantiene quieta la rueda con muescas. Así no hace falta ningún seguro más para detenerla.",
  alt: "Dos discos de tamaño parecido, uno junto al otro, en ejes cortos de una placa vertical. El disco de la izquierda tiene un diente pequeño y rojo en el borde. El disco de la derecha tiene pequeñas muescas alrededor del borde, con un hueco poco profundo entre cada par. El disco de la izquierda es el motor.",
  parts: {
    drive: { name: "Engranaje motor", note: "Un disco redondo con un solo diente pequeño en el borde. Gira a velocidad constante. Fíjate en cómo el diente rojo se mete en una muesca una vez por vuelta." },
    driven: { name: "Engranaje conducido", note: "Tiene pequeñas muescas alrededor del borde, con un hueco poco profundo entre cada par. La franja oscura muestra cuánto ha girado." }
  },
  readouts: { in: "Engranaje motor", out: "Engranaje conducido" },
  how: [
    "La rueda de la izquierda gira a velocidad constante. Una vez por vuelta, su diente se mete en una muesca de la rueda de la derecha. Empuja esa rueda una muesca y luego vuelve a salir.",
    "El resto del tiempo la rueda de la derecha no puede moverse. Uno de sus huecos encaja bien alrededor del borde de la rueda de la izquierda, que sigue girando dentro de él. Junto al diente, el borde está rebajado un poco. Eso deja que las esquinas de la rueda con muescas pasen mientras se mueve.",
    "Mira las dos lecturas. Cada vuelta de la rueda de la izquierda mueve la rueda de la derecha exactamente una muesca. Baja la velocidad al mínimo para ver cómo entra y sale el diente."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa que sujeta los ejes y los tamaños son inventados. Los rebajes junto al diente y la curva de los huecos se calcularon para que el diente mueva la rueda exactamente una muesca y nada roce. Como en uno real, el diente da a la rueda un pequeño golpe al entrar.",
  values: { " turns": " vueltas", " notch": " muesca", " notches": " muescas" },
  text: "El diente único, A, de la rueda motriz, B, actúa en las muescas de la rueda C, y hace girar a esta la distancia de una muesca en cada revolución de C. En este movimiento no es necesario ningún tope, pues la rueda motriz, B, sirve de seguro al encajar en los huecos cortados en la circunferencia de la rueda C, entre sus muescas."
});
