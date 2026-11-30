M507.tr(157, {
  title: "Palanca acodada y biela",
  lede: "Un disco que gira tira de una varilla, y la varilla balancea una palanca doblada en una esquina, llamada palanca acodada. El otro brazo de la palanca acodada empuja una segunda varilla hacia arriba y hacia abajo. Así un giro se convierte en un movimiento recto de ida y vuelta, en un lugar bien alejado del disco.",
  alt: "Un disco grande a la izquierda con una clavija cerca del borde. Una varilla larga y delgada va desde la clavija hasta la parte superior de una palanca acodada a la derecha. Su otro brazo llega hacia un lado hasta una varilla que cuelga a través de una guía.",
  parts: {
    disc: { name: "Disco", note: "Una rueda plana en un eje. Gira a velocidad constante y mueve todo lo demás." },
    pin: { name: "Clavijas", note: "Clavijas redondas que unen las piezas. Fíjate en la del disco. Da vueltas en círculo." },
    link: { name: "Biela", note: "Una barra larga desde la clavija del disco hasta la parte superior de la palanca. Un extremo da vueltas, así que la barra se balancea al empujar y tirar." },
    lever: { name: "Palanca acodada", note: "Una palanca con dos brazos en una esquina. Gira sobre una clavija fija en la esquina, balanceándose de un lado a otro." },
    rod: { name: "Varilla deslizante", note: "Una varilla que cuelga del extremo del brazo inferior de la palanca. Una guía fija le permite moverse solo hacia arriba y hacia abajo." }
  },
  controls: { r: { label: "Clavija en el disco", options: { 40: "Cerca del centro", 55: "Media", 70: "Lejos" } } },
  readouts: { rod: "Varilla", lev: "Palanca", disc: "Disco" },
  how: [
    "La clavija del disco da vueltas en círculo. Tira y empuja de la varilla larga. La varilla balancea la parte superior de la palanca, así que la palanca oscila de un lado a otro sobre su clavija fija.",
    "El brazo inferior de la palanca sube y baja con ella. Arrastra la varilla deslizante, y la guía mantiene esa varilla moviéndose en línea recta. Una vuelta del disco da un viaje hacia arriba y uno hacia abajo.",
    "Mueve la clavija del disco. Prueba Cerca del centro, luego Lejos, y mira la lectura de la varilla. Una clavija más alejada del centro mueve más la palanca, así que la varilla deslizante llega más lejos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La palanca acodada está movida un poco a la derecha de donde la dibuja Brown. Si no, la biela se atascaría cuando la clavija pasa cerca de la palanca. El eje, los postes, la base y la guía son inventados. El brazo inferior termina en una clavija que se desliza por una ranura en la cabeza de la varilla, porque la punta del brazo se mueve en un arco pequeño. Las posiciones de la clavija en el disco se añadieron para comparar.",
  values: {},
  text: "Una modificación del movimiento descrito en último lugar; se sustituye la ranura de la palanca acodada por una biela."
});
