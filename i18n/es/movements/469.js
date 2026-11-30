M507.tr(469, {
  title: "Movimiento giratorio con agua tibia",
  lede: "Una antigua idea francesa para obtener movimiento giratorio con agua tibia. Un tornillo en un depósito frío empuja aire por un tubo, y las burbujas suben bajo una rueda en un depósito tibio y la hacen girar. La rueda hace girar el tornillo, y como el aire tibio ocupa más espacio que el frío, se supone que esto lo mantiene en marcha.",
  alt: "Dos depósitos de agua, uno junto al otro. En el depósito izquierdo, un tornillo inclinado en un tubo baja hasta una campana. Un tubo va desde la campana hacia arriba por encima de los dos depósitos y baja bajo una rueda de paletas en el depósito derecho. Unos engranajes unen la rueda con la parte superior del tornillo.",
  parts: {
    wheel: { name: "Rueda de aire", note: "Está en el depósito tibio. Las burbujas que suben del tubo quedan atrapadas bajo sus paletas de un lado y levantan ese lado. Mira cómo da la vuelta la paleta roja." },
    screw: { name: "Tornillo", note: "Una hoja en espiral que gira dentro de un tubo fijo en el depósito frío. Girado en este sentido, lleva bolsas de aire hacia abajo hasta la campana del fondo." },
    gears: { name: "Engranajes y ejes", note: "Un aro dentado en la rueda mueve un engranaje pequeño. Su eje hace girar el tornillo mediante dos engranajes cónicos arriba." },
    pipe: { name: "Campana, tubo y tubería", note: "El aire se reúne en la campana, sube por la tubería, la cruza y sale bajo la rueda." },
    mark: { name: "Paleta roja", note: "Una paleta de la rueda, para seguirla mientras gira." }
  },
  speed: false,
  controls: { tw: { label: "Depósito tibio", presets: { "15": "Igual que el frío", "60": "Tibio", "95": "Casi hirviendo" } } },
  readouts: { w: "Rueda", g: "El aire crece" },
  closed: "Tubo",
  how: [
    "Sigue las burbujas blancas. El tornillo del depósito frío empuja bolsas de aire hacia abajo, a la campana. El aire sube por la tubería, la cruza y sale en burbujas bajo la rueda del depósito tibio. Queda atrapado bajo las paletas de la izquierda y hace flotar ese lado hacia arriba, así que la rueda gira. La rueda mueve el tornillo mediante los engranajes.",
    "¿Por qué podría seguir? El aire se hincha al calentarse. El tornillo empuja aire frío hacia abajo, pero ese mismo aire levanta la rueda una vez que se ha calentado y ha crecido. Las burbujas más grandes levantan con más fuerza, así que la rueda recibe un poco más de lo que gasta. En realidad es una máquina de calor, como una máquina de vapor, y solo funciona mientras un depósito se mantiene más caliente que el otro. Brown señala que nadie dice cómo se consigue eso. El rozamiento de las piezas se lleva casi toda la pequeña ganancia.",
    "Prueba un depósito casi hirviendo, y luego ponlo igual que el frío. Sin diferencia de temperatura, el aire no crece y la rueda se frena hasta parar. Elige Cerrado para ver el tubo y la campana como son por fuera."
  ],
  note: "Este modelo está reconstruido a partir de la descripción y el dibujo de Brown. Los soportes de los ejes, los pies de la campana, la forma de las paletas y todos los tamaños son inventados. La máquina se dibuja como la muestra Brown; la velocidad a la que se estabiliza no se calcula con fuerzas reales. Aquí simplemente va más rápido cuanto más crece el aire tibio, tras quitar una parte inventada por el rozamiento, y se para cuando hay demasiado poco. Cuando se ha parado y se vuelve a calentar el depósito, el modelo da una vuelta al tornillo a mano para arrancarlo, como dice Brown que hay que arrancarlo.",
  values: { " rpm": " rpm" },
  text: "Invención francesa para obtener movimiento giratorio a partir de diferentes temperaturas en dos masas de agua. Dos cisternas contienen agua : la de la izquierda a temperatura natural y la de la derecha más alta. En la derecha hay una rueda hidráulica engranada con un tornillo de Arquímedes en la izquierda. De la espiral del tornillo parte un tubo que se extiende por encima y llega a la parte inferior de la rueda. La máquina se arranca girando el tornillo en sentido contrario al de subir agua, forzando así hacia abajo el aire, que asciende por el tubo, lo cruza y desciende, y da movimiento a la rueda ; y, aumentando su volumen con el cambio de temperatura, se dice que mantiene la máquina en movimiento. No se nos informa de cómo se ha de mantener la diferencia de temperatura."
});
