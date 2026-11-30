M507.tr(440, {
  title: "Canal basculante",
  lede: "Un canal dividido en dos mitades se balancea sobre un pasador como un balancín. Un chorro constante de agua llena una mitad hasta que su peso vuelca el canal. El agua sale y la otra mitad se coloca bajo el chorro. El canal sigue balanceándose solo, y sirve para contar agua.",
  alt: "Un canal largo dividido por el medio, en equilibrio sobre un pasador entre dos postes verticales sobre una base. El agua cae de un tubo inclinado sobre la mitad alta mientras la mitad baja vierte su agua.",
  parts: {
    frame: { name: "Armazón", note: "La base y dos postes que sujetan el pasador sobre el que gira el canal. No se mueve." },
    trough: { name: "Canal", note: "Dos cajas abiertas unidas por los extremos. Se inclina hacia un lado y luego hacia el otro, y cada mitad vuelca su agua cuando baja." },
    ridge: { name: "Cresta", note: "El borde de arriba de la pared entre las mitades. Fíjate cómo se balancea: el agua cae a un lado de ella o al otro." }
  },
  controls: { flow: { label: "Agua vertida", presets: { 1: "Un hilo", 2: "Constante", 4: "Mucha" } } },
  readouts: { t: "Inclinación", n: "Vuelcos", o: "Agua que salió" },
  how: [
    "El agua cae del tubo sobre la mitad alta del canal. Esa mitad tiene un extremo cerrado junto al pasador, así que el agua se junta allí. Al llenarse, su peso tira de ese lado hacia abajo.",
    "Cuando gana el peso, el canal vuelca y se detiene contra un bloque. La mitad llena queda ahora abajo y su agua sale por el extremo abierto. En ese mismo momento la cresta se balancea hacia el otro lado, así que el chorro cae en la otra mitad, que ahora está arriba.",
    "Esa mitad se llena y vuelca a su vez, y así sigue. Cada vuelco entrega más o menos la misma cantidad de agua, así que contar los vuelcos mide el agua. Prueba un hilo, luego mucha, y compara cada cuánto vuelca."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La base, los postes, los bloques que detienen el canal y el tubo son inventados para que se sostenga. La pared delantera del canal se hace transparente para que veas el agua. El peso del canal y la cantidad de agua necesaria para volcarlo se eligieron para que el balanceo funcione. El nivel del agua se calcula según cómo se asienta el agua en las mitades inclinadas.",
  text: "Representa un canal dividido transversalmente en partes iguales y apoyado sobre un eje en un armazón situado debajo. Al caer el agua que llena un lado de la división, el canal vibra sobre su eje, y al mismo tiempo que vierte el agua el lado opuesto se coloca bajo el chorro y se llena, lo cual produce de igual modo la vibración del canal de vuelta. Esto se ha usado como contador de agua."
});
