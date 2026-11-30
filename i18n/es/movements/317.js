M507.tr(317, {
  title: "Péndulo de barra compuesta",
  lede: "La lenteja de este péndulo de reloj lleva una barra curvada con un peso pequeño en cada extremo. Cuando hace calor, la varilla se alarga y la lenteja baja. Pero la barra se curva hacia arriba y sube los pesos, y eso cancela la bajada.",
  alt: "El extremo de abajo de un péndulo. Una lenteja alta y redondeada cuelga de la varilla. Por encima de ella hay una barra larga y fina, curvada hacia arriba en ambos extremos, con un peso pequeño y cuadrado cerca de cada extremo. Una tuerca está enroscada bajo la lenteja. Una línea roja rodea la lenteja.",
  parts: {
    rod: { name: "Varilla del péndulo", note: "Una varilla larga de acero colgada de un resorte corto. Con calor se alarga un poco, y eso baja todo lo que cuelga de ella." },
    bob: { name: "Lenteja del péndulo", note: "El peso principal del péndulo. La tuerca de abajo se enrosca hacia arriba o hacia abajo para ajustar el reloj." },
    bar: { name: "Barra de dos metales", note: "Una tira de latón con una tira de acero fija encima. Con calor, el latón crece más que el acero, así que la barra se curva hacia arriba." },
    weights: { name: "Pesos pequeños", note: "Dos pesos sujetos cerca de los extremos de la barra. Suben y bajan cuando la barra se curva." },
    mark: { name: "Marca del centro", note: "No es una pieza real. La línea roja marca el centro de la oscilación. Fíjate en cómo se mantiene a la altura de la línea oscura del tablero." }
  },
  controls: { temp: { label: "Temperatura" } },
  readouts: { rod: "Varilla más larga", w: "Pesos suben", plain: "Lenteja común" },
  how: [
    "Cambia la temperatura y fíjate en la barra. Cuando hace calor, la varilla se alarga y la lenteja baja. Al mismo tiempo la barra se enrosca hacia arriba en sus extremos y sube los dos pesos pequeños. La línea roja se mantiene a la altura de la línea oscura del tablero.",
    "La barra es de latón abajo y de acero arriba, unidos a lo largo. Con calor, el latón crece más que el acero. La parte de abajo se alarga más que la de arriba, así que la barra tiene que curvarse hacia arriba. Los pesos son pequeños, así que deben subir unas cinco veces lo que baja la lenteja para que el medio de todo el peso se quede en el mismo sitio.",
    "Un péndulo marca el tiempo por su largo, así que este marca la misma hora con calor o con frío. Los cambios reales son demasiado pequeños para verse, y el modelo los hace mucho más grandes. Prueba 5 °C, luego 35 °C, y fíjate en los pesos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que muestra solo el extremo de la lenteja del péndulo. La varilla de arriba, su resorte, el soporte y el tablero de atrás son inventados, y la varilla está dibujada mucho más corta que una de verdad. Se toma que los pesos pesan una cuarta parte que la lenteja. La curvatura y los cambios de largo se hacen mucho mayores que los reales para que puedas verlos. Las lecturas se calculan para una varilla de acero de aproximadamente un metro de largo.",
  values: { " s a day": " s por día" },
  text: "Péndulo de compensación de barra compuesta. C es una barra compuesta de latón y hierro o acero, soldados con el latón hacia abajo. Como el latón se dilata más que el hierro, la barra se curva hacia arriba al calentarse, y lleva consigo hacia arriba los pesos, W, W, elevando el centro del peso total, M, W, para subir el centro de oscilación tanto como el alargamiento de la varilla del péndulo lo dejaría bajar."
});
