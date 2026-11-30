M507.tr(66, {
  title: "Peso de saltos",
  lede: "Una rueda helicoidal gira despacio y sin parar. Una bola pesada en un brazo sube con ella, cae por encima de la cima y baja oscilando por sí sola. Un impulso lento y constante produce un movimiento brusco y rápido.",
  alt: "Una rueda dentada está de pie, con un tornillo sin fin en un eje horizontal debajo de ella. Delante, un brazo largo con una gran bola violeta en la punta sale hacia arriba desde el centro, inclinado un poco a la derecha.",
  parts: {
    worm: { name: "Tornillo sin fin", note: "Un tornillo en el eje motor, llamado también tornillo sin fin. Cada vuelta hace avanzar la rueda un diente." },
    wheel: { name: "Rueda helicoidal", note: "Gira despacio y no se detiene nunca. Su eje lleva una clavija corta en el extremo delantero. La clavija es la que levanta el peso." },
    sleeve: { name: "Eje hueco", note: "Un tubo que gira libre sobre el eje de la rueda. La mitad de su extremo delantero está cortada, así que la clavija tiene media vuelta de holgura." },
    weight: { name: "Peso", note: "Una bola pesada en un brazo, fija al eje hueco. Fíjate en cómo sube poco a poco y luego cae." }
  },
  speed: { label: "Tornillo sin fin", unit: " rpm" },
  readouts: { wheel: "Rueda", weight: "Peso", jumps: "Saltos" },
  how: [
    "El tornillo sin fin hace girar despacio la rueda, y el eje de la rueda gira con ella. Una clavija de ese eje empuja el borde del eje hueco. Así el peso sube despacio por el lado derecho.",
    "Cuando la bola pasa por encima de la cima, su propio peso la tira hacia delante. Cae por el lado izquierdo mucho más deprisa de lo que la clavija puede seguirla. El corte del eje hueco la deja caer media vuelta, hasta que el borde lejano del corte la detiene abajo. Entonces cuelga quieta hasta que la clavija da la vuelta y la levanta otra vez.",
    "Baja la velocidad al mínimo y mira la clavija: después de cada caída tiene que recorrer media vuelta antes de tocar de nuevo el eje hueco."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown dice que el brazo está fijo en el eje de la rueda helicoidal. Fijo ahí nunca podría caer por delante, así que aquí está fijo al eje hueco. La placa, los cojinetes, los tamaños y el número de dientes son inventados. La oscilación se apaga gracias a un poco de rozamiento inventado.",
  text: "Una modificación de la 64; se usa un peso, D, unido a un brazo sujeto en el eje de la rueda helicoidal, en lugar del resorte y la leva."
});
