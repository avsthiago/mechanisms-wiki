M507.tr(299, {
  title: "Escape de reloj antiguo",
  lede: "Una rueda con grandes dientes de sierra en su borde es arrastrada por un peso. Dos brazos de una varilla oscilante atrapan sus dientes por turnos, así que avanza un paso cada vez. Un péndulo en la varilla marca el ritmo. Los relojes antiguos medían el tiempo así.",
  alt: "Una banda vertical ancha, como una corona, con unos pocos dientes grandes de sierra cortados en su borde superior. Justo encima, una varilla apunta hacia ti, vista de frente como un pequeño círculo. Dos brazos cortos se abren hacia abajo desde la varilla, uno a cada lado. Un brazo llega a un diente del lado cercano de la banda y el otro a un diente del lado lejano. Un péndulo cuelga de la varilla por detrás de la banda.",
  parts: {
    wheel: { name: "Rueda de corona", note: "Sus dientes se alzan alrededor del borde como las puntas de una corona. Un peso, que no se ve, intenta hacerla girar. Fíjate en la franja roja, que da vueltas un paso cada vez." },
    verge: { name: "Varilla y brazos", note: "La varilla está tendida sobre la parte de arriba de la rueda. Un brazo cuelga entre los dientes del lado cercano y el otro entre los del lado lejano. Los brazos se llaman paletas." },
    pend: { name: "Péndulo", note: "Fijado a la varilla, así que los dos se balancean juntos. Su longitud decide lo deprisa que se balancean." }
  },
  controls: { len: { label: "Longitud del péndulo", presets: { "100": "Corto", "150": "Medio", "200": "Largo" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "Estás mirando a lo largo de la varilla oscilante. El peso hace girar la rueda de corona, así que los dientes más cercanos a ti van hacia la derecha y los del lado lejano hacia la izquierda. Un diente cercano presiona un brazo y lo aparta. Eso hace girar la varilla y baja el otro brazo entre los dientes del lado lejano.",
    "El primer brazo sube hasta que su diente se escapa por el extremo. La rueda salta hacia delante, pero de inmediato un diente lejano cae sobre el segundo brazo. Ese diente empuja la varilla hacia el otro lado. El péndulo no se detiene de golpe, así que por un momento el brazo incluso empuja la rueda hacia atrás. Cada empujón y cada escape es un pulso, y la rueda avanza un diente por cada dos pulsos.",
    "El péndulo decide cuánto dura cada oscilación. Un péndulo largo oscila más despacio, así que los pulsos están más separados y la rueda gira más despacio. Prueba Corto y luego Largo, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo la banda de dientes y los dos brazos sobre su varilla. El péndulo, los postes, la base, el eje bajo la rueda y los tamaños son inventados, y el peso que hace girar la rueda se ha dejado fuera. Los brazos son un poco más cortos de lo que los dibuja Brown, para que cada diente sea atrapado a tiempo. Hay que dar un impulso al péndulo para que empiece, como en un reloj de verdad. El roce que mantiene estable la oscilación es una simple suposición.",
  values: { " a min": " por min" },
  text: "Un escape de reloj antiguo."
});
