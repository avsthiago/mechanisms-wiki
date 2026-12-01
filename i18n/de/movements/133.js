M507.tr(133, {
  title: "Segmentpresse",
  lede: "Ein kleines Zahnrad dreht sich. Seine Zähne treiben ein größeres Zahnrad an, Segment genannt, das um seine Welle schwingt. Eine lange Stange verbindet das Segment mit einem flachen Block darüber, der Presstafel, und schiebt ihn auf und ab. Eine solche Presse drückt mit großer Kraft.",
  alt: "Zwei hohe Pfosten stehen unter einer Kappe, und ein flacher Block hängt dazwischen. Am Fuß des Gestells dreht sich ein gezahntes fächerförmiges Rad auf einer Welle. Ein kleines Zahnrad greift in seine Zähne, und eine lange Stange verbindet den Fächer mit dem Block.",
  parts: {
    crank: { name: "Ritzel", note: "Ein kleines Zahnrad. Seine Zähne schieben an den Zähnen des Segments." },
    sector: { name: "Zahnsegment", note: "Ein großes Rad mit Zähnen nur auf einem Teil seines Rands. Es schwingt hin und her und trägt das untere Ende der Stange." },
    rod: { name: "Pleuel", note: "Eine lange Stange. Ihr Fuß ist am Segment und ihr oberes Ende an der Presstafel angestiftet, sie schiebt die Presstafel also hoch und zieht sie nach unten." },
    platen: { name: "Presstafel", note: "Der flache Block, der presst. Er gleitet gerade auf und ab zwischen den Pfosten. Achte auf ihn." }
  },
  controls: { pin: { label: "Ritzel", options: { small: "Klein", mid: "Mittel", large: "Groß" } } },
  readouts: { c: "Ritzel", p: "Presstafel" },
  how: [
    "Das kleine Zahnrad, Ritzel genannt, schwingt hin und her, und seine Zähne schieben die Zähne des Segments. Das Segment schwingt um seine Welle. Die Stange ist nahe am Rand des Segments angestiftet, sie geht also auf und ab, wenn das Segment schwingt.",
    "Die Stange hebt die Presstafel, wenn das Segment in die eine Richtung schwingt, und lässt sie herab, wenn es zurückschwingt. Das Segment ist viel größer als das Ritzel, darum dreht sich das Ritzel viele Male für einen Schwung des Segments. Eine lange, leichte Drehung des Ritzels gibt einen kurzen, kräftigen Stoß.",
    "Probiere Klein aus, dann Mittel, dann Groß. Das Segment schwingt jedes Mal gleich weit. Achte darauf, wie weit sich das Ritzel drehen muss."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Gestell, die Rückplatte und der Sockel, die Maße und die Zähnezahl sind erfunden. Brown zeichnet kein Werkstück unter der Presstafel, darum ist keines gezeigt. Brown zeigt eine Handkurbel an der Welle des Ritzels, sie ist hier weggelassen. Das Ritzel schwingt hin und her, damit das Segment schwingen kann. Die Wahl der Ritzelgröße wurde ergänzt, um zu zeigen, was sie verändert.",
  text: "Eine einfache Pressbewegung wird durch die Handkurbel an der Ritzelwelle erzeugt; das Ritzel überträgt die Bewegung auf das Zahnsegment, das über die verbindende Stange auf die Presstafel wirkt."
});
