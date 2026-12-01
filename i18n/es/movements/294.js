M507.tr(294, {
  title: "Escape de cilindro",
  lede: "Un reloj de bolsillo necesita algo que deje girar sus ruedas un pequeño paso cada vez. Aquí lo hace un tubo fino con la mitad de su pared cortada. Los dientes de una rueda pasan por el tubo uno a uno mientras este oscila.",
  alt: "Un tubo fino tumbado de lado, con una muesca larga cortada en su pared para que se vea el interior. Una rueda dentada cuelga debajo, con uno de sus pequeños dientes en forma de cuña dentro de la muesca. Un volante en forma de anillo y un resorte enrollado están fijados a un extremo del tubo.",
  parts: {
    wheel: { name: "Rueda de escape", note: "El resorte motor, que no se ve, intenta hacerla girar siempre. Cada diente es una pequeña cuña sostenida sobre un poste. Fíjate en el diente rojo pasando por el cilindro." },
    cyl: { name: "Cilindro", note: "Un tubo fino con la mitad de su pared cortada por donde pasan los dientes. Un diente descansa primero en el exterior de la pared y luego en el interior." },
    balance: { name: "Volante de balancín", note: "Un anillo pesado fijado a la parte de arriba del cilindro. Balancea el cilindro de un lado a otro y marca el ritmo." },
    spring: { name: "Resorte del volante", note: "Un resorte fino y enrollado. Siempre tira del volante hacia el centro, así que sigue oscilando." }
  },
  controls: { k: { label: "Resorte del volante", presets: { "20": "Blando", "40": "Medio", "80": "Duro" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "El tubo se llama cilindro. La mitad de su pared está cortada por donde pasan los dientes. Un resorte, que no se ve, intenta hacer girar la rueda de escape, pero un diente es detenido por la parte exterior de la pared. El volante hace girar el cilindro hasta que el borde cortado pasa el diente. Entonces el diente se mete en el cilindro.",
    "Cada diente es una cuña. Al deslizarse hacia dentro, su dorso inclinado empuja el borde cortado y da un pequeño empujón al volante. Luego la punta del diente se detiene contra el interior de la pared. El volante vuelve, el otro borde cortado pasa la punta y el diente se desliza hacia fuera. Al salir da un segundo empujón en el otro sentido. Entonces el siguiente diente cae sobre el exterior de la pared.",
    "El resorte del volante tira de él hacia el centro, y eso marca el ritmo. Un resorte duro tira más fuerte, así que las oscilaciones son más rápidas y la rueda gira más deprisa. Prueba Blando y luego Duro, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y de la descripción de Brown. Brown dibuja aquí solo el cilindro. La rueda de escape, el volante, el resorte del volante y su poste, la placa y todos los tamaños son inventados. El puente que sujeta la parte de arriba del volante en un reloj de verdad se ha dejado fuera, y también el resorte que mueve la rueda. La rueda de escape, el volante y el resorte del volante se dibujan tenues para que el cilindro se vea con claridad. Elige uno para verlo sólido. El roce que mantiene estable la oscilación es una simple suposición.",
  values: { " a min": " por min" },
  text: "Un escape de cilindro. El 294 muestra el cilindro en perspectiva, y el 295 muestra parte de la rueda de escape a gran escala y representa las diferentes posiciones que toma el cilindro, A, B, durante una oscilación. Las paletas, a, b, c, de la rueda descansan alternativamente en el interior y en el exterior del cilindro. En la parte de arriba del cilindro está fijado el volante. Las paletas de la rueda están biseladas para mantener el impulso del volante deslizándose contra el borde biselado del cilindro."
});
