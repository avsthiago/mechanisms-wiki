M507.tr(232, {
  title: "Uña levantada y rueda dentada",
  lede: "Un mango largo sube y baja como un balancín. Al levantarlo, primero saca de los dientes un pequeño gancho, llamado uña. Al bajarlo, el gancho cae en un hueco y arrastra la rueda. Así, al balancear el mango, la rueda gira a pasos.",
  alt: "Una rueda dentada grande con dientes cuadrados. Una placa plana y alta se alza sobre el centro de la rueda. Un mango largo y horizontal sale hacia la derecha desde la placa. Una varilla fina sube desde el mango hasta un gancho curvo arriba a la derecha de la rueda. La punta del gancho está entre dos dientes.",
  parts: {
    wheel: { name: "Rueda de trinquete", note: "Una rueda con dientes cuadrados, llamada rueda de trinquete. Solo se mueve cuando el gancho empuja un diente. La franja oscura muestra cuánto ha girado." },
    arm: { name: "Mango", note: "El mango largo que balanceas. Está unido a la placa por un pasador y puede inclinarse un poco antes de mover la placa." },
    plate: { name: "Placa y varilla", note: "La placa alta gira en el propio eje de la rueda. La varilla une el mango con el gancho, así que al inclinar el mango se levanta o se baja el gancho." },
    pawl: { name: "Uña", note: "El gancho curvo, articulado en lo alto de la placa. Fíjate en el diente de su extremo: sale de un hueco, pasa sobre los dientes, cae en un hueco y arrastra." }
  },
  controls: { swing: { label: "Recorrido del mango", unit: "°", presets: { 20: "Demasiado corto", 30: "Justo", 50: "Amplio" } } },
  speed: { label: "Balanceos", unit: " por min" },
  readouts: { arm: "Mango", wheel: "Rueda" },
  how: [
    "Balancea el mango arriba y abajo. Está sujeto con un pasador a una placa alta que gira en el mismo eje que la rueda. En lo alto de la placa, un gancho curvo, la uña, descansa con su punta entre dos dientes.",
    "Cuando levantas el mango, primero se inclina un poco sobre su pasador. Entonces la varilla saca la punta del hueco. Si sigues levantando, toda la placa se desplaza hacia atrás y el gancho pasa sobre los dientes. Cuando bajas el mango, primero se inclina de vuelta y la punta cae en un hueco. Si sigues bajando, arrastra la placa y la rueda hacia delante.",
    "Prueba un recorrido corto. El mango se inclina y el gancho se levanta, pero la placa nunca avanza lo bastante para llegar al siguiente hueco, así que la rueda no se mueve. Prueba el recorrido medio y luego uno amplio, y mira cómo la rueda gana más dientes en cada balanceo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los pasadores, los topes que limitan cuánto se inclina el mango, el tablero, la base, los tamaños y el número de dientes están inventados. El diente cuadrado del extremo del gancho también está inventado. Se eligieron para que el diente se levante de verdad por encima de los dientes, avance hacia atrás y caiga en un hueco. El dibujo muestra dos varillas. Aquí hay una. La rueda se mantiene quieta entre empujones, como lo haría un pequeño roce en una máquina real.",
  values: { " teeth": " dientes", " tooth": " diente" },
  text: "Se comunica movimiento circular intermitente a la rueda dentada haciendo vibrar el brazo B. Cuando se levanta el brazo B, la uña C sale de entre los dientes de la rueda y, desplazándose hacia atrás sobre la circunferencia, vuelve a caer entre dos dientes al bajar el brazo, y arrastra consigo la rueda."
});
