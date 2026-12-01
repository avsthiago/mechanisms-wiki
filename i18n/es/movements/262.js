M507.tr(262, {
  title: "Cono excéntrico y rodillo, vista de extremo",
  lede: "Un cono está fijo y descentrado en un tornillo, y un rodillo pequeño se aprieta contra él. Al girar el tornillo, el rodillo acelera y frena una vez por vuelta. El tornillo también avanza poco a poco, así que el rodillo va bajando por el cono y gira cada vez más despacio.",
  alt: "Visto de frente: una cara grande y redonda de cono con un cubo redondo más pequeño en la parte baja, por donde pasa el tornillo. Un rodillo pequeño está encima del cono, sujeto por una horquilla en una varilla con resorte de un brazo fijo. Detrás, la tuerca sobre su pedestal.",
  parts: {
    screw: { name: "Eje del tornillo", note: "Gira a velocidad constante. Su rosca pasa por una tuerca fija, así que cada vuelta también lo hace avanzar un poco." },
    cone: { name: "Cono", note: "Fijo en el tornillo, pero descentrado, así que se bambolea al girar. La línea oscura es el camino que el rodillo ha recorrido sobre él." },
    roller: { name: "Rodillo", note: "Apretado hacia abajo contra el cono y movido por él. Fíjate en la franja oscura de su cara para verlo acelerar y frenar." },
    holder: { name: "Soporte del rodillo y resorte", note: "Una horquilla que lleva el eje del rodillo. Su varilla se desliza arriba y abajo en una guía, y el resorte la presiona hacia abajo." },
    nut: { name: "Tuerca", note: "Se queda quieta. El tornillo pasa por ella dando vueltas, y eso mueve el eje y el cono hacia un lado." }
  },
  controls: { e: { label: "Cono descentrado por", presets: { "0": "Centrado", "9": "Como en el dibujo", "14": "Más" } } },
  readouts: { roll: "Rodillo", h: "Altura", mv: "Cono desplazado" },
  viewLabels: { "3d": "Extremo", front: "Lado", side: "3D" },
  how: [
    "Visto de frente, el cono parece un círculo grande, y el tornillo lo atraviesa por debajo del centro. Al girar, el lado que está bajo el rodillo se aleja más y luego vuelve. El rodillo sube y baja con él.",
    "El rodillo es movido por la superficie que toca. Cuando el lado lejano del cono está bajo él, esa superficie está lejos del tornillo y se mueve deprisa, así que el rodillo gira deprisa. Media vuelta después, el lado cercano está bajo él y el rodillo gira despacio. La rosca del tornillo pasa por una tuerca fija, así que el cono también avanza un poco en cada vuelta. El rodillo acaba en una parte más delgada y gira más despacio en conjunto.",
    "Fíjate en que las lecturas de Rodillo y Altura suben y bajan juntas una vez por vuelta. Cada bajada es un poco mayor que cada subida, porque el cono se hace más delgado bajo el rodillo. Prueba Centrado, y el rodillo gira a velocidad constante y solo frena muy suavemente."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La horquilla, la varilla, el resorte y el poste y el brazo que los sujetan son inventados; Brown solo dice que un resorte o un peso presiona el rodillo hacia abajo. Brown dice que el rodillo también cambia de dirección. Con el cono solo un poco descentrado, como él lo dibuja, el rodillo nunca gira hacia atrás; lo que va y viene es el propio rodillo, que sube y baja, con cada bajada más larga que cada subida. Cuando el rodillo se acerca al extremo pequeño, el modelo empieza el recorrido otra vez.",
  values: {},
  text: "La primera de estas figuras es una vista de extremo, y la segunda una vista lateral, de una disposición de mecanismos para obtener una serie de cambios de velocidad y de dirección. D es un tornillo en el que está colocado excéntricamente el cono, B, y C es un rodillo de fricción que es presionado contra el cono por un resorte o un peso. El movimiento giratorio continuo, a velocidad uniforme, del tornillo, D, que lleva el cono excéntrico, da una serie de cambios de velocidad y de dirección al rodillo, C. Se comprenderá que en cada revolución del cono el rodillo presionaría contra una parte distinta del cono, y que describiría en él una espiral del mismo paso que el tornillo, D. El rodillo, C, recibiría un movimiento de vaivén, siendo el movimiento en un sentido más corto que en el otro."
});
