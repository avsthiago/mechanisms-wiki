M507.tr(168, {
  title: "Manivela con ranura y biela",
  lede: "Una barra larga, la biela, une una varilla que empuja y tira con una manivela que tiene una ranura. La clavija de la barra se desliza hacia dentro y hacia fuera por la ranura mientras gira la manivela. Así la clavija no va en círculo sino en óvalo, y la manivela tiene una palanca más larga justo cuando el empuje es mejor.",
  alt: "Una manivela con una ranura larga en un eje a la izquierda. Una barra plana larga, la biela, va desde una clavija de esa ranura hacia la derecha. A mitad de camino, una manivela corta en su propio eje está unida a la barra. El extremo derecho de la barra está unido a una varilla vertical que se desliza arriba y abajo entre dos guías. Una línea ovalada delgada muestra el recorrido de la clavija en la ranura.",
  parts: {
    crank: { name: "Manivela con ranura", note: "Una manivela en el eje motor con una ranura larga cortada a lo largo. Gira una vez por cada vuelta de la manivela corta." },
    pin: { name: "Clavija en la ranura", note: "La clavija en el extremo izquierdo de la biela. Se desliza por la ranura mientras gira la manivela. Fíjate en cómo traza un óvalo." },
    pitman: { name: "Biela", note: "Una barra plana larga. Un extremo sujeta la clavija en la ranura. El otro extremo está unido a la varilla vertical. La manivela corta está unida a ella por el medio." },
    crank2: { name: "Manivela corta", note: "Una manivela de longitud fija en su propio eje. Guía el medio de la biela alrededor de un círculo. Esto es lo que hace que la clavija vaya en óvalo." },
    rod: { name: "Varilla vertical", note: "La varilla que empuja y tira. Se desliza arriba y abajo entre dos guías y está unida al extremo derecho de la biela." }
  },
  controls: { r: { label: "Longitud de la manivela corta", presets: { 35: "Corta", 50: "Como en el dibujo", 55: "Larga" } } },
  readouts: { d: "Clavija al eje", w: "Manivela con ranura", x: "Varilla" },
  how: [
    "La manivela corta gira a velocidad constante. Lleva el medio de la biela alrededor de un círculo. El extremo derecho de la biela lo sujeta la varilla, que solo puede deslizarse arriba y abajo. Estas dos uniones deciden adónde va el extremo izquierdo.",
    "El extremo izquierdo lleva una clavija, y la clavija está en la ranura de la manivela grande. Así que la manivela grande tiene que seguir a la clavija. La clavija no se queda a una distancia fija del eje. Se desliza por la ranura, cerca en un lado y lejos en el otro. Su recorrido es un óvalo, dibujado como la línea delgada.",
    "Una manivela corta más larga hace un óvalo más gordo, y la clavija se desliza más lejos en la ranura. Prueba Corta, luego Larga, y mira cómo cambian la primera lectura y el óvalo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra armazón, ni guías, ni medidas. La placa trasera, los cojinetes, la varilla vertical y sus dos guías son inventados. La biela se dibuja como una barra recta, y los ejes y las uniones están colocados de modo que las manivelas nunca se toquen. La manivela corta está detrás de la biela, y la biela pasa por delante del eje motor. Las manivelas cortas más corta y más larga se añadieron para comparar.",
  values: {},
  text: "La manivela con ranura de la izquierda de la figura está en el eje principal de una máquina, y la biela que la conecta con la fuerza motriz alternativa lleva una clavija que trabaja en la ranura de la manivela. Entre la primera manivela y la fuerza motriz hay un eje que lleva una segunda manivela, de radio invariable, conectada con la misma biela. Mientras la primera manivela se mueve en una órbita circular, la clavija del extremo de la biela es obligada a moverse en una órbita elíptica, con lo cual aumenta la palanca de la manivela principal en aquellos puntos que son más favorables para la transmisión de la fuerza."
});
