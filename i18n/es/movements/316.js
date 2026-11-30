M507.tr(316, {
  title: "Péndulo de mercurio",
  lede: "Un péndulo de reloj cuyo peso es un frasco de vidrio con mercurio. El calor alarga la varilla, y eso atrasaría el reloj. El mercurio se dilata hacia arriba justo lo necesario para compensarlo.",
  alt: "El extremo de abajo de un péndulo. La varilla termina en una tuerca, y debajo una pieza roscada pasa por una tapa plana y entra en un frasco de vidrio alto. Dos tiras cuelgan de la tapa y sujetan el cuello del frasco con tornillos. El frasco está lleno de mercurio hasta un tercio de su altura. Una línea roja rodea el frasco a la altura del medio del mercurio.",
  parts: {
    rod: { name: "Varilla del péndulo", note: "Una varilla larga de acero colgada de un resorte corto. Con calor se alarga un poco, y eso baja todo lo que cuelga de ella." },
    stirrup: { name: "Tuerca y tapa", note: "La tuerca se enrosca hacia arriba o hacia abajo para ajustar el reloj. La tapa y sus dos tiras sujetan el frasco por el cuello." },
    jar: { name: "Frasco de vidrio", note: "Un frasco de vidrio sencillo. Baja junto con la varilla cuando hace calor." },
    mercury: { name: "Mercurio", note: "Un metal líquido y pesado. Con calor se dilata mucho más que el acero, así que su nivel sube por el frasco." },
    mark: { name: "Marca del centro", note: "No es una pieza real. La línea roja marca el centro de la oscilación. Fíjate en cómo se mantiene a la altura de la línea oscura del tablero mientras el frasco sube y baja." }
  },
  controls: { temp: { label: "Temperatura" } },
  readouts: { rod: "Varilla más larga", hg: "Mercurio sube", plain: "Lenteja común" },
  how: [
    "Cambia la temperatura y fíjate en el frasco. Cuando hace calor, la varilla se alarga y el frasco baja. Al mismo tiempo el mercurio sube dentro del frasco. La línea roja se mantiene a la altura de la línea oscura del tablero.",
    "Un péndulo marca el tiempo por su largo, medido hasta el medio de su peso. Un péndulo más largo oscila más despacio. Con un peso macizo, un día de calor haría que el reloj se atrasara unos 7 segundos. Aquí el mercurio sube el doble de lo que baja la varilla, así que el medio del mercurio se queda a la misma altura.",
    "Los cambios reales son demasiado pequeños para verse, menos de medio milímetro. El modelo los hace mucho más grandes. Prueba 5 °C, luego 35 °C, y no pierdas de vista la línea roja."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que muestra solo el extremo del frasco del péndulo. La varilla de arriba, su resorte, el soporte y el tablero de atrás son inventados, y la varilla está dibujada mucho más corta que una de verdad. Los cambios de largo se hacen mucho mayores que los reales para que puedas verlos. Las lecturas se calculan para una varilla de acero de aproximadamente un metro de largo, y se supone que el vidrio no cambia.",
  values: { " s a day": " s por día" },
  text: "Péndulo de compensación de mercurio. Se usa un frasco de vidrio con mercurio como lenteja o peso. Cuando la varilla del péndulo se dilata a lo largo por el aumento de temperatura, la dilatación del mercurio en el frasco lo lleva a una mayor altura dentro de este, y así eleva su centro de gravedad con respecto a la varilla lo suficiente para compensar la dilatación hacia abajo de la varilla. Cuando la varilla se contrae por una reducción de la temperatura, la contracción del mercurio lo baja con respecto a la varilla. De este modo el centro de oscilación se mantiene siempre en el mismo lugar, y el largo efectivo del péndulo es siempre el mismo."
});
