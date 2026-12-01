M507.tr(476, {
  title: "Bomba sifón de vapor",
  lede: "Dos tubos se sumergen en el agua y se unen en un solo tubo que sube por encima de ellos. Un chorro de vapor sopla hacia arriba por el medio de la unión y arrastra el agua con él. No tiene piezas móviles que se desgasten o se atasquen.",
  alt: "Una Y invertida de tubo, cortada por la mitad. Dos ramas bajan al agua y se unen en un solo tubo que sube. Un tubo de vapor más delgado baja por la derecha, cruza una rama y gira hacia arriba hasta el centro de la unión.",
  parts: {
    legs: { name: "Ramas de aspiración", note: "Los dos tubos que cuelgan dentro del agua. El agua sube por los dos y se encuentra en la bifurcación." },
    neck: { name: "Tubo de descarga", note: "El único tubo por encima de la bifurcación. Toda el agua de las dos ramas sale hacia arriba por este tubo." },
    steam: { name: "Tubo de vapor", note: "Trae el vapor de la caldera. Gira hacia arriba en el centro de la bifurcación, con su extremo estrecho apuntando directamente hacia arriba por el tubo de descarga." }
  },
  controls: { jet: { label: "Vapor", options: { gentle: "Suave", full: "Fuerte" } } },
  speed: false,
  readouts: { q: "Caudal", v: "Subido" },
  closed: "Tubos",
  how: [
    "El vapor baja por el tubo delgado de la derecha, cruza por dentro de una rama y gira hacia arriba en la bifurcación. Sale disparado por el extremo estrecho directamente hacia arriba por el tubo de descarga. El agua sube por las dos ramas, se encuentra en la bifurcación y sube también.",
    "Un chorro rápido arrastra el agua que tiene al lado. El vapor se encuentra con el agua fría, vuelve a ser agua y da su empuje a la corriente. El agua que se lleva es reemplazada desde abajo, así que fluye una corriente constante. El tubo de vapor está justo en medio de la bifurcación y apunta hacia el mismo lado que el agua, así que no estorba.",
    "Prueba un chorro suave, luego uno fuerte. Mira con qué rapidez suben los puntos por las ramas. Elige Cerrados para ver los tubos como son por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La mitad delantera de los tubos está cortada para que se vea el interior, como en el grabado. La curva del tubo de vapor está simplificada, y los tamaños, las velocidades y las cifras del caudal son inventados. Los puntos muestran el agua y el vapor.",
  values: { " L/min": " L/min", " L": " L" },
  text: "Otro aparato que funciona con el mismo principio que el anterior. Se llama bomba sifón de vapor (patente de Lansdell). A es el tubo del chorro ; B, B, son dos tubos de aspiración, con una conexión en bifurcación con el tubo de descarga, C. El tubo del chorro de vapor, al entrar en la bifurcación, no ofrece obstáculo al paso ascendente del agua, que se mueve hacia arriba en una corriente ininterrumpida."
});
