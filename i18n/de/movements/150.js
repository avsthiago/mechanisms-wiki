M507.tr(150, {
  title: "Expansionsnocken für ein Ventil",
  lede: "Vier Kurvenscheiben verschiedener Größe sitzen nebeneinander auf einer drehenden Welle. Schiebst du den Stapel der Scheiben an der Welle entlang, liegt eine andere Scheibe unter dem Hebel. Eine größere Scheibe hebt den Hebel höher, und die Ventilstange bewegt sich weiter.",
  alt: "Eine Welle von ihrem Ende gesehen, mit vier runden Kurvenscheiben darauf, jede ein wenig größer als die davor. Ein langer Hebel liegt auf einer Scheibe und wird an seinem fernen Ende von einem Pfosten gehalten. Eine Stange hängt von der Mitte des Hebels und gleitet in einer Führung.",
  parts: {
    shaft: { name: "Antriebswelle", note: "Sie dreht sich die ganze Zeit. Die dunkle Markierung an ihrem Ende zeigt die Drehung." },
    cams: { name: "Vier Kurvenscheiben", note: "Jede ist eine runde Platte mit einer Ausbuchtung. Die Ausbuchtungen sind verschieden groß. Der ganze Stapel gleitet an der Welle entlang." },
    key: { name: "Gleitfeder", note: "Ein langer Streifen an der Welle. Er lässt die Scheiben mit der Welle drehen und trotzdem gleiten. Achte darauf, wie er sich dreht." },
    lever: { name: "Hebel", note: "An seinem rechten Ende von einem Stift gehalten. Sein linkes Ende liegt auf der Scheibe, die mit ihm in einer Linie liegt." },
    rod: { name: "Ventilstange", note: "Hängt von der Mitte des Hebels und gleitet in einer Führung auf und ab. Sie bewegt das Ventil." }
  },
  controls: { cam: { label: "Scheibe in Gebrauch", options: { "0": "Kleinste", "1": "Klein", "2": "Groß", "3": "Größte" } } },
  readouts: { lift: "Hub des Hebels", rod: "Weg der Stange" },
  how: [
    "Die Welle dreht sich. Jede Scheibe dreht sich mit, und jede hat eine Ausbuchtung. Kommt eine Ausbuchtung oben an, schiebt sie das linke Ende des Hebels nach oben. Ist die Ausbuchtung vorbei, fällt der Hebel zurück.",
    "Die Ventilstange hängt in der Mitte des Hebels, sie geht also mit dem Hebel auf und ab, aber nur etwa halb so weit. Nur die Scheibe, die mit dem Hebel in einer Linie liegt, zählt. Die anderen drehen sich daneben vorbei, ohne ihn zu berühren.",
    "Probiere Kleinste aus, dann Größte. Sieh zu, wie der Scheibenstapel gleitet, und achte dann auf den Hebel und die Stange. Eine größere Ausbuchtung gibt einen längeren Hub."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Zahl der Scheiben, ihre Größen und die Form jeder Ausbuchtung sind erfunden. Der Pfosten für den Stift des Hebels, die Führung für die Stange, die Lagerwand hinter der Welle und der Sockel wurden ergänzt, um alles zu halten. Brown zeichnet den Hebel von der Seite. Hier ist das Hebelende ein kleiner spitzer Fuß, und die Höhe des Hebels wird genau aus der Kante der Scheibe darunter berechnet. Steigt eine große Ausbuchtung neben dem Fuß, hebt sie den Hebel an seiner Stange. Die lange Feder an der Welle ist gezeichnet, um zu zeigen, wie die Scheiben gleiten und sich doch mit der Welle drehen.",
  text: "Eine Ventilsteuerung für den Betrieb mit Dampfexpansion. Die Reihe von Kurvenscheiben mit unterschiedlichem Hub ist der Länge nach auf der Welle verschiebbar, sodass jede beliebige auf den Hebel wirken kann, an den die Ventilstange angeschlossen ist. Eine größere oder kleinere Bewegung des Ventils entsteht, je nachdem, ob eine Scheibe mit größerem oder kleinerem Hub dem Hebel gegenüberliegt."
});
