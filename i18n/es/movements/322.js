M507.tr(322, {
  title: "Regla paralela de triángulos",
  lede: "Dos triángulos se cortan de un mismo rectángulo y se colocan con sus bordes inclinados juntos. Uno se desliza sobre el otro, y su borde de abajo siempre apunta hacia el mismo lado. Un lápiz a lo largo de ese borde dibuja líneas que nunca se encuentran.",
  alt: "Dos triángulos planos con un ángulo recto sobre una hoja de papel, unidos por su lado largo e inclinado, con un agujero para el dedo en cada uno. Un lápiz dibuja líneas horizontales a lo largo de la parte de abajo del triángulo inferior mientras este se desliza.",
  parts: {
    held: { name: "Triángulo sujeto", note: "Se aprieta plano sobre el papel y se mantiene quieto. Su borde inclinado es la guía." },
    moving: { name: "Triángulo deslizante", note: "Se desliza a lo largo de la guía. Su borde de abajo baja por la hoja pero nunca gira." },
    pencil: { name: "Lápiz", note: "Dibuja a lo largo del borde de abajo del triángulo deslizante. Fíjate en cómo se acumulan las líneas." }
  },
  controls: { step: { label: "Espacio entre líneas", presets: { "8": "Pequeño", "14": "Medio", "20": "Grande" } } },
  speed: { label: "Velocidad", unit: " ciclos/min" },
  readouts: { s: "Deslizó", n: "Líneas" },
  how: [
    "Mira los largos bordes inclinados. Están cara a cara, así que el triángulo deslizante solo puede moverse a lo largo de esa línea. No puede girar mientras se desliza.",
    "Como solo se desliza, cada borde mantiene su dirección. El lápiz recorre el borde de abajo cada vez, así que todas las líneas apuntan hacia el mismo lado y nunca se encuentran. Cuanto más se desliza el triángulo, más separadas quedan las líneas.",
    "Prueba el espacio Pequeño, luego Grande. Un deslizamiento más largo da huecos más anchos, pero las líneas siguen siendo paralelas."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La hoja de papel y el lápiz se añadieron para mostrar las líneas. Los dos triángulos tienen el mismo grosor, cada uno con un agujero para el dedo como en el dibujo. En el uso real aprietas un triángulo con una mano y empujas el otro; aquí el de arriba se queda quieto. Las medidas son inventadas.",
  values: { "of": "de" },
  text: "Una construcción muy cómoda de regla paralela para dibujar, hecha cortando un cuadrilátero por la diagonal, formando dos triángulos rectángulos, A y B. Se usa deslizando la hipotenusa de un triángulo sobre la del otro."
});
