M507.tr(502, {
  title: "Umlaufrädergetriebe",
  lede: "Ein Arm schwingt um eine Mitte und trägt Zahnräder mit sich. Die Zahnräder rollen auf einem Zahnrad in der Mitte ab, also drehen sie sich auf ihren eigenen Stiften, während sie wandern. Getriebe wie dieses zählen zwei Drehbewegungen zu einer zusammen.",
  alt: "Ein senkrechter Arm, der sich an seinem unteren Ende auf einem Stift dreht. Hinter diesem Ende ist ein großes Zahnrad mit einem kleineren Zahnrad davor. Auf halber Höhe des Arms sitzt ein Paar fest verbundener Zahnräder, und oben ein kleines Zahnrad. Die Zahnräder bilden eine Kette vom großen Zahnrad zum obersten.",
  parts: {
    arm: { name: "Arm", note: "Schwingt um den mittleren Stift und trägt die Zahnräder darüber. Seine Geschwindigkeit stellt der Geschwindigkeitsregler ein." },
    big: { name: "Großes Mittelrad", note: "Sitzt auf dem mittleren Stift hinter dem Arm. Wird es festgehalten, rollen die Zahnräder am Arm auf ihm ab." },
    pair: { name: "Mittleres Paar", note: "Zwei fest verbundene Zahnräder auf einem Stift des Arms. Das hintere rollt auf dem großen Mittelrad ab. Das vordere treibt das obere Zahnrad und das kleine Mittelrad an." },
    top: { name: "Oberes Zahnrad", note: "Dreht sich auf dem Stift am Ende des Arms. Achte auf seinen roten Streifen, um zu sehen, wie es sich dreht, während es herumgetragen wird." },
    small: { name: "Kleines Mittelrad", note: "Lose auf dem mittleren Stift, vor dem großen Zahnrad. Das vordere Zahnrad des mittleren Paars dreht es." }
  },
  controls: { big: { label: "Großes Mittelrad", options: { held: "Festgehalten", with: "Dreht mit dem Arm", against: "Dreht gegen den Arm" } } },
  readouts: { arm: "Arm", top: "Oberes Zahnrad", small: "Kleines Mittelrad" },
  speed: { label: "Armgeschwindigkeit" },
  how: [
    "Der Arm schwingt um den mittleren Stift. Das große Mittelrad wird festgehalten. Das hintere Zahnrad des mittleren Paars berührt es, also muss das Paar auf ihm abrollen und sich auf seinem Stift drehen.",
    "Das vordere Zahnrad des Paars gibt diese Drehung an das obere Zahnrad und an das kleine Mittelrad weiter. Jedes von ihnen dreht sich zum Teil, weil der Arm es herumträgt, und zum Teil, weil das Paar es dreht. Die Anzeigen zeigen die beiden Bewegungen zusammengezählt.",
    "Entscheidend ist, wie sich das große Zahnrad im Vergleich zum Arm bewegt. Probiere Dreht mit dem Arm aus: Nichts rollt ab, und das ganze Getriebe läuft wie ein Stück um. Dann probiere Dreht gegen den Arm aus, und jedes Zahnrad dreht sich doppelt so schnell auf seinem Stift."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown beschreibt das obere Zahnrad und das kleine Mittelrad als zwei verschiedene Arten, das Getriebe zu beenden; seine Zeichnung zeigt beide, und dieses Modell auch. Der Pfosten, der Sockel, die Größen und die Zähnezahl sind erfunden. Ebenso die Wahl, wie sich das große Mittelrad bewegt, die Browns Bemerkung folgt, dass es sich ebenso wie der Arm drehen darf.",
  values: {},
  text: "Ein „Umlaufrädergetriebe“. Jedes Räderwerk, dessen Radachsen um einen gemeinsamen Mittelpunkt umlaufen, ist zu Recht unter diesem Namen bekannt. Das Rad an einem Ende eines solchen Getriebes, wenn nicht die an beiden Enden, ist stets mit dem umlaufenden Gestell gleichachsig. C ist das Gestell oder der das Getriebe tragende Arm. Das mittlere Rad A, gleichachsig mit diesem Gestell, kämmt mit einem Ritzel F, auf dessen Achse ein Rad E befestigt ist, das mit einem Rad B kämmt. Wird das erste Rad A festgehalten und dem Gestell C eine Bewegung gegeben, so läuft das Getriebe um das feste Rad um, und die Relativbewegung des Gestells zum festen Rad überträgt durch das Getriebe eine Drehbewegung auf B um seine Achse. Oder das erste Rad kann ebenso wie das Gestell mit verschiedenen Geschwindigkeiten umlaufen, mit demselben Ergebnis, ausgenommen die Drehgeschwindigkeit von B um seine Achse. Bei dem so beschriebenen Umlaufrädergetriebe ist nur das Rad an einem Ende mit dem umlaufenden Gestell gleichachsig; wenn aber das Rad E statt mit B mit dem Rad D kämmt, das wie das Rad A mit dem Gestell gleichachsig ist, so haben wir ein Umlaufrädergetriebe, bei dem die Räder an beiden Enden mit dem Gestell gleichachsig sind. Bei diesem Getriebe können wir entweder dem Arm und einem äußeren Rad die Antriebsbewegung mitteilen, um eine zusammengesetzte Drehung des anderen äußeren Rades zu erzeugen, oder den beiden äußeren Rädern A und D des Getriebes eine Bewegung geben, und die zusammengesetzte Bewegung wird so dem Arm mitgeteilt."
});
