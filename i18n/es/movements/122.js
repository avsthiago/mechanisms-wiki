M507.tr(122, {
  title: "Dos engranajes con manivela y una barra",
  lede: "Dos engranajes de distinto tamaño giran juntos. Un pasador corto en cada engranaje empuja una varilla, y las dos varillas empujan un eslabón vertical. Una barra unida al centro de ese eslabón se desliza de un lado a otro. Sus recorridos no son todos iguales, porque los dos pasadores tiran juntos en unos momentos y en contra en otros.",
  alt: "Una rueda dentada grande encima de otra más pequeña, engranadas. Cada una tiene un pasador cerca del borde. Una varilla va de cada pasador a los extremos de un eslabón vertical a la derecha. Una barra fija al centro del eslabón sale hacia la derecha.",
  parts: {
    drive: { name: "Engranaje motor", note: "El engranaje más grande, arriba. Hace girar al engranaje movido, y tiene un pasador cerca del borde que empuja una varilla." },
    driven: { name: "Engranaje movido", note: "El engranaje más pequeño. Gira más rápido y al revés. Su pasador empuja la segunda varilla. Fíjate en la franja roja." },
    link: { name: "Pasadores de manivela, bielas y eslabón", note: "Un pasador de manivela en cada engranaje mueve una biela. Las dos bielas sujetan los extremos de un eslabón vertical, que se balancea cuando lo empujan." },
    bar: { name: "Barra deslizante", note: "Está unida al centro del eslabón y solo puede deslizarse hacia los lados entre dos guías. La banda roja muestra cuánto se ha movido." }
  },
  controls: { wr: { label: "Pasador del engranaje movido", options: { "12": "Cerca del centro", "18": "En el medio", "24": "Cerca del borde" } } },
  readouts: { up: "Engranaje motor", lo: "Engranaje movido", bar: "Barra" },
  how: [
    "Haz girar los engranajes y los dos pasadores dan vueltas en círculos. Cada pasador empuja su biela, y las dos bielas balancean el eslabón vertical. La barra unida al centro del eslabón no puede balancearse, así que se desliza de un lado a otro.",
    "Los engranajes tienen distinto tamaño, así que no giran una vuelta por cada vuelta del otro. El pasador del engranaje movido se adelanta un poco al otro pasador en cada vuelta. Por eso los pasadores se encuentran de una forma nueva cada vez, y los recorridos de la barra cambian de longitud. Hacen falta varias vueltas hasta que el patrón se repite.",
    "Prueba los tres lugares para el pasador del engranaje movido. Fíjate en cómo los recorridos de la barra se hacen más largos o más cortos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa detrás de los engranajes, la base, las guías de la barra, el número de dientes, las longitudes de las bielas y del eslabón, y el grosor de cada pieza son inventados. Los pasadores se pusieron más cerca de los centros que en el dibujo, para que las bielas no se atasquen nunca durante una vuelta completa. La elección del lugar del pasador se añadió para mostrar qué cambia.",
  text: "La rotación de los dos engranajes rectos, con muñequillas de manivela unidas, produce un recorrido alternativo variable de la barra horizontal."
});
