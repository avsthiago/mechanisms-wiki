M507.tr(126, {
  title: "Palanca acodada",
  lede: "Una cuerda tira recto hacia abajo. Una palanca doblada en una esquina, llamada palanca acodada, convierte ese tirón en un tirón hacia el lado. Así se puede llevar un tirón alrededor de una esquina, por ejemplo desde un pedal hasta un freno lejano.",
  alt: "Una polea arriba a la izquierda con una cuerda por encima. La cuerda de la derecha cuelga hasta una palanca doblada con forma de L. La palanca gira sobre un pasador fijo en su esquina. Su otro extremo tira de una segunda cuerda hacia el lado.",
  parts: {
    pulley: { name: "Polea", note: "Gira sobre un eje fijo. La cuerda pasa por encima, así que un tirón de un lado levanta el otro lado." },
    rope: { name: "Cuerdas", note: "Una cuerda cuelga de la polea. Otra va hacia la derecha. Las marcas rojas muestran cuánto se mueve cada cuerda." },
    crank: { name: "Palanca acodada", note: "Una palanca con dos brazos en ángulo recto. Gira sobre un pasador fijo en su esquina." },
    pin: { name: "Pasadores", note: "El pasador fijo de la esquina, y los pasadores donde se atan las cuerdas. Fíjate en los de abajo: recorren pequeños arcos." }
  },
  controls: { b: { label: "Brazo de abajo", options: { "60": "Corto", "97": "Como en el dibujo", "150": "Largo" } } },
  readouts: { in: "Cuerda hacia abajo", out: "Cuerda hacia el lado", ang: "Giro de la palanca" },
  how: [
    "El brazo de arriba de la palanca acodada está atado a la cuerda que cuelga de la polea. El brazo de abajo está atado a una segunda cuerda que va hacia el lado. La palanca gira sobre un pasador fijo en su esquina.",
    "Cuando se tira de la cuerda colgante hacia abajo, el brazo de arriba baja y la palanca gira. El brazo de abajo se balancea hacia la derecha y tira de la cuerda lateral. Un brazo largo se mueve más que uno corto, así que las dos cuerdas no se mueven la misma distancia.",
    "Prueba Corto, luego Largo, y fíjate en los indicadores. Un brazo de abajo más largo tira de la cuerda lateral más lejos. La cuerda colgante se mueve la misma distancia que antes."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El eje, los postes detrás de la polea y del pasador de la palanca, y la base son inventados. Las cuerdas se dibujaron gruesas y siguen más allá del borde, como en el dibujo. Los brazos de abajo corto y largo se añadieron para comparar.",
  text: "Una palanca acodada, usada para cambiar la dirección de cualquier fuerza."
});
