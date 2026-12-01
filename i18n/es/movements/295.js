M507.tr(295, {
  title: "Escape de cilindro, rueda de cerca",
  lede: "Este es un escape de cilindro visto desde arriba. Dientes en forma de cuña pasan de uno en uno por un tubo con la mitad de su pared cortada. Cada diente da un pequeño empujón al tubo al entrar y otra vez al salir.",
  alt: "Visto desde arriba, un semianillo grueso, la pared cortada de un tubo, está en el camino de una fila de dientes en forma de cuña en el borde de una rueda grande. Un diente está dentro del semianillo y el siguiente espera fuera. Un volante tenue y un resorte enrollado quedan encima.",
  parts: {
    wheel: { name: "Rueda de escape", note: "El resorte motor, que no se ve, intenta hacerla girar siempre. Cada diente es una pequeña cuña sostenida sobre un poste. Fíjate en el diente rojo pasando por el cilindro." },
    cyl: { name: "Cilindro", note: "Un tubo fino con la mitad de su pared cortada por donde pasan los dientes. Un diente descansa primero en el exterior de la pared y luego en el interior." },
    balance: { name: "Volante de balancín", note: "Un anillo pesado fijado a la parte de arriba del cilindro. Balancea el cilindro de un lado a otro y marca el ritmo." },
    spring: { name: "Resorte del volante", note: "Un resorte fino y enrollado. Siempre tira del volante hacia el centro, así que sigue oscilando." }
  },
  controls: { k: { label: "Resorte del volante", presets: { "20": "Blando", "40": "Medio", "80": "Duro" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "Estás mirando justo por el tubo, que se llama cilindro. El semianillo grueso es su pared. La otra mitad está cortada. Un resorte, que no se ve, intenta hacer girar la rueda de escape, así que sus dientes llegan al cilindro desde la derecha. Un diente se detiene cuando su punta encuentra el exterior de la pared.",
    "El volante hace girar el cilindro hasta que el extremo de la pared deja libre la punta. El diente se desliza hacia dentro, y su dorso inclinado empuja el extremo de la pared hacia arriba y alrededor. Ese es el empujón que mantiene el volante oscilando. Luego la punta descansa contra el interior de la pared. En la oscilación de vuelta, el otro extremo de la pared deja libre la punta. El diente se desliza hacia fuera y da un empujón en el otro sentido.",
    "El resorte del volante tira de él hacia el centro, y eso marca el ritmo. Un resorte duro hace las oscilaciones más rápidas, así que los dientes pasan más deprisa. Prueba Blando y luego Duro, y fíjate en el diente rojo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y de la descripción de Brown. Brown dibuja el cilindro en varias posiciones a la vez, con líneas de puntos. Aquí se muestra una vez y se mueve. El volante, el resorte del volante y la parte de arriba del cilindro se dibujan tenues para que veas los dientes que hay debajo. Elige uno para verlo sólido. La flecha del dibujo de Brown apunta al revés que la rueda de aquí, porque los dientes de esta forma solo funcionan cuando van delante sus puntos bajos. El borde, los brazos y los postes de la rueda, el volante, el resorte del volante, la placa y los tamaños son inventados. El roce que mantiene estable la oscilación es una simple suposición.",
  values: { " a min": " por min" },
  text: "Un escape de cilindro. El 294 muestra el cilindro en perspectiva, y el 295 muestra parte de la rueda de escape a gran escala y representa las diferentes posiciones que toma el cilindro, A, B, durante una oscilación. Las paletas, a, b, c, de la rueda descansan alternativamente en el interior y en el exterior del cilindro. En la parte de arriba del cilindro está fijado el volante. Las paletas de la rueda están biseladas para mantener el impulso del volante deslizándose contra el borde biselado del cilindro."
});
