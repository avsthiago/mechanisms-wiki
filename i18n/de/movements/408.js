M507.tr(408, {
  title: "Zentrolineal",
  lede: "Ein langes Blatt hat an seinem Ende zwei flache Schenkel, die in einem festen Winkel angebracht sind. Die Schenkel liegen an zwei Stiften auf dem Papier an. Wie man das Werkzeug auch bewegt, das Blatt zeigt immer auf eine weit entfernte Stelle außerhalb des Blatts. Ein Bleistift am Blatt entlang zeichnet Linien, die sich alle in dieser Stelle treffen.",
  alt: "Von oben gesehen: ein langes flaches Blatt, das in einer runden Scheibe endet, mit zwei flachen Schenkeln, die von der Scheibe nach links oben und links unten auffächern. Zwei Stifte im Papier berühren die Innenkanten der Schenkel. Ein Fächer aus Bleistiftlinien ist am Blatt entlang gezeichnet.",
  parts: {
    blade: { name: "Blatt und Scheibe", note: "Das lange Lineal mit einem runden Ende. Seine Oberkante ist die Zeichenkante. Sie läuft genau auf die Mitte der Scheibe zu." },
    legs: { name: "Zwei Schenkel", note: "Flache Arme, die in einem festen Winkel an der Scheibe befestigt sind. Auch ihre Innenkanten laufen auf die Mitte der Scheibe zu." },
    pins: { name: "Zwei Stifte", note: "Im Papier festgesteckt. Die Innenkanten der Schenkel drücken gegen sie, die Scheibe kann sich also nur auf einer gebogenen Bahn bewegen." },
    pencil: { name: "Bleistift", note: "Zeichnet an der Oberkante des Blatts entlang. Achte auf die roten Linien. Wären sie länger, würden sie sich alle in einem Punkt kreuzen." }
  },
  controls: { d: { label: "Stifte vom Gelenk", presets: { "70": "Nah", "95": "Mittel", "115": "Weit" } } },
  readouts: { a: "Blatt gedreht", n: "Linien", f: "Treffpunkt" },
  speed: { label: "Geschwindigkeit", unit: " Zyklen/min" },
  how: [
    "Die Schenkel sind an der Scheibe befestigt, und ihre Innenkanten drücken gegen die zwei Stifte. So bleibt dem Werkzeug nur ein Weg. Es gleitet auf einer gebogenen Bahn und dreht sich dabei.",
    "Während es sich bewegt, dreht sich das Blatt gerade so weit, dass es auf dieselbe Stelle zeigt. Diese Stelle liegt weit links, hinter dem Rand des Papiers. Jede Linie, die der Bleistift zeichnet, ist ein Stück einer Linie, die durch diese Stelle läuft, die Linien fächern sich also von dort auf.",
    "Die Stifte bestimmen, wo diese Stelle liegt. Probiere die Stifte nah am Gelenk aus, dann weit davon entfernt, und sieh, wie die Linien mehr oder weniger auffächern."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet das Blatt, die Scheibe, die Schenkel und die Klemmknöpfe. Die gebogenen Schlitze und die Knöpfe sind weggelassen, und die Schenkel sind fest. Das Papier, die zwei Stifte und der Bleistift sind hinzugefügt, um die Wirkung zu zeigen. In der Zeichnung sind die Stifte nur ein Schaubild. Die Größen sind erfunden.",
  values: { " of ": " von " },
  text: "Zentrolineal zum Ziehen von Linien auf einen unzugänglichen oder unbequem fernen Punkt hin, hauptsächlich in der Perspektive gebraucht. Die obere oder Zeichenkante des Blatts und die Rückseite der beweglichen Schenkel sollen die Mitte des Gelenks schneiden. Ein geometrisches Schaubild zeigt die Art, das Gerät einzustellen, wobei die Schenkel, die es bilden, mit dem Blatt ungleiche Winkel bilden können. An jedem Ende der gepunkteten Linie, die die mittlere kreuzt, wird ein Stift senkrecht eingesteckt, gegen den das Gerät arbeitet. Ist es unbequem, die zusammenlaufenden Linien bis zu ihrem Schnittpunkt zu verlängern, auch nur vorübergehend, um das Gerät wie gezeigt einzustellen, so kann eine entsprechende Annäherung zwischen ihnen gefunden werden, indem man parallel zu jeder und nach innen von ihr eine Linie zieht."
});
