M507.tr(397, {
  title: "Accionamiento de la lanzadera de una máquina de coser",
  lede: "Una manivela gira de forma constante, pero la lanzadera se detiene durante la mitad de cada vuelta. Luego sale disparada hacia un lado y vuelve. Las máquinas de coser usaban esto para esperar a la aguja y después pasar la lanzadera por el lazo del hilo.",
  alt: "Una palanca curva y vertical, con forma de S larga, está sobre un pivote en la base. Una ranura curva recorre su centro. Una manivela a su lado tiene una clavija roja que corre por la ranura. Desde lo alto de la palanca, un eslabón plano va hacia la izquierda hasta un bloque que se desliza bajo una barra fija.",
  parts: {
    crank: { name: "Manivela", note: "Gira de forma constante sobre su eje. Su clavija roja corre por la ranura de la palanca. Fíjate en la clavija." },
    lever: { name: "Palanca curva", note: "Oscila sobre el pivote de su pie. La mitad de su ranura está curvada alrededor del eje de la manivela, y ahí la clavija se desliza sin mover la palanca." },
    link: { name: "Eslabón", note: "Une lo alto de la palanca con el impulsor de la lanzadera." },
    driver: { name: "Impulsor de la lanzadera", note: "Se desliza bajo la barra y llevaría la lanzadera. Espera, luego va hacia la derecha y vuelve." }
  },
  readouts: { cr: "Manivela", sh: "Lanzadera" },
  how: [
    "La manivela gira a velocidad constante. Su clavija roja está en una ranura curva de la palanca. La palanca solo puede oscilar sobre el pivote de su pie.",
    "La mitad de la ranura está curvada en círculo alrededor del eje de la manivela. Mientras la clavija recorre esa mitad, solo se desliza por la ranura y la palanca se queda quieta. En la otra mitad de la vuelta la clavija ya no está en ese círculo. Tira de la palanca hacia la derecha y la trae de vuelta. El eslabón lo pasa al impulsor de la lanzadera. Así la lanzadera espera media vuelta, y luego va y vuelve.",
    "Baja la velocidad y mira los valores. El ángulo de la manivela sigue aumentando, pero el valor de la lanzadera se queda en 0 mm durante la mitad de cada vuelta."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El cojinete de la manivela, el soporte del pie, los postes que sujetan la barra y todos los tamaños son inventados. La manivela está dibujada más corta que en la figura de Brown. Con su manivela más larga, la palanca tendría que oscilar tanto que el eslabón no llegaría a la barra. La lanzadera en sí se ha dejado fuera.",
  text: "Movimiento circular continuo convertido en rectilíneo alternativo intermitente. Un movimiento usado en varias máquinas de coser para accionar la lanzadera. El mismo movimiento se aplica a las prensas de imprimir de cilindro de tres revoluciones."
});
