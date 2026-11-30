M507.tr(503, {
  title: "Einfaches Kegelrad-Umlaufgetriebe",
  lede: "Zwei Kegelräder stehen sich auf einer Welle gegenüber, mit einem dritten Zahnrad dazwischen an einem Arm. Der Arm dreht sich immer mit dem Mittelwert der Geschwindigkeiten der beiden Zahnräder. Autoachsen nutzen denselben Gedanken, damit sich die beiden Räder in einer Kurve verschieden schnell drehen können.",
  alt: "Eine senkrechte Welle mit einem großen Kegelrad nahe dem oberen Ende, nach unten gerichtet, und einem weiteren nahe dem unteren Ende, nach oben gerichtet. Beide sitzen lose auf der Welle. Dazwischen ragt ein Arm seitlich aus der Welle und trägt ein kleineres Kegelrad, das mit beiden kämmt.",
  parts: {
    top: { name: "Oberes Zahnrad", note: "Lose auf der Welle. Seine Geschwindigkeit stellt der Geschwindigkeitsregler ein. Der Zapfen auf seiner Rückseite zeigt, wie es sich dreht." },
    bottom: { name: "Unteres Zahnrad", note: "Ebenfalls lose auf der Welle. Der Regler bestimmt, ob es festgehalten wird oder mit oder gegen das obere Zahnrad dreht." },
    side: { name: "Seitenrad", note: "Dreht sich frei auf dem Arm und berührt beide großen Zahnräder. Es dreht sich nur dann auf dem Arm, wenn sich die beiden großen Zahnräder verschieden bewegen." },
    arm: { name: "Arm und Welle", note: "Der Arm ist an der senkrechten Welle befestigt, also drehen sie sich zusammen. Achte auf die rote Mutter am Ende des Arms." }
  },
  controls: { bottom: { label: "Unteres Zahnrad", options: { held: "Festgehalten", same: "Gleiche Richtung wie das obere", other: "Andere Richtung" } } },
  readouts: { t: "Oberes Zahnrad", b: "Unteres Zahnrad", a: "Arm" },
  speed: { label: "Geschwindigkeit des oberen Zahnrads" },
  how: [
    "Das obere Zahnrad dreht sich, und das untere wird festgehalten. Das Seitenrad ist zwischen beiden eingeklemmt. Es rollt auf dem stehenden Zahnrad ab und wird vom bewegten weitergeschoben, also wandert es herum und nimmt den Arm mit.",
    "Ein abrollendes Zahnrad bewegt sich mit der halben Geschwindigkeit seiner Oberkante vorwärts. Genauso läuft der Arm mit der halben Geschwindigkeit des oberen Zahnrads um. Allgemein liegt die Geschwindigkeit des Arms in der Mitte zwischen den Geschwindigkeiten der beiden großen Zahnräder.",
    "Probiere Gleiche Richtung wie das obere aus. Beide Zahnräder sind sich nun einig, also hört das Seitenrad auf, sich zu drehen, und alles dreht sich zusammen. Dann probiere Andere Richtung aus. Die beiden Geschwindigkeiten heben sich auf, der Arm steht still, und das Seitenrad dreht sich nur auf ihm."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nicht, was die beiden großen Zahnräder dreht; hier drehen sie sich einfach mit den Geschwindigkeiten, die du wählst. Die Stufe, auf der die Welle steht, der Sockel, die Bunde, die Zapfen an den Zahnrädern, die Größen und die Zähnezahl sind erfunden.",
  values: {},
  text: "Eine sehr einfache Form des Umlaufrädergetriebes, bei der F, G der Arm ist, der an der mittleren Welle A befestigt ist, auf der die Kegelräder C, D lose sitzen. Der Arm ist zu einer Achse für das Kegelrad B ausgebildet, das darauf frei drehbar sitzt. Den beiden Rädern C, D kann eine Bewegung gegeben werden, um eine zusammengesetzte Bewegung des Arms zu erzeugen, oder aber dem Arm und einem dieser Räder, um eine zusammengesetzte Bewegung des anderen Rades zu erzeugen."
});
