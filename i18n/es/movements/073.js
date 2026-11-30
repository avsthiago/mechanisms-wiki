M507.tr(73, {
  title: "Trinquete de resorte",
  lede: "Una rueda gira todo el tiempo, pero la rueda dentada que tiene delante avanza solo un diente en cada vuelta. Un dedo elástico de la rueda que gira es apretado contra los dientes por un resorte fuerte y fijo. Esto da un paso pequeño y seguro una vez por vuelta.",
  alt: "Un disco redondo grande con una rueda dentada más pequeña delante, en el mismo eje. Un resorte delgado y curvo está fijo al disco cerca del borde, con la punta en forma de gancho. Un resorte curvo más fuerte sale de un bloque fijo, abajo a la izquierda, y su extremo descansa en los dientes.",
  parts: {
    drive: { name: "Rueda motriz", note: "El disco grande. Gira suelto sobre el eje y lleva consigo el dedo elástico." },
    wheel: { name: "Rueda de trinquete", note: "Una rueda con dientes inclinados, llamada trinquete. Está fija al eje. Fíjate en cómo el diente rojo avanza paso a paso." },
    finger: { name: "Dedo elástico", note: "Un resorte delgado y doblado, fijo a la rueda motriz. Por sí solo se mantiene lejos de los dientes. Fíjate en su punta en forma de gancho." },
    spring: { name: "Resorte fuerte", note: "Está fijo al bloque. Aprieta el dedo contra los dientes cuando pasa. Su extremo también descansa en los dientes para que la rueda no retroceda." }
  },
  controls: { dir: { label: "Girar la rueda motriz", options: { fwd: "Hacia delante", back: "Hacia atrás" } } },
  readouts: { turns: "Rueda motriz", teeth: "Rueda de trinquete" },
  how: [
    "El disco grande gira todo el tiempo y lleva consigo el dedo elástico delgado. Durante casi toda la vuelta, la punta en gancho del dedo se mantiene lejos de los dientes. La rueda de trinquete está quieta.",
    "A la izquierda, el dedo se desliza bajo el resorte fuerte. El resorte fuerte es mucho más rígido, así que aprieta la punta del dedo hacia abajo, hasta un hueco entre los dientes. Ahora la punta empuja un diente, y la rueda de trinquete gira con el disco. En cuanto la punta pasa el extremo del resorte fuerte, el dedo vuelve a saltar hacia fuera y la rueda de trinquete se detiene. El extremo del resorte fuerte cae entre los dientes y la mantiene ahí.",
    "Así, la rueda de trinquete avanza un diente por cada vuelta del disco. Prueba Hacia atrás. La punta sigue apretada contra los dientes, pero ahora resbala sobre las pendientes, y la rueda de trinquete no se mueve en absoluto."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa, la base, los tamaños y el número de dientes son inventados. El extremo del resorte fuerte está doblado un poco más hacia dentro que en el dibujo, para que pueda descansar en los dientes. La punta del dedo es ancha, para que el resorte fuerte pueda presionarla mientras el resto del dedo pasa por detrás.",
  values: { " turn": " vuelta", " turns": " vueltas", " tooth": " diente", " teeth": " dientes" },
  text: "A la rueda motriz, D, está sujeto un resorte doblado, B; otro resorte, C, está unido a un soporte fijo. Al girar la rueda D, el resorte B pasa bajo el resorte fuerte C, que lo presiona contra un diente de la rueda de trinquete, A, que así es obligada a girar. El resorte de retén, B, al soltarse al escapar del resorte fuerte, C, permite que la rueda A permanezca en reposo hasta que D haya dado otra revolución. El resorte C sirve de tope."
});
