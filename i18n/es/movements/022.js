M507.tr(22, {
  title: "Poleas colgadas cada una de su propia cuerda",
  lede: "Varias poleas cuelgan una sobre otra, cada una en su propio lazo de cuerda. Cada polea reduce el tirón a la mitad, así que con tres levantas ocho veces lo que tiras. A cambio, el peso sube muy despacio.",
  alt: "Una viga con una polea fija en su extremo derecho. Debajo, tres poleas cuelgan en una línea inclinada, cada una en un lazo de cuerda atado a la viga y a la polea de arriba. Un peso cuelga de la polea más baja, y el extremo libre de la cuerda va desde la polea fija hacia abajo hasta un cabrestante con manivela.",
  parts: {
    frame: { name: "Polea de arriba", note: "Fija bajo la viga. Solo cambia la dirección de la cuerda, así que puedes tirar hacia abajo en vez de hacia arriba." },
    pulleys: { name: "Poleas móviles", note: "Cada una cuelga en su propio lazo de cuerda. Cada una sube la mitad de rápido que la de arriba." },
    rope: { name: "Cuerdas", note: "Cada lazo está atado a la viga por un extremo y a la polea de arriba por el otro. Fíjate en la marca roja para ver cuánto se tira del extremo libre." },
    weight: { name: "Peso", note: "100 kg, colgados de la polea más baja. Es el que sube más despacio de todos." },
    winch: { name: "Cabrestante de mano", note: "Un tambor movido por una manivela. Recoge el extremo libre de la cuerda, así que puedes ver cuánta cuerda se recoge." }
  },
  controls: { n: { label: "Poleas móviles" } },
  readouts: { r: "Cuerda recogida", l: "Peso elevado" },
  how: [
    "Mira la polea más baja. Cuelga en un lazo de cuerda. Un extremo está atado a la viga y el otro a la polea de arriba. Así, dos cuerdas la sostienen, y cada una soporta la mitad del peso.",
    "La polea de arriba hace lo mismo. Solo tiene que sostener esa mitad, y sus dos cuerdas se la reparten otra vez. Con 3 poleas, 100 kg pasan a 50, luego a 25, luego a 12,5 kg en tu mano. Eso es 2 × 2 × 2 = 8 veces menos.",
    "Ahora fíjate en las velocidades. Cada polea sube la mitad de rápido que la de arriba. Recoge 8 cm de cuerda y las poleas suben 4 cm, 2 cm y 1 cm. Prueba 2 poleas, luego 4, y compara cuánto se mueve el peso."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que muestra 3 poleas móviles; el control también te deja probar con 2 o 4. Brown deja colgando el extremo de la cuerda; aquí baja recto hasta un cabrestante. El cabrestante, los armazones alrededor de las poleas, las anillas y el peso son inventados. Las poleas de verdad rozan en sus pasadores y tienen peso propio, así que un tirón real es algo mayor.",
  text: "Son distintas disposiciones de poleas. Se aplica la regla siguiente a estas poleas: En un sistema de poleas en el que cada polea está abrazada por una cuerda atada por un extremo a un punto fijo y por el otro al centro de la polea móvil, el efecto del conjunto será = el número 2, multiplicado por sí mismo tantas veces como poleas móviles haya en el sistema."
});
