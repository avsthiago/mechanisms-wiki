M507.tr(25, {
  title: "Kegelräder",
  lede: "Zwei Zahnräder mit schrägen Zähnen leiten die Drehung um die Ecke. Hier treibt eine senkrechte Welle eine waagerechte an. Sind beide Räder gleich groß, heißen sie Gehrungsräder.",
  alt: "Ein Kegelrad auf einer senkrechten Welle greift in ein Kegelrad auf einer waagerechten Welle im rechten Winkel. Die senkrechte Welle hängt am Arm eines L-förmigen Ständers, und die waagerechte Welle endet am Pfosten des Ständers mit einem roten Zeiger nahe ihrem Ende.",
  parts: {
    drive: { name: "Antriebsrad", note: "Auf der senkrechten Welle. Es treibt an. Der dunkle Streifen auf seiner Welle zeigt, wie es sich dreht." },
    driven: { name: "Abtriebsrad", note: "Seine schrägen Zähne passen in die Zähne des Antriebsrads, im rechten Winkel dazu." },
    out: { name: "Abtriebswelle", note: "Die waagerechte Welle, vom Abtriebsrad gedreht. Achte auf den roten Zeiger, dann siehst du, wie schnell sie ist." }
  },
  controls: { pair: { label: "Radgrößen", options: { mitre: "Gleich (Gehrung)", down: "Groß treibt klein an", up: "Klein treibt groß an" } } },
  readouts: { in: "Senkrecht", out: "Waagerecht" },
  how: [
    "Jedes Rad ist schräg geschnitten, wie eine Scheibe von der Seite eines Kegels. Die Zähne des einen passen in die Zähne des anderen dort, wo sich die beiden Schrägen berühren. So dreht die senkrechte Welle die waagerechte, im rechten Winkel dazu.",
    "Stell dir vor, jede Schräge wird nach innen weitergeführt, bis sie in einer Spitze endet. Beide Spitzen treffen sich am selben Punkt, wo sich die beiden Wellen kreuzen würden. Dadurch rollen die Zähne sanft aufeinander ab. Gleich große Räder sind jeweils um einen halben rechten Winkel geneigt, wie die Gehrungsschnitte, die sich in der Ecke eines Bilderrahmens treffen. Dieser Schnitt heißt Gehrung.",
    "Bei gleich großen Rädern drehen sich beide Wellen gleich schnell. Ein großes Rad, das eines von halber Größe antreibt, lässt es doppelt so schnell drehen. Probiere Gleich aus, dann Groß treibt klein an, dann Klein treibt groß an, und achte auf den roten Zeiger."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet ein Paar von etwa gleicher Größe. Der Ständer, die Größen, die Zähnezahlen und die zwei ungleichen Paare sind erfunden.",
  text: "Kegelräder. Solche mit gleichen Durchmessern heißen „Gehrungsräder“."
});
