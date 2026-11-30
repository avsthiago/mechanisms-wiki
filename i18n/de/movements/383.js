M507.tr(383, {
  title: "Walzen zum Appretieren von Tuch",
  lede: "Tuch wird von einer Walze auf eine andere gewickelt. Unterwegs läuft es über einen drehenden Zylinder, der mit Bürsten besetzt ist. Die Bürsten appretieren das Tuch, das heißt, sie glätten und veredeln es.",
  alt: "Ein gewölbter Rahmen hält oben eine Walze, unten eine Walze und in der Mitte einen Bürstenzylinder. Ein Tuchstreifen läuft von der oberen Walze um die linke Seite des Zylinders zur unteren Walze.",
  parts: {
    frame: { name: "Rahmen", note: "Zwei gewölbte Seitenplatten, die die drei Wellen halten. Sie bewegen sich nicht." },
    roller: { name: "Walzen", note: "Die obere Walze gibt das Tuch ab, und die untere nimmt es auf. Ihre Tuchlagen werden dicker oder dünner, während das Tuch wandert." },
    cyl: { name: "Bürstenzylinder", note: "Eine Trommel mit Bürsten rund um den Rand. Achte auf die eine rote Bürste, wie sie herumläuft." },
    cloth: { name: "Tuch", note: "Der Tuchstreifen. Er umschlingt die linke Seite des Zylinders, sodass die Bürsten ihn berühren." }
  },
  controls: { ratio: { label: "Der Bürstenzylinder dreht sich", options: { "1": "Mit dem Tuch", "2.5": "Schneller", "-1.5": "Gegen das Tuch" } } },
  speed: { label: "Tuchtempo" },
  readouts: { top: "Obere Walze", cyl: "Zylinder", bot: "Untere Walze" },
  how: [
    "Das Tuch läuft von der oberen Walze um die linke Seite des Zylinders hinunter zur unteren Walze. Die Bürsten bürsten es, während es vorbeizieht. Beide Walzen drehen sich in dieselbe Richtung, in die sich das Tuch bewegt.",
    "Das Tuch bewegt sich mit einer gleichmäßigen Geschwindigkeit. Die Walze, die es verlässt, wird dünner, also muss sie sich immer schneller drehen, um diese Geschwindigkeit zu halten. Die Walze, auf die es sich wickelt, wird dicker, also dreht sie sich immer langsamer. Ist eine Walze fast leer, läuft das Tuch in die andere Richtung zurück.",
    "Der Bürstenzylinder kann sich mit dem Tuch drehen, schneller als das Tuch oder gegen es. Probiere jede Möglichkeit aus. Bei Schneller und Gegen das Tuch reiben die Bürsten quer über das Tuch, und das leistet das Appretieren."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet einen Schnitt durch den Rahmen. Der Bogen, die Tuchdicke und die Größen sind erfunden. Das Tuch ist viel dicker gezeichnet als echtes Tuch, damit man die Walzen ihre Größe ändern sieht. Ist eine Walze fast leer, lässt das Modell das Tuch einfach in die andere Richtung laufen. Der Zylinder ist mit Bürstenblöcken rund um den Rand gezeichnet.",
  values: {},
  text: "Stellt die Hauptteile der Maschinen zum Appretieren von Tuch und Kettfäden dar, bestehend aus zwei Walzen, von der einen auf die andere das Garn oder Tuch gewickelt wird, und einem dazwischenliegenden Zylinder, dessen Umfang je nach der Art der zu leistenden Arbeit entweder glatt oder mit Bürsten, Weberkarden oder anderen Vorrichtungen besetzt ist. Diese Teile werden in Maschinen zum Schlichten von Kettfäden, in Rauhmaschinen für Wollwaren und in den meisten Maschinen zum Fertigstellen gewebter Stoffe benutzt."
});
