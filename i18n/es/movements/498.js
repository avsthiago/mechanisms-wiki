M507.tr(498, {
  title: "Manómetro de sifón",
  lede: "Un tubo de vidrio en U, con mercurio en la curva, mide la presión del vapor. El vapor empuja el mercurio hacia abajo de un lado y hacia arriba del otro. La diferencia de altura muestra con cuánta fuerza empuja el vapor.",
  alt: "Un tubo de vidrio en U, alto. La rama izquierda está unida arriba a un tubo con un grifo que viene de una caldera. La rama derecha está abierta arriba y tiene una escala al lado. El mercurio llena la curva y queda más alto en la rama derecha que en la izquierda.",
  parts: {
    tube: { name: "Tubo de vidrio", note: "Un tubo doblado en U. El lado izquierdo está unido al tubo de vapor y el lado derecho está abierto al aire." },
    mercury: { name: "Mercurio", note: "Un metal líquido, más de trece veces más pesado que el agua. Fíjate en cómo se mueven sus dos superficies." },
    pipe: { name: "Tubo y grifo", note: "Trae el vapor de la caldera hasta lo alto del lado izquierdo. El grifo puede cortarlo." },
    scale: { name: "Escala", note: "Muestra la presión del vapor en kilopascales, leída en lo alto del mercurio a la derecha." }
  },
  controls: { p: { label: "Presión del vapor", unit: " kPa", presets: { "0": "Ninguna", "20": "Baja", "40": "Media", "60": "Alta" } } },
  readouts: { p: "Vapor", h: "Diferencia de nivel" },
  how: [
    "Sin vapor, los dos lados de la U tienen el mercurio a la misma altura. Entonces entra el vapor por lo alto del lado izquierdo. Empuja el mercurio hacia abajo ahí, y el mercurio sube por el lado derecho, que solo tiene aire encima.",
    "El mercurio se detiene cuando el peso extra del lado más alto equilibra el empuje del vapor. Cuanto más fuerte empuja el vapor, mayor es la diferencia de altura. Este es el manómetro más exacto que existe. Pero una caldera con diez veces la presión del aire necesitaría una columna de unos 7,6 m de altura, así que solo sirve para presiones suaves.",
    "Un lado baja mientras el otro sube, así que las marcas de la escala están a la mitad de distancia que la altura real. Prueba Ninguna, luego Alta, y fíjate en cómo las dos superficies se mueven la misma distancia."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La escala de Brown tiene las marcas de 0 a 6; aquí cada marca vale 10 kilopascales, y el modelo se dibuja a la mitad del tamaño. La tabla, las pinzas, las conexiones y la forma del grifo son inventadas. El vapor real se convertiría en agua en lo alto del mercurio; aquí se muestra como un relleno claro.",
  values: {},
  keep: ["kPa"],
  text: "Manómetro de sifón. La parte inferior del tubo doblado contiene mercurio. La rama del tubo junto a la cual está marcada la escala está abierta arriba, y la otra rama está unida a la caldera de vapor o a otro aparato cuya presión se debe indicar. La presión sobre el mercurio en una de las ramas hace que este descienda en ella y suba en la otra, hasta que se establece un equilibrio entre el peso del mercurio y la presión del vapor en una rama, y el peso del mercurio y la presión de la atmósfera en la otra. Este es el manómetro más exacto que se conoce; pero como la alta presión exige un tubo tan largo, ha cedido su lugar a aquellos que son en la práctica suficientemente exactos y de forma más cómoda."
});
