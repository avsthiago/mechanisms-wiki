M507.tr(490, {
  title: "Gobierno del timón de un barco",
  lede: "Una rueda de mano gira un tambor con una cuerda enrollada. La cuerda pasa por dos poleas guía hasta el extremo de una palanca larga unida al timón. Girar la rueda balancea la palanca, y el timón con ella.",
  alt: "Vista en planta del aparato de gobierno de un barco. Una rueda de mano, vista de canto, está en un eje con un tambor de cuerda. La cuerda va arriba y abajo hasta dos poleas guía y luego hasta el extremo de una palanca larga, la caña del timón, que apunta hacia la cabeza del timón a la derecha.",
  parts: {
    wheel: { name: "Rueda de mano y eje", note: "El timonel gira esto. El eje lleva el tambor. Fíjate en la manija roja." },
    barrel: { name: "Tambor", note: "La cuerda está enrollada en él. Al girar hacia un lado, un extremo se enrolla y el otro se suelta." },
    rope: { name: "Cuerda", note: "Una sola cuerda, con los dos extremos atados a la caña del timón. Las marcas rojas en ella muestran hacia dónde se mueve." },
    pulleys: { name: "Poleas guía", note: "Dos ruedas que desvían la cuerda en la esquina, para que pueda tirar de la caña del timón hacia un lado." },
    tiller: { name: "Caña del timón", note: "Una palanca larga fijada a la parte alta del timón. Cuando la cuerda tira de su extremo, el timón gira." }
  },
  controls: { k: { label: "Tambor", options: { "0.6": "Delgado", "1": "Mediano", "1.3": "Grueso" } } },
  readouts: { w: "Rueda", r: "Timón" },
  how: [
    "La rueda gira el tambor. Un extremo de la cuerda se enrolla en el tambor y el otro se desenrolla de él. La cuerda va del tambor, pasa por una polea guía y llega al extremo de la caña del timón. El otro extremo pasa por la otra polea hasta el mismo sitio.",
    "Así, cuando una parte de la cuerda se recoge, la otra se suelta en la misma medida. El extremo recogido arrastra la caña hacia su polea, y el timón gira. Gira la rueda de vuelta y la caña vuelve.",
    "Un tambor grueso recoge más cuerda en cada vuelta, así que el timón se balancea más lejos. Prueba Delgado, luego Grueso, y fíjate en la caña del timón."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que es una vista en planta, así que el modelo está tumbado y se ve desde arriba. Brown no muestra cómo se sostiene el conjunto. El suelo, los postes bajo los cojinetes y las poleas, el eje del timón y los radios de la rueda son inventados. La rueda se gira de un lado a otro, como la de un barco, así que la cuerda nunca se acaba. La cuerda se trata como una que no se estira.",
  values: { " turn": " vuelta" },
  text: "Aparato de gobierno común. Vista en planta. En el eje de la rueda de mano hay un tambor en el cual está enrollada una cuerda que pasa alrededor de las poleas guía y tiene los extremos opuestos unidos a la \"caña del timón\", o palanca, en lo alto del timón; al girar la rueda, un extremo de la cuerda se enrolla y el otro se suelta, y la caña del timón se mueve en un sentido o en el otro, según el sentido en que se gire la rueda."
});
