M507.tr(64, {
  title: "Leva de saltos",
  lede: "Una rueda helicoidal gira despacio y sin parar, pero la leva que tiene delante se queda quieta y luego salta hacia delante. Una clavija y un eje hueco con la mitad del extremo cortada dejan que la leva se adelante a la rueda. Así, un impulso lento y constante produce un movimiento rápido y repentino.",
  alt: "Una rueda dentada está de pie, con un tornillo sin fin en un eje horizontal debajo de ella. Delante de la rueda hay una leva roja con forma de letra D. Una palanca amarilla larga está tendida sobre la leva, y un resorte de lámina rizado, encima, la presiona hacia abajo contra ella.",
  parts: {
    worm: { name: "Tornillo sin fin", note: "Un tornillo en el eje motor, llamado también tornillo sin fin. Cada vuelta hace avanzar la rueda un diente." },
    wheel: { name: "Rueda helicoidal", note: "Gira despacio y no se detiene nunca. Su eje lleva una clavija corta en el extremo delantero. La clavija es la que empuja la leva." },
    sleeve: { name: "Eje hueco", note: "Un tubo que gira libre sobre el eje de la rueda. La mitad de su extremo delantero está cortada, así que la clavija tiene media vuelta de holgura." },
    cam: { name: "Leva", note: "Fija al eje hueco. Su borde sube despacio por un lado y cae en vertical por el otro. Fíjate en cómo salta." },
    lever: { name: "Palanca", note: "Gira sobre un pasador en su extremo izquierdo. Su rueda, llamada rodillo, rueda sobre el borde de la leva." },
    spring: { name: "Resorte", note: "Una tira plana de acero elástico fija por su extremo izquierdo. Presiona la palanca contra la leva." }
  },
  speed: { label: "Tornillo sin fin", unit: " rpm" },
  readouts: { wheel: "Rueda", cam: "Leva", jumps: "Saltos" },
  how: [
    "El tornillo sin fin hace girar despacio la rueda, y el eje de la rueda gira con ella. Una clavija de ese eje empuja el borde del eje hueco, así que la leva avanza poco a poco. Mientras avanza, la leva levanta el rodillo y dobla el resorte.",
    "Un poco después del punto más alto, el rodillo llega al lado recto de la leva. Ahora el resorte empuja la leva hacia delante en lugar de frenarla. La leva salta casi media vuelta por sí sola, mucho más deprisa que la clavija. Luego espera, quieta, hasta que la clavija la alcanza y la empuja otra vez.",
    "El corte del eje hueco da a la leva espacio para adelantarse. Baja la velocidad al mínimo y mira cómo se abre el hueco entre la clavija y el borde cortado con cada salto."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa, los cojinetes, el bloque que sujeta el resorte, los tamaños y el número de dientes son inventados. El contorno de la leva sigue el dibujo. Se supone que la palanca y el rodillo no pesan, y la leva se asienta tras su salto gracias a un poco de rozamiento inventado.",
  text: "Otra disposición de movimiento a saltos. El movimiento se comunica a la rueda helicoidal, B, mediante un tornillo sin fin en la parte inferior, que está fijo en el eje motor. Sobre el eje que lleva la rueda helicoidal trabaja otro eje hueco, en el que está fija la leva, A. Un trozo corto de este eje hueco está cortado por la mitad. Una clavija fija en el eje de la rueda helicoidal hace girar el eje hueco y la leva; el resorte que presiona la leva mantiene el eje hueco contra la clavija hasta que llega un poco más allá de lo que muestra la figura, y entonces, al cambiar la dirección de la presión por la forma peculiar de la leva, esta cae de repente, con independencia de la rueda helicoidal, y permanece en reposo hasta que la clavija la alcanza, momento en que se repite la misma acción."
});
