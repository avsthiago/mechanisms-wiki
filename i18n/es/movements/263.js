M507.tr(263, {
  title: "Cono excéntrico y rodillo, vista lateral",
  lede: "Un tornillo lleva un cono, fijo y descentrado, y avanza despacio a través de una tuerca. Un rodillo pequeño apretado contra el cono es movido por él. Su velocidad sube y baja en cada vuelta, y va bajando poco a poco mientras el cono se desplaza bajo él.",
  alt: "Visto de lado: un cono tumbado con su extremo grande a la izquierda, sobre un tornillo largo. El tornillo va hacia la derecha a través de una tuerca sobre un pedestal. Un rodillo pequeño sobre una horquilla con resorte descansa encima del cono, cerca de su extremo grande.",
  parts: {
    screw: { name: "Eje del tornillo", note: "Gira a velocidad constante. Su rosca pasa por una tuerca fija, así que cada vuelta también lo hace avanzar un poco." },
    cone: { name: "Cono", note: "Fijo en el tornillo, pero descentrado, así que se bambolea al girar. La línea oscura es el camino que el rodillo ha recorrido sobre él." },
    roller: { name: "Rodillo", note: "Apretado hacia abajo contra el cono y movido por él. Fíjate en la franja oscura de su cara para verlo acelerar y frenar." },
    holder: { name: "Soporte del rodillo y resorte", note: "Una horquilla que lleva el eje del rodillo. Su varilla se desliza arriba y abajo en una guía, y el resorte la presiona hacia abajo." },
    nut: { name: "Tuerca", note: "Se queda quieta. El tornillo pasa por ella dando vueltas, y eso mueve el eje y el cono hacia un lado." }
  },
  controls: { e: { label: "Cono descentrado por", presets: { "0": "Centrado", "9": "Como en el dibujo", "14": "Más" } } },
  readouts: { roll: "Rodillo", h: "Altura", mv: "Cono desplazado" },
  viewLabels: { "3d": "Lado", front: "Extremo", side: "3D" },
  how: [
    "Desde el lado ves el tornillo, el cono y la tuerca en fila. El tornillo gira a velocidad constante. Su rosca pasa por la tuerca, que se queda quieta, así que el tornillo y el cono se mueven un poco hacia la izquierda en cada vuelta.",
    "El rodillo se queda en un mismo sitio sobre el cono. Así, al moverse el cono hacia la izquierda, el rodillo toca una parte más delgada en cada vuelta. Una parte más delgada se mueve más despacio, así que el rodillo gira más despacio. Su camino sobre el cono es una espiral, que muestra la línea oscura, con la misma separación que la rosca del tornillo.",
    "El cono también está fijo y descentrado, así que se bambolea. En cada vuelta el rodillo sube y baja, y su velocidad aumenta y disminuye. Fíjate en cómo cambia la lectura de Rodillo en cada vuelta mientras va bajando poco a poco. Prueba Centrado para detener el bamboleo y luego Más para hacerlo mayor."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La horquilla, la varilla, el resorte y el poste y el brazo que los sujetan son inventados; Brown solo dice que un resorte o un peso presiona el rodillo hacia abajo. Brown dice que el rodillo también cambia de dirección. Con el cono solo un poco descentrado, como él lo dibuja, el rodillo nunca gira hacia atrás; lo que va y viene es el propio rodillo, que sube y baja, con cada bajada más larga que cada subida. Cuando el rodillo se acerca al extremo pequeño, el modelo empieza el recorrido otra vez.",
  values: {},
  text: "La primera de estas figuras es una vista de extremo, y la segunda una vista lateral, de una disposición de mecanismos para obtener una serie de cambios de velocidad y de dirección. D es un tornillo en el que está colocado excéntricamente el cono, B, y C es un rodillo de fricción que es presionado contra el cono por un resorte o un peso. El movimiento giratorio continuo, a velocidad uniforme, del tornillo, D, que lleva el cono excéntrico, da una serie de cambios de velocidad y de dirección al rodillo, C. Se comprenderá que en cada revolución del cono el rodillo presionaría contra una parte distinta del cono, y que describiría en él una espiral del mismo paso que el tornillo, D. El rodillo, C, recibiría un movimiento de vaivén, siendo el movimiento en un sentido más corto que en el otro."
});
