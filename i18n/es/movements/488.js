M507.tr(488, {
  title: "Hélice",
  lede: "Dos palas torcidas en un eje, en la parte trasera de un barco. Cada pala es un trozo corto de rosca de tornillo. Al girar, se enrosca hacia delante por el agua, como un tornillo girando en una tuerca, y empuja el barco.",
  alt: "Una hélice con dos palas anchas en un eje horizontal, vista de lado. Puntos azules pasan junto a ella de izquierda a derecha y aceleran detrás.",
  parts: {
    blades: { name: "Palas", note: "Dos palas anchas, cada una una rebanada de rosca de tornillo. Su inclinación empuja el agua hacia atrás al girar." },
    hub: { name: "Cubo", note: "La pieza gruesa que sujeta las palas al eje. Fíjate en la franja roja para seguirlo mientras gira." },
    shaft: { name: "Eje", note: "Sale por la parte trasera del barco. El motor lo hace girar." }
  },
  controls: { pitch: { label: "Paso", options: { "200": "Fino", "330": "Como en el dibujo", "520": "Grueso" } } },
  readouts: { p: "Avance por vuelta", v: "Barco" },
  viewLabels: { side: "De frente" },
  how: [
    "Mira una pala. No es plana, está torcida, como una vuelta de tornillo cortada corta. Cuando el eje gira, las caras inclinadas barren el agua y la empujan hacia atrás, hacia la derecha. Mira cómo los puntos aceleran detrás de las palas.",
    "Un tornillo girando en una tuerca avanza una rosca en cada vuelta. La hélice intenta hacer lo mismo en el agua, así que cada vuelta debería llevar el barco hacia delante una vuelta de la pala. Esa distancia se llama paso. El agua cede un poco, así que el barco avanza algo menos. Esa pérdida se llama deslizamiento.",
    "Prueba un paso grueso. Las palas quedan más inclinadas, así que cada vuelta lleva el barco más lejos, pero cada vuelta cuesta más trabajo al motor. Un paso fino es fácil de girar, pero lleva el barco menos lejos. Compara la rapidez con que se alejan los puntos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los tamaños y la curva exacta de las palas son inventados. El flujo usa una regla simple: el agua llega a las palas a la velocidad del tornillo y sale más rápida de lo que llegó. El deslizamiento se fijó en un cuarto.",
  values: {},
  text: "Hélice. Las palas son secciones de una rosca de tornillo, y su revolución en el agua tiene el mismo efecto que el funcionamiento de un tornillo en una tuerca, produciendo movimiento en la dirección del eje e impulsando así la embarcación."
});
