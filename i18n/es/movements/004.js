M507.tr(4, {
  title: "Correa cruzada hacia un eje vertical",
  lede: "Una correa lleva el giro de un eje horizontal a uno vertical situado debajo. Dos poleas guía bajan la correa y la llevan hasta un tambor del eje vertical. Cruzar la correa hace que se agarre mejor a las poleas.",
  alt: "Una polea grande con radios arriba, dos poleas guía pequeñas abajo a la izquierda y a la derecha, y un tambor en un eje vertical entre ellas. Una correa plana se cruza debajo de la polea de arriba, baja hasta las poleas guía y da una vuelta al tambor.",
  parts: {
    drive: { name: "Polea motriz", note: "La polea grande de arriba. Su eje apunta hacia ti. Gira siempre en el mismo sentido y tira de la correa." },
    driven: { name: "Tambor", note: "Un tambor en un eje vertical, entre las poleas guía. La correa le da una vuelta. Fíjate en la franja oscura de arriba." },
    guide: { name: "Poleas guía", note: "Dos poleas pequeñas sobre pasadores fijos. Pasan la correa de su inclinación a un tramo horizontal hacia el tambor." },
    belt: { name: "Correa", note: "Un aro plano de cuero. Entre las poleas guía y el tambor, cada mitad da un cuarto de vuelta de torsión. Fíjate en la marca roja mientras da vueltas." }
  },
  controls: { belt: { label: "Correa", options: { cross: "Cruzada", open: "Abierta" } } },
  readouts: { in: "Polea de arriba", out: "Tambor" },
  how: [
    "La polea de arriba baja la correa hasta las poleas guía. Desde cada una, la correa va horizontal hasta el tambor. Le da una vuelta y sale por el otro lado, un poco más arriba.",
    "En los tramos horizontales la correa da un cuarto de vuelta. Así queda plana sobre el tambor, cuyo eje está vertical. El eje de arriba y el eje del tambor están en un mismo plano, en ángulo recto.",
    "Prueba cruzada, luego abierta. Con la correa abierta toca menos de la mitad de la polea de arriba. Cruzada, la abraza casi toda, y se agarra mucho mejor. Fíjate también en que el tambor gira al revés."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y la descripción de Brown. Los tamaños, la distancia entre los ejes y el armazón son inventados. Brown no dice qué polea mueve; aquí lo hace la de arriba. En su dibujo la correa parece enrollarse al tambor; aquí da exactamente una vuelta. Por eso la polea guía derecha está un poco más alta que la izquierda.",
  text: "Un método para transmitir el movimiento de un eje a otro en ángulo recto cuyo eje está en el mismo plano. Se muestra con una correa cruzada. Puede usarse una correa abierta, pero es preferible la cruzada, porque da más superficie de contacto."
});
