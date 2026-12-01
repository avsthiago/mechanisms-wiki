M507.tr(354, {
  title: "Kreuzkopf mit geformter Nut",
  lede: "Eine Kurbel dreht einen Zapfen im Kreis. Der Zapfen läuft in einer geschlungenen Nut, die in einen Kreuzkopf geschnitten ist, und der Kreuzkopf bewegt eine Stange auf und ab. Die Nut ist so geformt, dass sich die Stange mit einer gleichmäßigen Geschwindigkeit bewegt, statt an jedem Ende langsamer zu werden.",
  alt: "Eine runde Kurbelscheibe vor einem Kreuzkopf in Form einer Fliege. Eine geschlungene Nut im Kreuzkopf kreuzt sich in der Mitte selbst, und ein roter Zapfen auf der Rückseite der Scheibe läuft darin. Eine senkrechte Stange, am Kreuzkopf befestigt, gleitet oben und unten durch eine Führung.",
  parts: {
    disc: { name: "Kurbelscheibe", note: "Eine Scheibe, fest auf einer Welle. Der Zapfen sitzt nahe ihrem Rand auf der Rückseite. Die Scheibe ist durchsichtig gezeichnet, damit du den Zapfen sehen kannst." },
    pin: { name: "Kurbelzapfen", note: "Der rote Stift, der in der Nut läuft. Achte darauf, wie er die Schleife entlangläuft und sich in der Mitte kreuzt." },
    yoke: { name: "Kreuzkopf", note: "Eine Platte mit einer Nut in ihrer Vorderseite. Die Nut ist eine endlose Schleife, die sich in der Mitte selbst kreuzt, wie eine Acht." },
    rod: { name: "Stange", note: "Oben und unten am Kreuzkopf befestigt. Sie gleitet durch zwei feste Führungen, deshalb bewegt sie sich nur gerade auf und ab." }
  },
  controls: { g: { label: "Kreuzkopf", options: { shaped: "Geformte Nut", plain: "Gerader Schlitz" } } },
  readouts: { v: "Tempo der Stange", y: "Höhe der Stange" },
  how: [
    "Die Welle dreht sich, und der rote Zapfen läuft im Kreis. Der Zapfen läuft in einer Nut im Kreuzkopf. Die Nut ist eine Schleife, die sich auf der einen Seite nach oben und auf der anderen nach unten wölbt und sich in der Mitte selbst kreuzt.",
    "Bei einem geraden Schlitz folgt die Stange der Höhe des Zapfens. Der Zapfen steigt schnell, wenn er auf Höhe der Welle ist, aber kaum, wenn er oben und unten ist. So wird die Stange schneller und langsamer. Die geformte Nut schiebt die Stange an jedem Punkt ein wenig voraus oder hält sie zurück. So steigt die Stange bei jedem Stück Kurbeldrehung um gleich viel. Nur zum Umkehren bleibt sie einen Augenblick stehen.",
    "Achte auf das Tempo der Stange. Probiere die geformte Nut aus, dann den geraden Schlitz, und vergleiche, wie sich die Geschwindigkeit ändert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown gibt die Form der Nut nicht an, deshalb wurde sie hier berechnet: Die Schleife ist der Weg, den der Zapfen nimmt, wenn sich die Stange mit gleichmäßiger Geschwindigkeit bewegt. Die Führungen, die Platte dahinter, das vordere Lager, der Sockel und alle Maße sind erfunden. Die Kurbelscheibe ist durchsichtig gezeichnet, damit man den Zapfen sieht. Der gerade Schlitz wurde zum Vergleich hinzugefügt.",
  text: "Eine Abwandlung der Kurbel mit geschlitztem Kreuzkopf, 93. Der Kreuzkopf enthält eine endlose Nut, in der der Kurbelzapfen arbeitet und die so geformt ist, dass sie eine gleichförmige Geschwindigkeit der Bewegung des Zapfens oder der hin- und hergehenden Stange erzeugt."
});
