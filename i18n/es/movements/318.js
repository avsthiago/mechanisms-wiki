M507.tr(318, {
  title: "Regulador de reloj de bolsillo",
  lede: "Una palanquita en un reloj de bolsillo te permite hacerlo marchar más rápido o más despacio. Dos clavijas de la palanca sujetan el resorte espiral del volante. Al mover la palanca cambia cuánto resorte queda libre para doblarse.",
  alt: "Un volante de balancín con tres radios, visto de frente. Un resorte fino enrollado está en su centro, con su extremo de fuera sujeto en un bloque pequeño a la izquierda. Una palanca larga gira alrededor del centro y apunta hacia abajo, más allá de la rueda, hasta una escala curva. Dos clavijas pequeñas en la palanca sujetan la vuelta de fuera del resorte. La escala está marcada como lento a la izquierda y rápido a la derecha.",
  parts: {
    balance: { name: "Volante de balancín", note: "Oscila hacia un lado y luego hacia el otro, y marca el ritmo del reloj. Fíjate en el punto rojo de su borde." },
    spring: { name: "Resorte del volante", note: "Una tira fina enrollada. Su extremo de dentro gira con la rueda y su extremo de fuera está sujeto. Solo se dobla la parte que queda dentro de las clavijas; la parte oscura más allá de ellas queda quieta." },
    lever: { name: "Palanca del regulador", note: "Gira sobre un anillo fijo alrededor del centro. Las dos clavijas pequeñas que lleva, llamadas clavijas de raqueta, sujetan el resorte entre ellas." },
    stud: { name: "Perno", note: "Un bloque pequeño que sujeta el extremo de fuera del resorte. No se mueve." }
  },
  controls: { lev: { label: "Palanca", presets: { "0": "Medio", "5": "Rápido", "-5": "Lento" } } },
  readouts: { len: "Resorte usado", beat: "Pulsos", gain: "Adelanta" },
  how: [
    "El volante oscila de un lado a otro, y el resorte enrollado se enrolla y se desenrolla con él. El resorte siempre tira de la rueda hacia el centro, así que sigue oscilando. Cada oscilación deja que el reloj avance un tictac.",
    "Las dos clavijas de la palanca pellizcan la vuelta de fuera del resorte. El resorte solo puede doblarse entre la rueda y las clavijas; más allá de las clavijas queda sujeto. Mueve la palanca hacia la derecha y las clavijas se deslizan por el resorte hacia su centro. Queda menos resorte libre para doblarse, así que está más rígido, y un resorte más rígido hace oscilar la rueda más rápido.",
    "Un movimiento pequeño marca una gran diferencia en un reloj de bolsillo, porque hace tictac cientos de veces por minuto todo el día. Prueba Lento, luego Rápido, y fíjate en cuánto adelanta o atrasa el reloj en un día."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa de atrás, el puente que sujeta el perno y el anillo, y las medidas son inventados. La rueda oscila mucho más despacio que una de verdad para que puedas seguirla. La marcha se calcula solo a partir del largo libre del resorte, y la escala de la placa no tiene unidades reales.",
  values: { "Slow": "Lento", "Fast": "Rápido", " a min": " por min", " min a day": " min por día" },
  text: "Regulador de reloj de bolsillo. El resorte del volante está unido por su extremo de fuera a un perno fijo, R, y por su extremo de dentro al eje del volante. Se forma un punto neutro en el resorte en P al insertarlo entre dos clavijas de raqueta en la palanca, que está montada para girar sobre un anillo fijo concéntrico con el eje del volante, y el resorte solo vibra entre este punto neutro y el eje del volante. Al mover la palanca hacia la derecha, las clavijas de raqueta reducen el largo de la parte activa del resorte, y las vibraciones del volante se hacen más rápidas; y al moverla hacia la izquierda se produce el efecto contrario."
});
