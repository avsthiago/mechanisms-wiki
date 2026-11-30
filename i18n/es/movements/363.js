M507.tr(363, {
  title: "Balancín de tabla",
  lede: "Una tabla larga descansa sobre un poste en el medio. Dos personas se sientan en los extremos y se impulsan del suelo por turnos, así que la tabla sube y baja. Es la forma más sencilla de convertir un empujón en un balanceo de ida y vuelta.",
  alt: "Una tabla larga descansa sobre un poste alto. Está inclinada, con el extremo izquierdo arriba y el derecho abajo. Una figura pequeña se sienta en cada extremo, apoyada en una tabla corta.",
  parts: {
    left: { name: "Persona de la izquierda", note: "Se sienta en el extremo izquierdo. Cuando ese extremo está en el suelo, la persona se impulsa y lo levanta." },
    right: { name: "Persona de la derecha", note: "Se sienta en el extremo derecho y se impulsa del suelo de la misma manera. Fíjate en esta cuando cambies el peso." },
    plank: { name: "Tabla", note: "Una tabla larga que gira alrededor del medio. Cuando un extremo baja, el otro sube." },
    post: { name: "Poste", note: "El soporte sobre el que gira la tabla, sujeto por dos tornapuntas curvas. No se mueve." }
  },
  controls: { m: { label: "Persona de la derecha", options: { "30": "Mismo peso", "40": "Algo más pesada", "60": "El doble de pesada" } } },
  speed: { label: "Ritmo", unit: " empujones por min" },
  readouts: { t: "Inclinación", n: "Balanceos" },
  how: [
    "Cuando un extremo toca el suelo, la persona que está en él se impulsa. Ese extremo sube y el otro baja hasta tocar el suelo. Entonces la otra persona se impulsa, y la tabla se balancea de vuelta.",
    "La gravedad tira de cada persona hacia abajo, y cada tirón hace girar la tabla alrededor del poste. Dos personas iguales, a distancias iguales, giran la tabla con la misma fuerza en sentidos opuestos, así que queda equilibrada. Hasta un empujón pequeño puede llevarla de un lado al otro.",
    "Haz más pesada a la persona de la derecha y la tabla deja de estar equilibrada. El extremo pesado se queda abajo y el empujón puede levantarlo solo un poco. Prueba Mismo peso, luego Algo más pesada, luego El doble de pesada."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown no muestra a las personas; las dos figuras, el suelo, la base y todos los tamaños se inventaron. La tabla se detiene donde su extremo toca el suelo, un poco más abajo que en el dibujo. Los empujones están sincronizados para seguir cada golpe contra el suelo. Los pesos y el balanceo vienen del equilibrio y la gravedad reales. La opción de peso de la persona se añadió para comparar.",
  values: {},
  text: "Balancín de tabla, una de las ilustraciones más sencillas de un movimiento circular limitado, oscilante o alternativo."
});
