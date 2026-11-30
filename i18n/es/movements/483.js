M507.tr(483, {
  title: "Contador de gas seco",
  lede: "Este contador mide el gas sin ninguna agua dentro. El gas llena dos pares de fuelles de cuero, uno cada vez, y empuja sus placas de un lado a otro. Las placas mueven una válvula que manda el gas al siguiente fuelle, y cada llenado se cuenta.",
  alt: "Un armazón con una repisa cerca de la parte alta. Debajo de la repisa, dos fuelles redondos de cuero están uno junto al otro, cada uno dividido en dos por una placa redonda en el medio. Varillas verticales detrás de los fuelles son balanceadas por las placas. Encima de la repisa, una válvula redonda está bajo un pequeño puente, con una manivela arriba unida a las varillas por eslabones.",
  parts: {
    bellows: { name: "Fuelles", note: "Bolsas de cuero, dos de cada lado. Cada una se llena de gas y luego se comprime hasta vaciarse. Su tamaño es conocido." },
    plates: { name: "Placas y varillas verticales", note: "Cada placa móvil es empujada de un lado a otro por el gas. Unos brazos giran un poco hacia cada lado la varilla vertical que está detrás." },
    links: { name: "Manivela y eslabones", note: "Unos eslabones unen las dos varillas a una manivela. Sus dos pasadores están a un cuarto de vuelta uno del otro, así que la manivela nunca se atasca. Fíjate en la marca roja." },
    valve: { name: "Válvula", note: "Gira con la manivela. Deja entrar el gas en las bolsas que se están llenando y salir de las que se están vaciando." }
  },
  readouts: { f: "Llenados", v: "Gas" },
  speed: { label: "Flujo de gas", unit: " vueltas/min" },
  how: [
    "Cada placa móvil divide su lado en dos bolsas de cuero. La válvula deja entrar el gas en una bolsa, y el gas empuja la placa. La bolsa del otro lado de la placa se comprime, y su gas sale hacia la casa. Después la válvula las intercambia.",
    "Las placas no pueden hacer girar nada por sí solas, así que cada una balancea una varilla vertical detrás de ella. Unos eslabones unidos a la parte alta de las dos varillas giran la manivela, y la manivela gira la válvula. Los dos lados se mueven con un cuarto de vuelta de diferencia, así que una placa siempre empuja con fuerza mientras la otra da la vuelta al final de su recorrido.",
    "Cada bolsa guarda una cantidad conocida de gas, así que todos los llenados cuentan lo mismo. Cambia el flujo de gas: las placas se mueven más rápido, pero el gas contado en cada llenado sigue siendo el mismo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La válvula de Brown es una válvula de corredera; aquí se dibuja como una válvula redonda que gira, y sus conductos no se muestran. Los brazos, los eslabones, el puente sobre la válvula, los tamaños y la cantidad de gas por vuelta son inventados. El contador se ha dejado fuera; los números en pantalla hacen su trabajo.",
  values: {},
  text: "Contador de gas seco. Consta de dos cámaras parecidas a fuelles, A, A', que se llenan alternadamente con gas y se descargan por una válvula, B, algo semejante a la válvula de corredera de una máquina de vapor, movida por las cámaras, A, A'. Siendo conocida la capacidad de las cámaras y registrándose mediante un mecanismo de esfera el número de veces que se llenan, la cantidad de gas que pasa por el contador se indica en las esferas."
});
