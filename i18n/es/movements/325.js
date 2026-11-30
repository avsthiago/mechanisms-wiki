M507.tr(325, {
  title: "Regla paralela de brazos oscilantes",
  lede: "Dos reglas están unidas por dos brazos del mismo largo que giran como puertas. Las reglas pueden abrirse o cerrarse, pero sus bordes siempre siguen paralelos. Un lápiz a lo largo del borde dibuja líneas que nunca se encuentran.",
  alt: "Dos reglas largas y planas, una encima de la otra, sobre una hoja de papel, unidas por dos brazos inclinados con un pasador en cada extremo. Un lápiz dibuja líneas a lo largo del borde de arriba de la regla de arriba.",
  parts: {
    held: { name: "Regla de abajo", note: "Se aprieta sobre el papel y se mantiene quieta." },
    moving: { name: "Regla de arriba", note: "Sube y se desplaza de lado cuando giran los brazos, pero nunca se inclina." },
    arms: { name: "Brazos oscilantes", note: "Dos brazos del mismo largo, sujetos con pasadores por los dos extremos. Siempre se mantienen paralelos entre sí." },
    pencil: { name: "Lápiz", note: "Dibuja a lo largo del borde de arriba de la regla de arriba. Fíjate en cómo se acumulan las líneas." }
  },
  controls: { step: { label: "Espacio entre líneas", presets: { "6": "Pequeño", "12": "Medio", "16": "Grande" } } },
  speed: { label: "Velocidad", unit: " ciclos/min" },
  readouts: { g: "Hueco", n: "Líneas" },
  how: [
    "Cada regla tiene dos pasadores, y los dos brazos los unen por parejas. La distancia entre los pasadores es la misma en las dos reglas, y los brazos tienen el mismo largo. Esos cuatro pasadores y las dos reglas forman siempre una caja inclinada, un paralelogramo.",
    "En un paralelogramo los lados opuestos se mantienen paralelos por mucho que se incline. Así la regla de arriba sube y se desplaza un poco de lado, y nunca gira. El lápiz dibuja líneas paralelas.",
    "Prueba el espacio Pequeño, luego Grande. Fíjate en cómo los brazos se ponen más derechos y la regla de arriba se desplaza de lado."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La hoja de papel y el lápiz se añadieron para mostrar las líneas. El largo de los brazos, la posición de los pasadores y los grosores son inventados. En el uso real sujetas una regla y empujas la otra; aquí la de abajo se queda quieta.",
  values: { "of": "de" },
  text: "Regla paralela formada por dos reglas simples, A, B, conectadas por dos brazos oscilantes con pivote, C, C."
});
