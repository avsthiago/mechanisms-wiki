M507.tr(23, {
  title: "Riemen, von einer beschwerten Rolle gespannt",
  lede: "Eine große Scheibe treibt eine untere Scheibe an, die auf und ab bewegt werden kann. Ein langer Riemen verbindet sie und läuft um zwei kleine Rollen, die an einem beschwerten Seil hängen. Das Gewicht hebt die kleinen Rollen gerade so weit, dass der Riemen gespannt bleibt, wo auch immer die untere Scheibe steht.",
  alt: "Eine große Scheibe links und eine untere Scheibe rechts sind durch einen Seilriemen verbunden. Beide Stränge des Riemens von der großen Scheibe treffen sich an einem Paar kleiner Rollen, laufen dann fast gerade nach unten und um die untere Scheibe. Die kleinen Rollen hängen in einem Rahmen an einem zweiten Seil, das über zwei Leitrollen nach oben und dann nach unten zu einem Gewicht läuft.",
  parts: {
    drive: { name: "Antriebsscheibe", note: "Die große Scheibe links. Ein Motor hält sie in Drehung. Achte auf ihre dunkle Speiche." },
    carrier: { name: "Hängende Rollen", note: "Zwei kleine Rollen nebeneinander auf einem Stift, in einem Rahmen, der an einem Seil hängt. Jede dreht sich frei, und sie drehen sich gegenläufig. Sie biegen den Riemen nach unten zur unteren Scheibe." },
    lower: { name: "Untere Scheibe", note: "Die Scheibe, die angetrieben wird. Ihr Lager gleitet auf und ab, und der Riemen dreht sie trotzdem." },
    belt: { name: "Riemen", note: "Ein endloses Seil, das um alle Scheiben läuft. Achte auf die rote Markierung, wie sie den ganzen Weg herum wandert." },
    weight: { name: "Gewicht und Seil", note: "Ein zweites Seil läuft vom Rahmen nach oben über zwei Leitrollen und nach unten zum Gewicht. Das Gewicht zieht den Rahmen nach oben und hält den Riemen gespannt." }
  },
  controls: { lift: { label: "Höhe der unteren Scheibe", presets: { "-6": "Tief", "0": "Mitte", "6": "Hoch" } } },
  readouts: { hang: "Hängende Rollen" },
  how: [
    "Die große Scheibe links zieht einen langen Riemen herum. Der Riemen geht über eine kleine hängende Rolle, nach unten und unter der unteren Scheibe durch und wieder nach oben über eine zweite kleine Rolle. Dann kehrt er zur großen Scheibe zurück. So wird die untere Scheibe gedreht.",
    "Die beiden kleinen Rollen hängen in einem Rahmen an einem zweiten Seil. Dieses Seil geht über zwei Leitrollen nach oben und nach unten zu einem Gewicht. Das Gewicht zieht den Rahmen immer nach oben, deshalb ist der Riemen immer gespannt. Senkst du die untere Scheibe, zieht der Riemen den Rahmen mit nach unten. Das Gewicht steigt um dieselbe Strecke.",
    "Probiere Tief aus, dann Hoch. Beobachte, wie die hängenden Rollen der unteren Scheibe folgen, während das Gewicht in die andere Richtung geht. Sieh dir dann die beiden kleinen Rollen genau an. Der Riemen läuft in entgegengesetzten Richtungen an ihnen vorbei, deshalb drehen sie sich gegenläufig."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Brown zeichnet eine kleine Rolle. Der Riemen läuft zweimal an ihr vorbei, in entgegengesetzten Richtungen, deshalb sind es hier zwei freie Rollen nebeneinander auf einem Stift. Die Stützen sind erfunden: der Balken und die Aufhänger über den Leitrollen, die Pfosten hinter den Scheiben, das gleitende Lager und der Boden. Brown sagt, der hängende Rahmen gleite zwischen Führungen. Sie sind weggelassen, wie in seiner Zeichnung. Er sagt nicht, wie die untere Scheibe gehoben oder gesenkt wird.",
  text: "Eine Vorrichtung zur Übertragung von Drehbewegung auf eine bewegliche Scheibe. Die Scheibe unten in der Abbildung ist die bewegliche; würde diese Scheibe gehoben oder gesenkt, würde der Riemen entsprechend gelockert oder gespannt. Um eine gleichmäßige Spannung des Riemens zu halten, hängt eine Rolle, A, die in einem zwischen Führungen (nicht gezeigt) gleitenden Rahmen getragen wird, an einem Seil, das über die beiden Leitrollen, B, B, läuft, und wird von dem Ausgleichsgewicht, C, so beaufschlagt, dass die gewünschte Wirkung entsteht."
});
