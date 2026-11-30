M507.tr(277, {
  title: "Trinquete del tambor de un revólver",
  lede: "Al echar atrás el martillo de este revólver, también gira su tambor. Un pequeño dedo del martillo, llamado uña, empuja un trinquete en la parte trasera del tambor. Cada vez que se echa atrás el martillo, la siguiente cámara gira hasta arriba, lista para disparar.",
  alt: "A la izquierda, la parte trasera de un gran tambor redondo vista de lado, con un anillo de dientes de sierra en su cara trasera. A la derecha, un martillo que gira sobre un pasador. Un dedo delgado cuelga de un pasador bajo en el martillo y llega hasta los dientes. Un resorte delgado, de un bloque fijo de arriba, aprieta el dedo contra los dientes.",
  parts: {
    hammer: { name: "Martillo", note: "Se balancea hacia atrás sobre su pasador cuando tiras de él con el pulgar. El pequeño agujero oscuro muestra que gira." },
    hand: { name: "Uña", note: "Un dedo delgado que empuja, llamado uña, sobre un pasador bajo del martillo. Cuando el martillo va atrás, sube y empuja un diente. Fíjate en su punta." },
    spring: { name: "Resorte", note: "Un resorte plano y delgado fijo por arriba. Mantiene el dedo apretado contra los dientes." },
    ratchet: { name: "Trinquete", note: "Seis dientes de sierra en la parte trasera del tambor, uno por cada cámara. Cada diente tiene un lado empinado para que lo empuje el dedo." },
    cyl: { name: "Tambor", note: "Guarda seis disparos. El extremo rojo de la cámara muestra cuánto ha girado." }
  },
  controls: { cock: { label: "Martillo echado atrás", presets: { "0": "Abajo", "50": "A medias", "100": "Del todo" } } },
  readouts: { ch: "Cámara de arriba", turn: "Ha girado" },
  speed: { label: "Disparos por minuto", unit: "" },
  how: [
    "Echa atrás el martillo y se balancea sobre su pasador. En la parte baja del martillo hay un pasador que lleva un dedo delgado. Cuando el martillo se balancea hacia atrás, ese pasador sube, y el dedo sube con él.",
    "Un resorte aprieta la punta del dedo contra los dientes de sierra de la parte trasera del tambor. Al subir, la punta encuentra el lado empinado de un diente y lo empuja, así que el tambor gira un sexto de vuelta. Cuando el martillo cae, el dedo se desliza hacia abajo por el lado inclinado del diente siguiente y se encaja detrás de él, listo para el próximo disparo.",
    "Haz una pausa y mueve despacio el control del martillo desde abajo hasta del todo atrás. Fíjate en cómo el dedo levanta el diente. Luego vuelve a bajarlo y mira cómo el dedo salta sobre un diente mientras el tambor se queda quieto."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa del armazón, la base, el bloque que sujeta el resorte y el cojinete delantero del tambor son inventados. El contorno del martillo está calcado del dibujo. En un revólver de verdad, un tope bloquea el tambor después de cada giro y un muelle real lanza el martillo hacia delante; ambos se han dejado fuera, y aquí el tambor se queda donde lo deja el dedo. Aquí el extremo del resorte está fijo en un punto del dedo; en un arma de verdad se desliza un poco por él. El gatillo y el eslabón de la parte baja del martillo también se han dejado fuera.",
  values: {},
  text: "Invención del coronel Colt para obtener el movimiento del tambor de un arma de fuego de repetición al amartillar el martillo. Al echar atrás el martillo para amartillarlo, el gancho, a, unido a la báscula, actúa sobre el trinquete, b, de la parte trasera del tambor. Un resorte, c, mantiene el gancho apretado contra el trinquete."
});
