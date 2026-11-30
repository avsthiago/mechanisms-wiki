M507.tr(445, {
  title: "Columna de agua oscilante",
  lede: "El agua cae de un tubo pequeño sobre un plato redondo dentro de un tubo más ancho. Nada se mueve en él, y aun así el agua late sola. Cada pulso empuja el agua del tubo pequeño por encima del depósito del que venía.",
  alt: "Dibujo en corte. Un canal de la izquierda termina en un tubo pequeño y vertical con un agujero redondo en el suelo. Un chorro cae del agujero a un tubo más ancho de abajo. Se extiende sobre un plato redondo en un tallo y cae por su borde por todos lados, a una poza que sale hacia la derecha.",
  parts: {
    upper: { name: "Canal y tubo de arriba", note: "Trae agua del depósito. El tubo pequeño de su extremo tiene un agujero redondo en el suelo." },
    lower: { name: "Tubo de abajo", note: "Un tubo más ancho con un agujero arriba, bajo el agujero de arriba. El agua sale por abajo a la derecha." },
    plate: { name: "Plato redondo", note: "Está bajo el chorro que cae. El agua se amontona en él formando un cono, hasta que el cono llega al agujero de arriba. La mancha roja marca su borde." }
  },
  controls: { sup: { label: "Agua suministrada", options: { low: "Poca", medium: "Media", high: "Mucha" } } },
  speed: { label: "Velocidad del tiempo" },
  readouts: { col: "Columna", cone: "Cono", cyc: "Pulsos" },
  closed: "Tubos",
  how: [
    "El agua corre por el canal y cae por el agujero del tubo pequeño. Cae sobre el plato redondo y se extiende como un paraguas. Cae por el borde por todos lados a la poza de abajo.",
    "El agua que cae se va amontonando poco a poco en el plato formando un cono. El cono crece, alto y estrecho, hasta que llega al agujero y lo tapona. El agua del canal largo sigue moviéndose, así que se acumula en el tubo pequeño, más alta que el depósito. Luego su peso revienta el cono, el chorro vuelve a caer y empieza un nuevo pulso.",
    "Fíjate en que la lectura de la columna sube por encima de cero cada vez que se tapona el agujero. Prueba poca agua, luego mucha, y compara los pulsos. Elige Cerrado para ver los tubos como se ven por fuera."
  ],
  note: "Este modelo está reconstruido a partir de los dibujos y la descripción de Brown. Los tubos se dibujan cuadrados y cortados por el medio, y el tallo bajo el plato es inventado. La rapidez con que crece el cono, y cuánto puede aguantar antes de reventar, se eligieron para que el pulso funcione; Brown no da cifras. La subida y la bajada del agua en el canal se calculan a partir de su peso y su velocidad. La forma del cono y la salpicadura arriba del tubo pequeño se dibujan para parecerse a las figuras de Brown.",
  values: { " a min": " por min" },
  text: "Columna oscilante de D'Ectol, para elevar una parte de una caída de agua dada por encima del nivel del depósito o de la cabecera, por medio de una máquina cuyas partes son todas absolutamente fijas. Consta de un tubo superior y más pequeño, que se alimenta constantemente de agua, y de un tubo inferior y más grande, provisto de un plato circular debajo, concéntrico con el orificio que recibe el chorro del tubo de arriba. Al dejar que el agua descienda como se muestra en 445, se forma gradualmente un cono sobre el plato circular, como se muestra en 446, cono que sobresale en el tubo más pequeño de modo que detiene el flujo de agua hacia abajo; y al continuar el suministro regular desde arriba, la columna del tubo superior sube hasta que el cono del plato circular cede. Esta acción se renueva periódicamente y está regulada por el suministro de agua."
});
