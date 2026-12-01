M507.tr(444, {
  title: "Ariete hidráulico",
  lede: "El agua que baja desde un depósito se detiene de golpe, una y otra vez. Cada vez, su empuje fuerza un poco de agua hacia arriba, a un recipiente lleno de aire. El aire comprimido lanza un chorro más alto que el depósito del que sale todo, sin bomba ni motor.",
  alt: "Dibujo en corte. Un depósito arriba a la izquierda alimenta un tubo que baja y sigue por el fondo hasta una caja. En la caja hay dos válvulas: a la derecha una válvula de descarga con una bola como peso, y a la izquierda una válvula que se abre a un recipiente redondo con aire sobre el agua. Un tubo fino sube desde el agua por la parte de arriba del recipiente y lanza un chorro. Todo está en una pila poco profunda de agua.",
  parts: {
    body: { name: "Depósito y tubo de alimentación", note: "El agua cae del depósito por este tubo largo. El agua en movimiento que hay en él es lo que hace el trabajo." },
    waste: { name: "Válvula de descarga", note: "Cuelga abierta por su peso y deja salir el agua a la pila. Cuando el agua corre lo bastante rápido, la arrastra hacia arriba y se cierra de golpe. Fíjate en la bola roja." },
    delivery: { name: "Válvula de entrega", note: "Deja subir el agua al recipiente de aire, pero nunca volver. Se abre justo después de que la válvula de descarga se cierra de golpe." },
    vessel: { name: "Recipiente de aire y tubo del chorro", note: "El aire atrapado arriba se comprime como un resorte. Sigue empujando agua por el tubo del chorro entre un golpe y otro." }
  },
  controls: { w: { label: "Peso en la válvula de descarga", options: { light: "Ligero", medium: "Medio", heavy: "Pesado" } } },
  speed: { label: "Velocidad del tiempo" },
  readouts: { jet: "Altura del chorro", v: "Flujo del tubo", b: "Pulsos" },
  closed: "Ariete",
  how: [
    "El depósito está más alto que la pila. El agua baja por el tubo largo y sale por la válvula de descarga de la derecha. Va cada vez más deprisa. Cuando corre lo bastante rápido, arrastra la válvula de descarga hacia arriba y la cierra de golpe.",
    "El agua en movimiento del tubo no puede parar de repente. Sigue empujando, abre la otra válvula y fuerza algo de agua dentro del recipiente de aire. Eso comprime el aire. Luego el agua se detiene, rebota un poco, y el peso deja caer la válvula de descarga y la abre otra vez. Empieza un nuevo pulso.",
    "El aire comprimido empuja agua por el tubo fino todo el tiempo, así que el chorro se mantiene constante. Su altura supera la del agua del depósito. Prueba un peso ligero, luego uno pesado, y mira los pulsos y el chorro. Elige Cerrado para ver el ariete como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los tubos y la caja de válvulas se dibujan cuadrados, cortados por el medio, y la guía de la válvula, el canal y los tamaños de las piezas son inventados. El movimiento se calcula a partir de la caída, la longitud del tubo y la presión del aire en el recipiente. El agua real se detiene en una onda de presión mucho más rápida de lo que se muestra; aquí el agua del tubo se trata como un solo bloque sólido.",
  values: { " a min": " por min" },
  text: "Ariete hidráulico de Montgolfier. Una pequeña caída de agua hecha para lanzar un chorro a gran altura o para dar suministro a un nivel alto. Al mantenerse abierta la válvula de la derecha por un peso o por un resorte, la corriente que fluye por el tubo en la dirección de la flecha escapa por ella hasta que su presión, venciendo la resistencia del peso o del resorte, la cierra. Al cerrarse esta válvula, la cantidad de movimiento de la corriente vence la presión sobre la otra válvula, la abre y lanza una cantidad de agua a la cámara de aire globular, por cuya fuerza expansiva del aire se mantiene la corriente ascendente de la boquilla. Al producirse el equilibrio, la válvula de la derecha se abre y la de la izquierda se cierra. Así, por la acción alternada de las válvulas, se eleva una cantidad de agua a la cámara de aire en cada golpe, y la elasticidad del aire da uniformidad al flujo de salida."
});
