M507.tr(482, {
  title: "Regulador de gas",
  lede: "La presión en la red de gas de la ciudad sube y baja, y también cambia el número de lámparas encendidas. Este regulador mantiene el gas que va a los quemadores a una presión constante, a pesar de todo. Una campana flotante siente la presión y mueve una válvula pequeña.",
  alt: "Una caja redonda cortada por la mitad, con tapa abombada. Dentro, una campana grande boca abajo tiene el borde sumergido en un anillo de mercurio. Una varilla de la campana mueve una palanca, y en su otro extremo hay una pequeña válvula en forma de copa sobre el extremo del tubo de entrada. El borde con muescas de la válvula se sumerge en su propio anillo de mercurio. El tubo de salida sale abajo a la izquierda.",
  parts: {
    bell: { name: "Campana", note: "Una copa grande boca abajo. El gas que va a los quemadores la llena y empuja su techo hacia arriba. El borde se sumerge en mercurio, así que no se escapa gas alrededor." },
    valve: { name: "Válvula", note: "Una copa pequeña boca abajo sobre el extremo del tubo de entrada. El gas escapa por muescas en el borde, justo encima del mercurio. Cuando la empujan hacia abajo, las muescas se hunden y dejan pasar menos gas." },
    lever: { name: "Palanca", note: "Se balancea sobre un soporte. Cuando la campana sube, empuja la válvula hacia abajo." },
    mercury: { name: "Mercurio", note: "Un metal líquido y pesado, en dos anillos. Sella los bordes de la campana y de la válvula y aun así deja que ambas suban y bajen." }
  },
  controls: { n: { label: "Quemadores encendidos" } },
  readouts: { m: "Red", o: "Quemadores", v: "Válvula" },
  speed: { label: "Oscilaciones de la red", unit: " /min" },
  closed: "Caja",
  how: [
    "El gas de la red sube por el tubo de la derecha y sale por las muescas de la válvula pequeña. Llena el espacio bajo la campana grande y de ahí sale por el tubo de la izquierda hacia los quemadores. El gas bajo la campana empuja su techo hacia arriba.",
    "Si la presión sube, la campana es empujada hacia arriba. Entonces la palanca empuja la válvula hacia abajo, las muescas se hunden en el mercurio y pasa menos gas. Si la presión baja, la campana desciende y la válvula se abre más. La campana se acomoda donde el gas justo sostiene su peso, así que la presión que llega a los quemadores queda casi igual.",
    "La campana es mucho más grande que la válvula, así que el empuje sobre la campana gana. Fíjate en cómo oscila la presión de la red mientras la presión en los quemadores casi no cambia. Luego enciende 2 quemadores, después 12, y mira cuánto se abre la válvula. Elige Cerrada para ver el regulador como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La caja es redonda y está cortada por la mitad para que veas el interior. El soporte de la palanca, los tamaños, el peso de la campana y las presiones son inventados, y la vista exterior de la válvula se ha dejado fuera. El mercurio se dibuja nivelado; en un regulador real el gas lo empuja un poco hacia abajo dentro de la campana y de la válvula.",
  values: {},
  keep: ["kPa"],
  text: "Regulador de gas (patente de Powers) para igualar el suministro de gas a todos los quemadores de un edificio o apartamento, a pesar de las variaciones de presión en la red o de las variaciones producidas al abrir o cerrar el gas para cualquier número de quemadores. La válvula reguladora, D, de la cual se da una vista exterior aparte, está dispuesta sobre el tubo de entrada, E, y unida por una palanca, d, a una copa invertida, H, cuyos bordes inferiores, lo mismo que los de la válvula, se sumergen en canales que contienen azogue. No hay escape de gas alrededor de la copa, H, pero hay muescas, b, en la válvula para permitir que el gas pase sobre la superficie del azogue. A medida que aumenta la presión del gas, esta actúa sobre la superficie interior de la copa, H, que es mayor que la de la válvula, y la copa se levanta así, produciendo un descenso de la válvula en el azogue, contrayendo la abertura de las muescas, b, y disminuyendo la cantidad de gas que pasa. A medida que disminuye la presión, se produce un resultado opuesto. La salida hacia los quemadores está en F."
});
