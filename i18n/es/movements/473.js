M507.tr(473, {
  title: "Bomba de aire de agua",
  lede: "Una bomba sencilla para sacar el aire malo de un pozo profundo. Una tina cuelga boca abajo dentro de otra tina mayor con agua, y dos palancas la suben y la bajan. Dos aletas que solo se abren hacia arriba hacen que el aire vaya en un solo sentido.",
  alt: "Un armazón de madera con dos palancas largas arriba. Unas cuerdas de las palancas se cruzan y sostienen un barril que está boca abajo en una tina mayor con agua. Las dos tinas están cortadas por la mitad. Un tubo sube por el fondo de la tina grande hasta justo encima del agua.",
  parts: {
    vat: { name: "Tina de agua", note: "La tina grande, llena de agua casi hasta arriba. El agua sella el borde de la tina de arriba para que no se cuele aire por debajo." },
    bell: { name: "Tina de arriba", note: "Está boca abajo en el agua. Tiene un tubo corto con una aleta encima. Al subirla se hace sitio para el aire dentro; al bajarla se aprieta el aire hacia fuera." },
    pipe: { name: "Tubo de aspiración", note: "Viene del pozo y sube por el agua hasta justo sobre su superficie. Termina en una aleta." },
    flaps: { name: "Aletas", note: "Dos tapitas que solo pueden abrirse hacia arriba. Mira cómo se turnan: la de abajo se abre cuando la tina sube, la de arriba cuando baja." },
    levers: { name: "Palancas", note: "Dos barras largas sobre pasadores en lo alto del armazón. Al tirar de los mangos colgantes se levanta la tina de arriba con sus cuerdas cruzadas." }
  },
  controls: { stroke: { label: "Carrera", options: { short: "Corta", full: "Completa" } } },
  speed: { label: "Bombeo", unit: " por min" },
  readouts: { p: "Dentro", v: "Gas extraído" },
  closed: "Tinas",
  how: [
    "Mira cómo sube y baja la tina de arriba en el agua. Cuando sube, la aleta del tubo se abre y el gas del pozo sube a la tina. Cuando baja, esa aleta se cierra, se abre la aleta de arriba y el gas es empujado al aire libre.",
    "El agua actúa como un sello. El aire no puede entrar bajo el borde de la tina de arriba, así que las únicas entradas y salidas son las dos aletas. Al subir la tina queda más espacio dentro, así que el aire se enrarece y el gas del pozo es empujado dentro para llenarlo. Al bajar la tina se aprieta ese gas, y solo puede escapar por arriba. Brown dice que esta bomba se usó para sacar un gas pesado y asfixiante de un pozo profundo.",
    "Prueba una carrera corta, luego una completa. Cuenta cuánto gas saca cada carrera. Elige Cerradas para ver las tinas como son por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las dos tinas están cortadas por la mitad para que se vea el interior. El armazón se dibuja con dos vigas superiores para que las cuerdas puedan pasar entre ellas, y la tabla bajo la tina, la forma en que el tubo sale de la tina y todos los tamaños son inventados. Los puntos muestran el gas. El agua dentro de la tina de arriba baja y sube un poco con la presión; esto se ha exagerado para que se vea.",
  values: { " kPa": " kPa", " L": " L" },
  keep: ["kPa"],
  text: "Bomba de aire de construcción sencilla. Una tina menor invertida dentro de otra mayor. Esta última contiene agua hasta la línea de puntos superior, y el tubo del pozo o del espacio que se ha de vaciar pasa por ella hasta unas pocas pulgadas sobre el agua, terminando con una válvula que se abre hacia arriba. La tina superior tiene un tubo corto y una válvula que se abre hacia arriba en la parte de arriba, y está suspendida por cuerdas de palancas. Cuando la tina superior desciende, gran parte del aire de dentro es expulsado por la válvula superior, de modo que, al subirla después, la rarefacción de dentro hace que el gas o el aire ascienda por la válvula inferior. Esta bomba se usó con éxito para extraer ácido carbónico de un pozo grande y profundo."
});
