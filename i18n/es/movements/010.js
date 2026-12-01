M507.tr(10, {
  title: "Poleas cónicas curvas",
  lede: "Dos conos curvos apuntan en sentidos opuestos y están unidos por una correa. El de arriba es cóncavo y el de abajo es abombado. Si deslizas la correa, la velocidad de abajo cambia con suavidad, y la correa sigue igual de tensa en todas partes.",
  alt: "Dos conos largos y curvos en ejes horizontales, uno sobre el otro, apuntando en sentidos opuestos. El de arriba tiene los lados hundidos y el de abajo los tiene abombados. Una correa plana abierta los une y puede deslizarse a lo largo de ellos.",
  parts: {
    drive: { name: "Cono de arriba", note: "Sus lados están hundidos. Un motor lo hace girar a velocidad constante, y tira de la correa. Fíjate en su franja oscura." },
    driven: { name: "Cono de abajo", note: "Sus lados están abombados. Su velocidad depende de en qué punto de él esté la correa." },
    belt: { name: "Correa", note: "Un aro plano de cuero, sin cruzar. Puede deslizarse por los conos pero nunca cambia de largo. Fíjate en la marca roja mientras da vueltas." }
  },
  controls: { pos: { label: "Posición de la correa", presets: { "0": "Lenta", "50": "Media", "100": "Rápida" } } },
  readouts: { in: "Arriba", out: "Abajo" },
  how: [
    "El cono de arriba gira a velocidad constante y tira de la correa. La correa hace girar el cono de abajo en el mismo sentido. Donde el cono de arriba es grueso, el de abajo es delgado.",
    "Cada vuelta de un cono lleva la correa una vez alrededor de él. En Rápida, la correa está donde el cono de arriba es grueso y el de abajo es delgado, así que el cono de abajo gira más rápido. En Lenta gira más despacio.",
    "Una correa que no está cruzada necesita un poco más de largo entre una polea grande y una pequeña. Por eso los dos tamaños no pueden sumar simplemente lo mismo en todas partes. En el medio, donde los conos tienen un tamaño más parecido, deben ser un poco más gruesos. Por eso los lados son curvos. Prueba Lenta, Media y Rápida. La correa sigue igual de tensa en todos los puntos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y la descripción de Brown. Los tamaños y el armazón son inventados, y se toma el cono de arriba como el que mueve. Brown no da las curvas. Aquí la curva de arriba se eligió para que se parezca a su dibujo. La curva de abajo se calculó después con el largo exacto de una correa abierta, así que la correa tiene el mismo largo en todos los puntos. Su abombamiento salió de ese cálculo, no de copiar el dibujo. Las transmisiones de conos de verdad tienen una horquilla para empujar la correa; aquí se omitió.",
  text: "Es una modificación de la 9, siendo las poleas de forma diferente."
});
