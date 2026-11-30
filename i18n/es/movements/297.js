M507.tr(297, {
  title: "Escape de rueda de linterna",
  lede: "Esta rueda de escape tiene clavijas redondas que sobresalen de su cara en lugar de dientes. Un brazo oscilante lleva dos barras inclinadas que se turnan para atrapar una clavija. Cada oscilación del péndulo deja que la rueda avance la mitad del hueco entre dos clavijas.",
  alt: "Un disco redondo con ocho clavijas que sobresalen de su cara formando un anillo. Sobre el lado derecho del disco, un brazo cuelga de un pasador y baja por delante del disco. El brazo lleva dos barras planas colocadas como una V abierta tumbada de lado: la barra de arriba sube inclinada hacia la derecha y la de abajo baja inclinada hacia la derecha. Un péndulo cuelga del mismo pasador.",
  parts: {
    wheel: { name: "Rueda de clavijas", note: "Un peso, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Fíjate en la clavija roja. Se desliza por la barra de arriba, cae sobre la de abajo, se desliza por ella y cae." },
    pallets: { name: "Paletas", note: "Dos barras planas fijadas al brazo. La barra de arriba atrapa una clavija en su cara superior. La de abajo atrapa la clavija después de que ha pasado el extremo de la de arriba." },
    arm: { name: "Brazo", note: "Oscila sobre el pasador de arriba y lleva las dos paletas. Se muestra transparente, para que veas las clavijas que hay detrás." },
    pend: { name: "Péndulo", note: "Fijado al brazo, oscila con él. Su longitud decide lo deprisa que se balancea el brazo." }
  },
  controls: { len: { label: "Longitud del péndulo", presets: { "290": "Corto", "330": "Medio", "370": "Largo" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación", rec: "Empujado atrás" },
  how: [
    "El peso intenta hacer girar la rueda en el sentido de las agujas del reloj, así que las clavijas de la derecha se mueven hacia abajo. Una clavija baja sobre la cara superior de la barra de arriba y se detiene. La rueda no puede moverse.",
    "La clavija presiona la barra inclinada y la empuja hacia la derecha. Mientras el péndulo oscila en ese sentido, la clavija se desliza por la barra y se sale por su extremo de abajo. Cae un trecho corto sobre la barra de abajo. Ahora la clavija empuja esta barra hacia la izquierda, y cuando el péndulo vuelve, la clavija se desliza por ella y cae por el extremo. Luego la siguiente clavija cae sobre la barra de arriba. Estos empujones mantienen el péndulo oscilando. Al final de cada oscilación, la barra empuja un poco la clavija hacia atrás antes de soltarla. El número de Empujado atrás muestra cuánto.",
    "El péndulo marca el ritmo. Un péndulo largo oscila más despacio, así que los pulsos están más separados. Prueba Corto y luego Largo, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown solo dice que un brazo lleva las dos paletas, así que cómo funcionan se deduce de la imagen. Su flecha muestra la rueda girando al revés, pero con las barras colocadas como en el dibujo, las clavijas solo pueden mantener en marcha un péndulo si la rueda gira en el sentido de las agujas del reloj, y así lo hace aquí. El extremo de abajo de la barra de arriba está cortado más corto de lo dibujado, porque tal como está dibujado una clavija no puede pasar entre las dos barras. El péndulo, la placa trasera y los tamaños son inventados. El brazo está dibujado delante de las clavijas y transparente, donde Brown lo muestra como un contorno de puntos. El peso que hace girar la rueda se ha dejado fuera y se supone que su tirón es constante. Las clavijas se deslizan por las barras sin rozar, y solo el péndulo y la rueda se frenan un poco.",
  values: { " a min": " por min" },
  text: "Un escape con rueda de linterna. Un brazo, A, lleva las dos paletas, B y C."
});
