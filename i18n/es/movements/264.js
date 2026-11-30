M507.tr(264, {
  title: "Dos ruedas helicoidales en un tornillo sin fin",
  lede: "Un tornillo sin fin mueve dos ruedas del mismo tamaño, una al lado de la otra. Una rueda tiene un diente más que la otra, así que gira un poquito más despacio. Las dos se van separando poco a poco, y es una manera de contar un número muy grande de vueltas.",
  alt: "Dos ruedas dentadas grandes están una al lado de la otra sobre un mismo eje horizontal, vistas de canto. Un tornillo sin fin grueso está sobre las dos. Dos agujas delgadas se alzan desde el eje junto a las ruedas, una en cada rueda.",
  parts: {
    worm: { name: "Tornillo sin fin", note: "Un tornillo grueso que está sobre la parte de arriba de las dos ruedas. Un engranaje que mueve un tornillo así se llama rueda helicoidal. Cada vuelta hace avanzar cada rueda un diente." },
    w1: { name: "Rueda helicoidal fija", note: "Fija al eje. Su aguja está en el extremo lejano del eje." },
    w2: { name: "Rueda helicoidal suelta", note: "Gira libremente sobre el eje. Tiene un diente más, así que es un poco más lenta. Su aguja está en un tubo que sale de la rueda." }
  },
  controls: { n2: { label: "Rueda helicoidal suelta", options: { "20": "Mismos dientes", "21": "Un diente más" } } },
  speed: { label: "Velocidad del tornillo sin fin" },
  readouts: { t: "Tornillo sin fin", g: "Separación" },
  how: [
    "Gira el tornillo sin fin y las dos ruedas avanzan despacio en el mismo sentido. Cada vuelta del tornillo hace avanzar cada rueda un diente. Al principio las dos agujas están juntas.",
    "Un diente es un paso más pequeño en la rueda que tiene más dientes, porque sus dientes están más juntos. Por eso esa rueda se queda un poco atrás en cada vuelta. La separación entre las agujas crece la misma cantidad pequeña cada vez. Hacen falta tantas vueltas del tornillo como los dos números de dientes multiplicados para que una rueda gane una vuelta entera.",
    "Prueba Mismos dientes y las agujas nunca se separan. Luego prueba Un diente más y mira cómo crece la separación. Mira desde el lado para ver las agujas."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown usa ruedas de 100 y 101 dientes; este modelo usa muchos menos para que la separación se pueda ver en minutos. Los soportes, la base y los tamaños son inventados. Como dice Brown, las ruedas son del mismo tamaño, así que los dientes de la rueda suelta están un poco más juntos que la rosca del tornillo. Un par real tallaría los dientes para que encajen.",
  values: { " turns": " vueltas", " turn": " vuelta" },
  text: "Dos ruedas helicoidales de igual diámetro, pero una con un diente más que la otra, ambas engranadas con el mismo tornillo sin fin. Supongamos que la primera rueda tiene 100 dientes y la segunda 101: una rueda ganará una revolución sobre la otra durante el paso de 100 × 101 dientes de cualquiera de las ruedas por el plano de los centros, o durante 10 100 revoluciones del tornillo sin fin."
});
