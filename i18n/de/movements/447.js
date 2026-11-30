M507.tr(447, {
  title: "Fliegende Fähre",
  lede: "Ein Boot ist mit einem langen Seil an einem Anker weit stromaufwärts festgebunden. Mit schräg gestelltem Ruder schiebt der Fluss selbst es von einem Ufer zum anderen. Weder Ruder noch Segel sind nötig.",
  alt: "Von oben gesehen: ein Fluss, der von links nach rechts zwischen zwei Ufern fließt. Links liegt ein Anker auf dem Grund, mit einer Boje darüber. Ein langes Seil läuft von der Boje zum Bug eines Bootes in der Flussmitte. Am Heck ragt schräg ein Ruder heraus.",
  parts: {
    anchor: { name: "Anker und Boje", note: "Der Anker hält fest am Flussgrund. Die Boje hält das Seil aus dem Schlamm heraus." },
    rope: { name: "Seil", note: "Bindet den Bug des Bootes an die Boje. Es hindert das Boot am Abtreiben, sodass es nur in einer Kurve herumschwingen kann." },
    boat: { name: "Boot", note: "Seine lange Seite zeigt ein wenig in die Strömung. Das Wasser, das gegen diese Seite drückt, bewegt es hinüber." },
    rudder: { name: "Ruder", note: "Hält das Boot schräg zur Strömung. An jedem Ufer wird es auf die andere Seite gelegt. Achte auf die rote Spitze." }
  },
  controls: { al: { label: "Schräge des Bootes", presets: { 5: "Zu wenig", 20: "Üblich", 30: "Steil" } } },
  speed: { label: "Zeitgeschwindigkeit" },
  readouts: { ang: "Seilwinkel", vz: "Quer", n: "Überfahrten" },
  how: [
    "Der Fluss läuft von links nach rechts. Das Seil hält das Boot vom Abtreiben ab, also kann es nur in einer Kurve um die Boje schwingen. Der Bug des Bootes zeigt stromaufwärts, ein wenig zum fernen Ufer gedreht.",
    "Die Strömung trifft die schräge Seite des Bootes. Das Wasser schiebt es zum Teil stromabwärts und zum Teil seitwärts. Das Seil nimmt den Teil stromabwärts auf. Der seitliche Teil schwingt das Boot hinüber. Am Ufer wird das Ruder auf die andere Seite gelegt, und das Boot schwingt zurück.",
    "Probiere eine kleine Schräge aus: Das Boot treibt ein Stück und bleibt mitten im Fluss stehen. Probiere dann 20 Grad und 30 und sieh, wie das Boot schneller hinüberkommt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Der Fluss ist etwas breiter gezeichnet als bei Brown, damit das schräge Boot hineinpasst. Das Flussbett, die Kette des Ankers und die Maße sind erfunden. Das Ruder ist nicht für sich berechnet: Das Boot wird einfach in der gewählten Schräge gehalten und dreht sich an jedem Ufer langsam um. Der Schub des Wassers ist aus der Strömung und der Eigengeschwindigkeit des Bootes berechnet.",
  text: "Diese Art, ein Boot von einem Ufer eines Flusses zum anderen zu bringen, ist am Rhein und anderswo üblich. Sie wird durch die Wirkung des Stroms auf das Ruder erreicht, die das Boot im Bogen eines Kreises über den Strom trägt, dessen Mittelpunkt der Anker ist, der das Boot am Abtreiben stromabwärts hindert."
});
