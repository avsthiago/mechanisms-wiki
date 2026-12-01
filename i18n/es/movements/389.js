M507.tr(389, {
  title: "Gato elevador con excéntrica",
  lede: "Un gato para levantar cosas pesadas poco a poco. Cada vaivén del asa empuja una barra dentada hacia arriba un diente. Un segundo gancho, llamado uña de retención, mantiene la barra arriba mientras el asa vuelve.",
  alt: "Un soporte alto, dibujado cortado por la mitad, con una barra vertical que se desliza en una ranura por su medio. La barra tiene dientes de sierra en su borde derecho y una copa arriba. A la derecha, un disco redondo en un eje lleva un brazo curvo cuya punta está bajo un diente. Encima, una pequeña uña de retención curva también descansa contra los dientes.",
  parts: {
    stand: { name: "Asa y disco", note: "El asa hace girar un eje. El disco redondo está fijo al eje descentrado, así que sube y baja con un bamboleo. Este disco descentrado se llama excéntrica." },
    bar: { name: "Barra dentada", note: "Se desliza arriba por la ranura del soporte y lleva la carga en su copa. Fíjate en cómo sube el diente rojo." },
    pawl: { name: "Uña", note: "Un anillo alrededor del disco con un brazo curvo. Su punta empuja hacia arriba bajo un diente cada vez. Un gancho que empuja así se llama uña." },
    stop: { name: "Uña de retención", note: "Gira sobre un pasador fijo. Resbala sobre los dientes al subir y cae bajo uno, así que la barra no puede bajar de nuevo." }
  },
  controls: { swing: { label: "Recorrido del asa", options: { "35": "Corto", "75": "Largo" } } },
  speed: { label: "Velocidad del asa", unit: " por min" },
  readouts: { n: "Pasadas", y: "Levantado" },
  how: [
    "Sube el asa y el disco levanta su anillo y el brazo curvo. La punta del brazo está bajo un diente, así que la barra y su carga también suben. Cerca de arriba, la uña de retención pasa de largo un diente.",
    "Baja el asa y el brazo baja. Ahora la barra también bajaría, pero la uña de retención está bajo un diente, así que la barra descansa en ella. La punta del brazo se desliza hacia abajo sobre los dientes y cae bajo el siguiente. Entonces el asa está lista para levantar otra vez.",
    "El disco está cerca del eje, así que un recorrido largo del asa mueve el brazo solo un poco. Eso es lo que hace fuerte el empuje. Prueba Corto, luego Largo: un recorrido corto levanta un diente, uno largo levanta dos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que muestra el soporte cortado por la mitad. El asa, la placa trasera que lleva los ejes, el número de dientes y todos los tamaños se inventaron. La gravedad, o un resorte pequeño, mantiene las puntas de las dos uñas contra los dientes. Cuando la barra se acerca a lo alto, las dos uñas se levantan y la barra baja, para que el levantamiento pueda empezar de nuevo.",
  values: {},
  text: "Gato elevador accionado por una excéntrica, una uña y un trinquete. La uña superior es un tope."
});
