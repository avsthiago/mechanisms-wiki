M507.tr(373, {
  title: "Prueba de rozamiento de Roberts",
  lede: "Un carro cargado está sobre una rueda grande que gira, atado a una balanza de resorte con esfera. La esfera muestra cuánto arrastra la rueda al carro. Prueba que el arrastre depende de la carga, no de la velocidad.",
  alt: "Una rueda grande con radios sobre un armazón de madera, movida por una correa sobre una polea más pequeña delante. Un carro pequeño de cuatro ruedas lleno de troncos descansa sobre la rueda grande. Una varilla del carro va hasta una esfera redonda con aguja, colocada en una repisa fija a un poste vertical.",
  parts: {
    wheel: { name: "Rueda grande", note: "Gira bajo el carro como un camino en movimiento. Su parte de arriba se mueve hacia la izquierda." },
    drive: { name: "Correa y poleas", note: "La polea pequeña hace girar la polea grande por medio de la correa. La polea grande está fija a la rueda grande." },
    wagon: { name: "Carro", note: "Se queda en su sitio mientras sus ruedas giran sobre la rueda grande. Cuanto más rápida es la rueda grande, más rápido giran." },
    load: { name: "Carga", note: "Troncos apilados en el carro. Una carga pesada aprieta más las ruedas del carro contra sus ejes y contra la rueda grande." },
    rod: { name: "Varilla", note: "Sujeta el carro hacia atrás. Tira de un cordón dentro de la esfera." },
    dial: { name: "Esfera de resorte", note: "Un resorte enrollado dentro se tensa cuando tira la varilla. Fíjate en la aguja roja para leer el tirón." }
  },
  controls: { load: { label: "Carga del carro", options: { light: "Ligera", heavy: "Pesada" } } },
  speed: { label: "Rueda grande" },
  readouts: { v: "Velocidad del borde", f: "Tirón del resorte" },
  how: [
    "La correa hace girar la rueda grande, y su parte de arriba corre bajo las ruedas del carro. Las ruedas del carro giran, pero el carro no va a ninguna parte. La varilla lo sujeta hacia atrás.",
    "Las ruedas nunca ruedan gratis. Sus ejes rozan y sus bordes se aplastan un poco. Así que la rueda grande arrastra el carro hacia la izquierda. La varilla tira hacia atrás de un resorte dentro de la esfera, y la aguja muestra con cuánta fuerza.",
    "Acelera la rueda grande o frénala, y mira la aguja. Se queda donde está. Ahora cambia a una carga pesada. La aguja se mueve enseguida, porque el arrastre crece con el peso, no con la velocidad."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y la descripción de Brown. La polea motriz pequeña y su manivela, el cordón dentro de la esfera, los tamaños y cuánto arrastra la rueda al carro se inventaron. Brown dibuja un tornillo que atraviesa el poste detrás de la esfera; se dejó fuera. Las patas inclinadas del armazón se dibujan verticales.",
  values: {},
  text: "Artificio de Roberts para probar que el rozamiento de un carruaje de ruedas no aumenta con la velocidad, sino solo con la carga. Un carro cargado se apoya en la superficie de una rueda grande, y está conectado con un indicador construido con un resorte en espiral, para mostrar la fuerza necesaria para mantener quieto el carruaje cuando se pone en movimiento la rueda grande. Se encontró que la diferencia de velocidad no producía ninguna variación en el indicador, pero la diferencia de peso la producía de inmediato."
});
