M507.tr(129, {
  title: "Torno chino",
  lede: "Una cuerda se enrolla en la parte gruesa de un tambor mientras se desenrolla de la parte delgada. Una polea con un gancho cuelga en el lazo de cuerda que hay entre las dos. El gancho sube solo un poco con cada vuelta de la manivela, así que puede levantar una carga muy pesada.",
  alt: "Un tambor con una mitad gruesa y otra delgada gira entre dos postes verticales. Una cuerda va desde la mitad gruesa hacia abajo, pasa bajo una polea con un gancho y vuelve a subir hasta la mitad delgada.",
  parts: {
    handle: { name: "Manivela", note: "Una manivela fija al extremo del tambor. Gírala y todo el tambor gira." },
    barrel: { name: "Tambor", note: "Una mitad gruesa y una mitad delgada sobre el mismo eje, así que giran juntas. La cuerda está enrollada en las dos." },
    rope: { name: "Cuerda", note: "Una sola cuerda. Se enrolla en la mitad gruesa y se desenrolla de la mitad delgada, y el lazo que hay entre las dos sostiene la polea." },
    pulley: { name: "Polea", note: "Una rueda que cuelga en el lazo. Gira despacio porque los dos lados de la cuerda se mueven en direcciones opuestas." },
    block: { name: "Gancho", note: "El armazón bajo la polea, con un gancho para la carga. Fíjate en lo despacio que sube." }
  },
  controls: { small: { label: "Mitad delgada del tambor", options: { "27": "Casi igual de gruesa", "22": "Un poco más delgada", "18": "Más delgada", "12": "Mucho más delgada" } } },
  readouts: { t: "Manivela", h: "Subida del gancho" },
  how: [
    "Gira la manivela. El tambor gira y la cuerda se enrolla en la mitad gruesa. En el mismo momento se desenrolla de la mitad delgada. La polea cuelga en el lazo que hay entre las dos, así que sube.",
    "La mitad gruesa recoge más cuerda de la que suelta la mitad delgada. El lazo se acorta en la diferencia, y ese acortamiento se reparte entre sus dos lados. Así el gancho sube la mitad de la diferencia entre las dos longitudes de cuerda en cada vuelta.",
    "Una subida pequeña en cada vuelta significa que una fuerza pequeña de la mano puede levantar una carga grande. Prueba la mitad delgada Casi igual de gruesa, luego Mucho más delgada, y fíjate en la subida del gancho y en el número de vueltas."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los dos postes, la base, la manivela y los tamaños son inventados. Brown no muestra manivela. Las vueltas de cuerda en el tambor se quedan iguales mientras gira; solo se calculan los largos de cuerda que cuelgan. La cuerda se inclina un poco desde el tambor hasta el centro de la polea. Las vueltas que se muestran están elegidas para que el gancho quede lejos del tambor.",
  values: { " turns": " vueltas" },
  text: "Torno chino. Incluye los mismos principios que el tornillo micrométrico 111. El movimiento de la polea en cada revolución del torno es igual a la mitad de la diferencia entre las circunferencias mayor y menor del tambor del torno."
});
