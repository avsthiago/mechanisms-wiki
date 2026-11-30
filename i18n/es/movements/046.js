M507.tr(46, {
  title: "Fusee y caja del resorte",
  lede: "Un resorte enrollado mueve este reloj. Un resorte tira fuerte cuando está muy enrollado y débilmente cuando casi se ha agotado. El cono, llamado fusee, compensa esto, así que el reloj recibe la misma fuerza de giro de principio a fin.",
  alt: "A la izquierda hay una caja redonda con un resorte enrollado dentro. Una cadena la rodea y llega hasta un cono escalonado a la derecha, con la punta fina hacia arriba. Dos barras en la base muestran el tirón del resorte y la fuerza de giro del cono.",
  parts: {
    barrel: { name: "Caja del resorte", note: "Una caja redonda con el resorte dentro. El resorte gira la caja, y la caja tira de la cadena." },
    fusee: { name: "Fusee", note: "Un cono con un escalón en espiral tallado alrededor para que la cadena se apoye en él. Su eje hace girar las ruedas del reloj." },
    spring: { name: "Resorte", note: "Una larga tira de acero enrollada dentro de la caja. Su extremo interior está enganchado al poste oscuro, que está quieto. Fíjate cómo las vueltas se aprietan cuando se le da cuerda y se abren a medida que se desenrolla." },
    bars: { name: "Barras de fuerza", note: "Dos barras que crecen y se encogen con la fuerza. La de la izquierda es cuánto tira el resorte de la cadena. La de la derecha es la fuerza de giro en el eje de la fusee." },
    chain: { name: "Cadena", note: "Une la caja con la fusee. Mientras el reloj anda, sale de la fusee y se enrolla en la caja. Fíjate en el eslabón rojo." }
  },
  controls: { body: { label: "La cadena se enrolla en", options: { fusee: "Fusee", drum: "Tambor liso" } } },
  readouts: { pull: "Tirón del resorte", lever: "Palanca" },
  closed: "Caja del resorte",
  how: [
    "Primero se le da cuerda al reloj. La fusee se gira rápido y tira de la cadena sacándola de la caja del resorte y subiéndola por el escalón en espiral. Eso gira la caja y enrolla bien apretado el resorte. Luego el resorte tira de la cadena hacia atrás, y la fusee gira despacio en sentido contrario. Así funciona el reloj.",
    "Un resorte apretado tira fuerte, por eso la barra de la izquierda es larga. Pero entonces la cadena sale de la parte fina de arriba de la fusee, cerca del eje. Es una palanca corta, así que el fuerte tirón gira el eje solo con suavidad. A medida que el resorte se agota, su tirón se debilita, y la cadena baja a la parte ancha, que es una palanca más larga. El tirón por la palanca se mantiene igual, así que la barra de la derecha no se mueve.",
    "Prueba Tambor liso. Ahora la palanca nunca cambia, así que la fuerza de giro se debilita con el resorte y la barra de la derecha se encoge. Un reloj hecho así no marcaría la hora con regularidad. Elige Cerrado para poner la tapa a la caja del resorte, como en un reloj de verdad."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El resorte visto por la abertura superior de la caja, la base, las dos barras de fuerza y el rápido enrollado de vuelta se añadieron. Los tamaños y los valores de fuerza son inventados. Brown dibuja la fusee con escalones iguales. Aquí su curva se calculó para que la fuerza se mantenga constante, así que los escalones se estrechan hacia arriba. Las ruedas del reloj que mueve la fusee se han dejado fuera.",
  values: {},
  text: "Cadena de fusee y caja del resorte, que son el motor principal de algunos relojes de bolsillo, en particular los de fabricación inglesa. La fusee de la derecha sirve para compensar la pérdida de fuerza del resorte mientras se desenrolla. La cadena está en el diámetro pequeño de la fusee cuando el reloj tiene cuerda completa, pues entonces el resorte tiene la mayor fuerza."
});
