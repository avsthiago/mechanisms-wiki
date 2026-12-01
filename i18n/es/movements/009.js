M507.tr(9, {
  title: "Poleas cónicas",
  lede: "Dos conos apuntan en sentidos opuestos y están unidos por una correa. Si deslizas la correa, la velocidad del cono de abajo cambia poco a poco, sin saltos. Las máquinas de hilar algodón lo usan para acelerar o frenar con suavidad.",
  alt: "Dos conos largos en ejes horizontales, uno sobre el otro, apuntando en sentidos opuestos. Una correa plana cruzada los une y puede deslizarse a lo largo de ellos.",
  parts: {
    drive: { name: "Cono de arriba", note: "Lo mueve un motor a velocidad constante. Tira de la correa. Fíjate en su franja oscura." },
    driven: { name: "Cono de abajo", note: "Apunta al otro lado. Su velocidad depende de en qué punto de él esté la correa." },
    belt: { name: "Correa", note: "Un aro plano de cuero, cruzado entre los conos. Puede deslizarse por ellos pero nunca cambia de largo. Fíjate en la marca roja mientras da vueltas." }
  },
  controls: { pos: { label: "Posición de la correa", presets: { "0": "Lenta", "50": "Media", "100": "Rápida" } } },
  readouts: { in: "Arriba", out: "Abajo" },
  how: [
    "El cono de arriba gira a velocidad constante y tira de la correa. La correa está cruzada, así que hace girar el cono de abajo al revés. Donde el cono de arriba es grueso, el de abajo es delgado.",
    "Cada vuelta de un cono lleva la correa una vez alrededor de él. En Rápida, la correa está donde el cono de arriba es grueso y el de abajo es delgado. Así, el cono de abajo gira más rápido que el de arriba.",
    "Una sola correa debe servir en todos los puntos de los conos. Una correa cruzada mantiene el mismo largo si los dos tamaños suman siempre lo mismo. Los conos rectos hacen justo eso. Prueba Lenta, luego arrastra despacio hasta Rápida, y fíjate en cómo sube la velocidad de abajo mientras la correa sigue tensa."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y la descripción de Brown. Los tamaños y el armazón son inventados, y se toma el cono de arriba como el que mueve. El dibujo de Brown muestra la correa de canto, así que no se puede saber si está cruzada. Aquí está cruzada, porque así los conos rectos mantienen la correa exactamente del mismo largo. Con una correa abierta, los conos rectos la dejarían algo floja en el medio. Las transmisiones de conos de verdad tienen una horquilla para empujar la correa; aquí se omitió.",
  text: "Poleas cónicas para el mismo fin que las de la 8. Este movimiento se usa en la maquinaria del algodón y en todas las máquinas que deben funcionar con una velocidad que aumenta o disminuye gradualmente."
});
