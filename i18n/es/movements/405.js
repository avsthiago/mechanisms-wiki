M507.tr(405, {
  title: "Dibujar hipérbolas",
  lede: "Una regla que gira sobre una clavija y un trozo de cordón dibujan una hipérbola, una curva con dos brazos abiertos. El lápiz mantiene el cordón tenso contra la regla. Luego se pasa la regla a la otra clavija para dibujar la curva opuesta.",
  alt: "Dos líneas de puntos se cruzan sobre una hoja de papel. Dos clavijas están sobre la línea vertical, una sobre el cruce y otra debajo. Una regla larga gira sobre la clavija de arriba. Un cordón va del extremo inferior de la regla, por su borde hacia arriba, hasta un lápiz, y del lápiz a la clavija de abajo. El lápiz dibuja una curva que rodea la clavija de abajo.",
  parts: {
    rule: { name: "Regla", note: "Gira sobre una clavija. Su borde apunta siempre directamente a esa clavija. Se le da la vuelta para dibujar la otra mitad de cada curva." },
    string: { name: "Cordón", note: "Atado al extremo lejano de la regla y enlazado en la otra clavija. Su longitud nunca cambia." },
    pins: { name: "Clavijas", note: "Dos clavijas sobre la línea vertical. Son los dos focos de las curvas." },
    pencil: { name: "Lápiz", note: "Mantiene el cordón tenso contra la regla. Fíjate en cómo traza las dos curvas." }
  },
  controls: { a: { label: "Longitud del cordón", options: { "95": "Corto", "84": "Medio", "70": "Largo" } } },
  speed: { label: "Velocidad", unit: " vueltas por min" },
  readouts: { r1: "Hasta la clavija de la regla", r2: "Hasta la clavija del cordón", d: "Diferencia" },
  how: [
    "La regla gira sobre la clavija de arriba. El cordón va desde el extremo de la regla, por su borde hasta el lápiz, y luego a la clavija de abajo. Al abrirse la regla, el lápiz se desliza por ella y dibuja la curva de abajo. Luego se da la vuelta a la regla para dibujar la otra mitad.",
    "Cuando el lápiz se aleja de la clavija de la regla, el cordón a lo largo de la regla se acorta. Todo ese cordón pasa a la parte que hay entre el lápiz y la otra clavija. Así las dos distancias aumentan lo mismo, y su diferencia nunca cambia. Eso es lo que hace que la curva sea una hipérbola.",
    "Después la regla y el cordón intercambian las clavijas, y la curva de arriba se dibuja igual. Prueba un cordón corto, luego uno largo, y mira la diferencia en los valores y la forma de las curvas."
  ],
  note: "Este modelo está reconstruido a partir de la descripción de Brown. El papel, la longitud de la regla y las longitudes del cordón son inventados. Brown dibuja un hilo atado en el extremo de la regla; aquí va a lo largo del borde de la regla. La regla se levanta de su clavija para darle la vuelta y para pasarla a la otra clavija. Brown llama parábola a la curva en un lugar, pero la herramienta dibuja una hipérbola.",
  text: "Medio mecánico para describir hipérbolas, dados sus focos y vértices. Supongamos que las curvas son dos hipérbolas opuestas, y que los puntos de la línea central vertical de puntos son sus focos. Un extremo de la regla gira sobre un foco como centro, y por él pasa uno de sus bordes. Un extremo del hilo está enlazado en una clavija puesta en el otro foco, y el otro extremo está sujeto al otro extremo de la regla, con el juego justo entre ambos para permitir que la altura llegue al vértice cuando la regla coincide con la línea central. Un lápiz sujeto en el seno del hilo, y mantenido junto a la regla mientras esta se aparta de la línea central, describe una mitad de parábola; luego se invierte la regla para la otra mitad."
});
