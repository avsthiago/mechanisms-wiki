M507.tr(47, {
  title: "Embrague de fricción",
  lede: "Dos ejes se encuentran punta con punta. Un cono de uno puede empujarse dentro de una copa del otro, y el roce hace girar el segundo eje. Así una máquina pesada arranca con suavidad en vez de con un tirón brusco.",
  alt: "Un eje con una copa ancha en el extremo, mostrada con un cuarto cortado. Un cono en un segundo eje encaja dentro de la copa. Una palanca de abajo desliza el cono hacia dentro y hacia fuera.",
  parts: {
    drive: { name: "Copa motriz", note: "Una copa ancha fija al extremo del eje motriz. Tiene un cuarto cortado para que veas el interior. Su pared interior es inclinada, como el interior de un cuenco." },
    cone: { name: "Cono deslizante", note: "Encaja dentro de la copa. Se desliza a lo largo del eje conducido, pero siempre gira con él. Fíjate en la franja oscura de su cara." },
    out: { name: "Eje conducido", note: "Lleva una chaveta larga, llamada lengüeta, por la que se desliza el cono. Su extremo gira libre en un agujero de la copa." },
    lever: { name: "Palanca", note: "Empuja el cono dentro de la copa o lo saca. Su extremo superior está en un anillo que entra en una ranura alrededor del cubo del cono." }
  },
  controls: { clutch: { label: "Embrague", options: { in: "Acoplado", out: "Desacoplado" } } },
  readouts: { in: "Eje motriz", out: "Eje conducido" },
  closed: "Copa",
  how: [
    "El eje motriz y su copa giran todo el tiempo. El eje conducido solo gira cuando el cono está apretado dentro de la copa. Entonces el lado inclinado del cono y la pared inclinada de la copa se rozan con fuerza.",
    "Rozar no es agarrar con firmeza. Al principio la copa resbala sobre el cono, y el eje conducido se acelera poco a poco. Cuando los dos giran a la misma velocidad dejan de resbalar y giran como uno solo. Saca el cono y el eje conducido se va frenando despacio.",
    "Prueba Desacoplado y espera a que el eje conducido se detenga. Luego prueba Acoplado. Mira cómo su velocidad sube en el indicador en vez de saltar. Elige Cerrado para ver la copa entera, como se ve desde fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown, que muestra el embrague cortado por la mitad. Aquí solo se corta un cuarto de la copa, para que veas el cono dentro. Los tamaños, la inclinación del cono, los soportes y la forma de la palanca son inventados. Brown no muestra dónde termina el eje conducido; aquí gira en un agujero del cubo de la copa. El aumento de velocidad es un modelo sencillo: el roce añade la misma cantidad de velocidad cada segundo hasta que los dos ejes coinciden.",
  values: {},
  text: "Una caja de embrague de fricción, que se acopla y desacopla con la palanca de abajo. Se usa para conectar y desconectar maquinaria pesada. El ojo del disco de la derecha tiene una ranura que se desliza sobre una chaveta larga o lengüeta fijada en el eje."
});
