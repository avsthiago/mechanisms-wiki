M507.tr(475, {
  title: "Eyector de sentina",
  lede: "Una bomba sin piezas móviles. Un chorro rápido de vapor sopla hacia arriba por una cámara redonda y arrastra agua con él. Se usaba para vaciar el agua sucia del fondo de un barco.",
  alt: "Una cámara redonda abombada, cortada por la mitad, con un tubo que baja desde su fondo y un tubo que sube desde su parte superior. Un tubo de vapor entra por el lado, se dobla hacia arriba y apunta hacia el tubo de arriba.",
  parts: {
    chamber: { name: "Cámara", note: "La caja abombada del medio, cortada para que veas el interior. El chorro, el agua que sube y el agua que sale se encuentran aquí." },
    suck: { name: "Tubo de aspiración", note: "Cuelga dentro del agua que se ha de sacar. El agua sube por él porque el chorro se lleva el aire de encima." },
    out: { name: "Tubo de descarga", note: "Lleva el agua fuera. El chorro empuja el agua hacia arriba por él." },
    steam: { name: "Tubo de vapor", note: "Trae el vapor de la caldera. Se dobla hacia arriba dentro de la cámara para que su extremo estrecho apunte directamente hacia arriba por el tubo de descarga." }
  },
  controls: { jet: { label: "Chorro de", options: { steam: "Vapor", air: "Aire comprimido" } } },
  speed: false,
  readouts: { q: "Caudal", v: "Subido" },
  closed: "Tubos",
  how: [
    "El vapor sale a toda prisa por el extremo estrecho del tubo doblado y sube disparado por el tubo de descarga. Al principio la cámara está llena de aire. Mira cómo sube el agua por el tubo de aspiración hasta llenar la cámara.",
    "Un chorro rápido arrastra consigo el aire o el agua que tiene al lado. Así, el chorro se lleva el aire por arriba, y el aire que presiona el agua de fuera empuja agua por el tubo de aspiración para ocupar su lugar. Luego el chorro arrastra el agua fuera, y más agua la sigue en una corriente continua. El vapor se encuentra con el agua fría y vuelve a ser agua, así que desaparece en la corriente.",
    "Prueba aire comprimido en lugar de vapor. Levanta el agua igual, pero el aire no se convierte en agua. Mira cómo sus burbujas suben por el tubo de descarga. Elige Cerrados para ver los tubos como son por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La mitad delantera de los tubos y de la cámara está cortada para que se vea el interior, como en el grabado. La longitud de los tubos, las velocidades y las cifras del caudal son inventadas. Los puntos muestran el agua, el vapor y el aire. El agua real cerca del chorro se arremolina y se mezcla; aquí simplemente sube por caminos lisos.",
  values: { " L/min": " L/min", " L": " L" },
  text: "Eyector de sentina (patente de Brear) para descargar el agua de sentina de las embarcaciones, o para elevar e impulsar agua en diversas circunstancias. D es una cámara que tiene unido un tubo de aspiración, B, y un tubo de descarga, C, y un tubo de vapor que entra por un lado, con una tobera dirigida hacia el tubo de descarga. Un chorro de vapor que entra por A expulsa el aire de D y C, produce un vacío en B y hace que el agua suba por B y pase por D y C en una corriente regular y constante. Puede usarse aire comprimido como sustituto del vapor."
});
