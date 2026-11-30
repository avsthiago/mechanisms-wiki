M507.tr(342, {
  title: "Máquina atmosférica de balancín",
  lede: "Una antigua máquina de bombeo que funciona haciendo el vacío. El vapor llena el cilindro y luego un chorro de agua fría lo vuelve a convertir en agua y casi no deja nada. El aire de fuera empuja el pistón hacia abajo y el balancín levanta la pesada varilla de la bomba en el otro extremo.",
  alt: "Un largo balancín de madera oscila sobre un pivote en lo alto de un muro. En el extremo izquierdo, una cabeza de hierro curva y ranurada cuelga bajo el balancín, sujeta por dos tirantes cruzados desde un poste sobre el pivote. El extremo derecho tiene una cabeza curva más sencilla. Una cadena cuelga de la cabeza izquierda hasta un pistón en un cilindro abierto por arriba. Una cadena cuelga de la cabeza derecha hasta una pesada varilla de bomba que baja a una bomba.",
  parts: {
    beam: { name: "Balancín y cabezas de arco", note: "Un balancín largo que oscila sobre un pivote en el muro. Los bordes curvos de las cabezas de sus extremos son partes de un mismo círculo alrededor del pivote. Dos tirantes cruzados y un poste sobre el pivote mantienen rígida la cabeza izquierda." },
    chains: { name: "Cadenas", note: "Cada cadena está fija a lo alto de una cabeza de arco y se apoya a lo largo de su curva. Fíjate en cómo el eslabón rojo rueda sobre la curva, subiendo y bajando." },
    piston: { name: "Pistón", note: "Se desliza en el cilindro, que está abierto por arriba. El aire de arriba lo presiona hacia abajo todo el tiempo." },
    pump: { name: "Varilla de bomba y peso", note: "Una varilla pesada que mueve la bomba en la mina. Su peso hace subir de nuevo el pistón." },
    steam: { name: "Vapor", note: "Llena el cilindro bajo el pistón. Es pálido cuando queda poco." }
  },
  controls: { spray: { label: "Chorro de agua fría", options: { on: "Encendido", off: "Apagado" } } },
  speed: { label: "Velocidad", unit: " carreras por min" },
  readouts: { ph: "Fase", p: "Bajo el pistón", n: "Carreras" },
  closed: "Cilindros",
  how: [
    "Primero entra vapor, más o menos a la misma presión que el aire, bajo el pistón. Ahora el aire empuja el pistón desde arriba y el vapor lo empuja desde abajo, así que se anulan. La pesada varilla de la bomba desciende y hace subir el pistón.",
    "Luego se lanza un chorro de agua fría dentro del cilindro. El vapor se convierte otra vez en unas pocas gotas de agua y casi no queda nada bajo el pistón. El aire de arriba sigue presionando hacia abajo, así que empuja el pistón con fuerza. El balancín oscila y levanta la pesada varilla de la bomba, y la bomba saca agua de la mina.",
    "Las cabezas curvas mantienen las dos cadenas colgando rectas, así que las varillas suben y bajan en línea recta. Mira la lectura bajo el pistón. Luego apaga el chorro de agua fría y mira qué pasa. Elige Cerrado para ver el cilindro y la bomba tal como se ven por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown solo muestra el extremo del balancín del lado del cilindro, con su cabeza ranurada, el poste y los tirantes. El otro extremo, el muro y sus cojinetes, la bomba, el peso, las tuberías, el suelo y todos los tamaños son inventados, y también las fuerzas que marcan el ritmo. La válvula de vapor y el desagüe del agua se quitaron. El cilindro está dibujado transparente para que se vean el pistón y el vapor.",
  values: { "Steam in": "Entra vapor", "No spray": "Sin chorro", "Air pushes": "El aire empuja", "Cold spray": "Chorro frío" },
  keep: ["kPa"],
  text: "Antigua máquina de balancín de bombeo, de simple efecto, que funciona con el principio atmosférico, con conexión por cadena entre el vástago del pistón y un segmento en el extremo del balancín. El cilindro está abierto por arriba. Se admite vapor a muy baja presión bajo el pistón, y el peso de la varilla de la bomba, etc., en el otro extremo del balancín, ayuda a subir el pistón. Luego el vapor se condensa por inyección, y así se produce un vacío bajo el pistón, que entonces es empujado hacia abajo por la presión atmosférica, subiendo así la varilla de la bomba."
});
