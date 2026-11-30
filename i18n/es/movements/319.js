M507.tr(319, {
  title: "Volante de balancín compensado",
  lede: "El volante de un buen reloj de bolsillo tiene el borde cortado en dos mitades. Cada mitad está hecha de latón y acero unidos. Cuando hace calor, las mitades se curvan hacia dentro, y el reloj mantiene la misma hora.",
  alt: "Un volante de balancín visto de frente. Una barra recta cruza de arriba abajo un buje redondo, con un tornillo pequeño en cada extremo. Desde el extremo de arriba, una tira curva rodea el lado derecho, y desde el extremo de abajo, otra rodea el lado izquierdo. Cada tira lleva un bloque a la mitad de su largo y se queda corta antes de llegar a la barra.",
  parts: {
    bar: { name: "Barra y buje", note: "El centro del volante. Los tornillos de sus extremos sirven para ajustar el reloj. Las mitades del borde están fijas a sus extremos." },
    rim: { name: "Mitades del borde", note: "Cada mitad es de latón por fuera y de acero por dentro, unidos. El extremo libre puede curvarse hacia dentro o hacia fuera." },
    weights: { name: "Pesos", note: "Dos pesos pequeños en el borde. Fíjate en cómo se acercan al centro cuando hace calor." },
    spring: { name: "Resorte del volante", note: "Un resorte fino enrollado detrás de la rueda. Tira de la rueda hacia el centro, así que sigue oscilando." }
  },
  controls: { temp: { label: "Temperatura" } },
  readouts: { plain: "Volante común", this: "Este volante" },
  how: [
    "La rueda oscila de un lado a otro sobre su resorte. Cambia la temperatura y fíjate en los extremos libres del borde. Cuando hace calor, se curvan hacia dentro y acercan los pesos al centro. Cuando hace frío, se abren hacia fuera.",
    "El calor atrasa un reloj común. La rueda se hace un poco más grande y el resorte se hace un poco más débil. Una rueda con su peso lejos del centro cuesta de girar, y una con su peso cerca del centro gira con facilidad. Así que acercar los pesos vuelve a acelerar la rueda. El latón de fuera crece más que el acero de dentro, y eso curva cada mitad hacia dentro.",
    "El movimiento real es demasiado pequeño para verse, y el modelo lo hace mucho más grande. Prueba 5 °C, luego 35 °C, y compara el volante común con este."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El resorte, el bloque que lo sujeta, la placa de atrás y las medidas son inventados. La rueda oscila mucho más despacio que una de verdad. La curvatura se hace mucho mayor que la real para que puedas verla. Las lecturas toman que una rueda común con resorte de acero se atrasa 11 segundos al día por cada grado más de calor, y ajustan la curvatura real para cancelarlo en el ajuste de calor.",
  values: { " s a day": " s por día" },
  text: "Volante de balancín compensado. t, a, t', es la barra principal del volante, con tornillos de ajuste para la regulación en los extremos. t y t' son dos barras compuestas, cuya parte de fuera es de latón y la de dentro de acero, que llevan los pesos, b, b'. Al aumentar el calor, estas barras se curvan hacia dentro por la mayor dilatación del latón, y los pesos son atraídos así hacia dentro, disminuyendo la inercia del volante. Cuando el calor disminuye, se produce el efecto contrario. Este volante compensa tanto su propia dilatación y contracción como la del resorte del volante."
});
