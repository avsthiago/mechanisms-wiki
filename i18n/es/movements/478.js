M507.tr(478, {
  title: "Purgador de vapor de dilatación",
  lede: "Un purgador que deja salir el agua de una tubería de vapor pero mantiene el vapor dentro. Funciona porque un tubo de metal se alarga un poco cuando está caliente. El vapor hace que el tubo empuje su extremo contra una válvula y la cierre.",
  alt: "Un tubo largo sujeto por su extremo izquierdo en un bloque, que entra en una bola hueca cortada por la mitad. Dentro de la bola el tubo termina frente a un émbolo que entra desde la derecha. Una palanca acodada con un peso presiona el émbolo hacia el tubo. Un tubo baja desde el fondo de la bola.",
  parts: {
    pipe: { name: "Tubo largo", note: "Trae el agua y el vapor. Está sujeto a la izquierda, así que cuando se alarga solo puede crecer hacia la derecha. Fíjate en la banda roja cerca de su extremo." },
    ball: { name: "Bola hueca", note: "Cortada para que veas el interior. El tubo se desliza por un anillo ajustado en su lado izquierdo, y el agua sale por el tubo de abajo." },
    plunger: { name: "Émbolo", note: "La válvula. Se desliza por un anillo ajustado a la derecha y su extremo plano puede cerrar el extremo del tubo largo." },
    lever: { name: "Palanca con peso", note: "Una palanca acodada con un peso en un brazo. El peso empuja el otro brazo hacia la bola, y empuja el émbolo hacia el tubo." },
    screw: { name: "Tornillo de tope", note: "Atraviesa la palanca y se detiene en un poste. Fija lo cerca que puede llegar el émbolo del tubo." }
  },
  controls: { screw: { label: "Tornillo de tope", options: { out: "Fuera", mid: "Medio", in: "Dentro" } } },
  speed: false,
  readouts: { d: "El tubo crece", g: "Hueco" },
  closed: "Bola",
  how: [
    "El agua se reúne en el extremo del tubo largo. Mientras el émbolo está un poco separado del extremo del tubo, el agua sale por el hueco, entra en la bola y se va por el tubo de abajo. Luego la sigue el vapor.",
    "El vapor está más caliente que el agua, así que el tubo se calienta y se alarga. Está sujeto a la izquierda, así que su extremo derecho avanza hacia el émbolo hasta cerrarse contra él. Ahora el vapor queda atrapado. Cuando se reúne más agua en el tubo, el tubo se enfría, se encoge y el hueco se abre otra vez. La palanca con peso deja que el émbolo ceda si el tubo crece más.",
    "Gira el tornillo de tope hacia dentro o hacia fuera. Metido, el émbolo queda más lejos, así que el tubo se abre con solo un poco de enfriamiento. Sacado, el tubo debe enfriarse mucho más y retiene más agua. Elige Cerrada para ver el purgador como es por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La mitad delantera de la bola y del tubo está cortada para que se vea el interior. Un tubo real crece solo cerca de un milímetro, demasiado poco para verlo, así que el crecimiento se ha hecho muchas veces mayor; las lecturas dan tamaños reales creíbles. Los tiempos y los tamaños son inventados. Los puntos muestran el agua y el vapor.",
  values: { " mm": " mm" },
  text: "Otro purgador de vapor (patente de Ray). La válvula, a, se cierra y se abre por la dilatación y contracción longitudinales del tubo de desagüe, A, que termina en el centro de una esfera hueca unida, C. Una parte del tubo está firmemente sujeta a un soporte fijo, B. La válvula consiste en un émbolo que trabaja en un prensaestopas en la esfera, frente al extremo del tubo, y es presionada hacia el extremo del tubo por una palanca acodada cargada, D, hasta donde lo permiten un tornillo de tope, b, y un tope, c. Cuando el tubo está lleno de agua, su longitud se reduce de modo que la válvula permanece abierta ; pero cuando está lleno de vapor, se dilata de modo que la válvula lo cierra. El tornillo, b, sirve para ajustar la acción de la válvula."
});
