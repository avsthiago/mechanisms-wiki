M507.tr(278, {
  title: "Parada de seguridad de un montacargas",
  lede: "Una plataforma elevadora sube y baja entre dos postes con dientes de sierra. Si su cuerda llega a romperse, dos ganchos, llamados uñas de sujeción, saltan hacia los dientes. La plataforma solo cae un poco y luego queda colgada con seguridad.",
  alt: "Dos postes altos con dientes de sierra en sus bordes interiores. Entre ellos, el marco de una plataforma cuelga de una cuerda por un pasador largo. Un resorte curvo está bajo la parte superior del marco, y dos palancas acodadas unen el pasador con dos barras cortas que miran a los dientes.",
  parts: {
    platform: { name: "Plataforma", note: "La parte de arriba de la plataforma elevadora. Se desliza arriba y abajo entre los postes." },
    posts: { name: "Postes dentados", note: "Dos postes fijos con dientes de sierra en sus bordes interiores. Cada diente tiene una parte superior plana donde se apoya una uña." },
    pin: { name: "Cuerda y pasador", note: "La cuerda está atada a un pasador largo que baja por la parte superior de la plataforma. Mientras la cuerda tira, el pasador se queda arriba." },
    spring: { name: "Resorte", note: "Una tira de acero doblada bajo la parte superior de la plataforma. Empuja el pasador hacia abajo todo el tiempo." },
    levers: { name: "Palancas acodadas", note: "Cada una es una palanca doblada en una esquina, llamada palanca acodada. Gira sobre un pasador. Un extremo lo mueve el pasador largo y el otro mueve una uña." },
    pawls: { name: "Uñas de sujeción", note: "Dos barras cortas que sostienen la plataforma. Se deslizan por ranuras en los lados de la plataforma. Fíjate en ellas cuando se rompe la cuerda." }
  },
  controls: { rope: { label: "Cuerda", options: { whole: "Entera", cut: "Rota" } } },
  speed: { label: "Sube y baja", unit: " por min" },
  readouts: { c: "Uñas", d: "Caída" },
  how: [
    "La cuerda sostiene la plataforma por un pasador. El pasador tira hacia arriba contra un resorte curvo. Su extremo de abajo sostiene los extremos interiores de dos palancas acodadas. Así los extremos exteriores mantienen las dos uñas de sujeción recogidas, lejos de los dientes.",
    "Si la cuerda se rompe, nada tira ya del pasador hacia arriba. El resorte lo empuja hacia abajo. Las palancas giran, y sus extremos de abajo empujan las uñas de sujeción hacia los lados, contra los dientes. La plataforma empieza a caer, pero cada uña se apoya en la parte plana del diente siguiente de abajo.",
    "La caída nunca es mayor que el hueco entre dos dientes. Prueba a romper la cuerda en momentos distintos y lee cuánto cae. Luego arregla la cuerda y las uñas de sujeción se recogen."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El suelo de la plataforma, las ménsulas que llevan las palancas y el suelo del montaje se añadieron. Los tamaños, la separación de los dientes y lo que recorre la plataforma son inventados. En el dibujo, los extremos de las palancas simplemente tocan el pasador; aquí se apoyan en dos pasadores pequeños cruzados, en ranuras, para que puedan oscilar.",
  values: { "pulled in": "recogidas", "pulling in": "recogiéndose", "holding": "sujetando", "pushed out": "fuera", " cm": " cm" },
  text: "Parada de seguridad de C. R. Otis para la plataforma de un aparato elevador. A son los montantes fijos, y B es la parte superior de la plataforma, que funciona entre ellos. La cuerda, a, con la que se iza la plataforma, está unida por un pasador, b, y un resorte, c, y el pasador está conectado por dos palancas acodadas con dos uñas, d, que actúan sobre trinquetes sujetos a los montantes, A. El peso de la plataforma y la tensión de la cuerda mantienen las uñas fuera de los trinquetes al izar o bajar la plataforma, pero si se rompe la cuerda, el resorte, c, empuja hacia abajo el pasador, b, y los extremos unidos de las palancas, y así aprieta las uñas contra los trinquetes y detiene el descenso de la plataforma."
});
