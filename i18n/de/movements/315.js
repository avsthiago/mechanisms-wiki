M507.tr(315, {
  title: "Kegelpendel",
  lede: "Ein Pendel, das nicht hin und her schwingt, sondern im Kreis läuft. Seine Stange beschreibt einen Kegel. Eine Uhr mit diesem Antrieb läuft ruhig, ganz ohne Ticken.",
  alt: "Eine Stange hängt an einem dünnen Draht unter einem Klotz. Nahe ihrem unteren Ende trägt sie ein schweres rundes Gewicht. Die Stange neigt sich zur Seite. Ihr Ende läuft zwischen zwei Stäben eines Arms oben auf einer aufrechten Welle. Die Welle trägt eine flache Scheibe und ein Kegelrad und steht in einem Klotz auf dem Boden.",
  parts: {
    spindle: { name: "Antriebswelle", note: "Eine aufrechte Welle, die von den Rädern der Uhr über das Kegelrad an ihrem Fuß gedreht wird. Sie trägt den Arm herum." },
    arm: { name: "Arm", note: "Zwei Stäbe oben auf der Welle mit einer Lücke dazwischen. Die Stange liegt in der Lücke und kann darin gleiten, darum schiebt der Arm die Stange herum, bestimmt aber nicht, wie weit sie ausschwingt." },
    rod: { name: "Pendelstange", note: "Die Stange hängt an einem kurzen Stück runden Drahts. Der Draht lässt sich in jede Richtung leicht biegen, darum kann sich die Stange nach jeder Seite neigen." },
    bob: { name: "Pendelgewicht", note: "Das schwere Gewicht an der Stange. Achte darauf, wie es im Kreis läuft und ein wenig steigt, wenn du die Drehzahl erhöhst." }
  },
  controls: {},
  speed: { label: "Wellendrehzahl" },
  readouts: { cone: "Neigung", rise: "Gewicht steigt" },
  how: [
    "Die Antriebswelle dreht den Arm. Der Arm schiebt die Stange herum, und die Stange neigt sich nach außen und beschreibt einen Kegel. Das schwere Gewicht, Pendelgewicht genannt, läuft in einem waagerechten Kreis. Es bleibt nie stehen und kehrt um, darum tickt nichts.",
    "Um im Kreis zu laufen, braucht es einen Zug zur Mitte. Die geneigte Stange liefert ihn: Das Gewicht hängt am Draht, und die Neigung lenkt einen Teil dieses Zugs nach innen. Schnelleres Drehen braucht mehr Zug nach innen, darum neigt sich die Stange weiter und das Pendelgewicht steigt. Ein echtes Pendel von etwa der Länge eines Lineals müsste sich ungefähr einmal pro Sekunde drehen.",
    "Unterhalb einer bestimmten Drehzahl hängt die Stange gerade. Knapp darüber ändert eine kleine Änderung der Drehzahl die Neigung stark. Bewege die Drehzahl vom langsamsten zum schnellsten Wert und achte darauf, wie sich der Kegel öffnet."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Stäbe des Arms sind erfunden, damit die Stange hinausgleiten kann, wenn sie sich weiter neigt; Brown zeigt nicht, wie das Ende der Stange gehalten wird. Der Klotz auf dem Boden und die Maße sind erfunden, und die Uhrräder, die das Kegelrad antreiben, fehlen. Die Neigung ist für ein Pendel von der Länge eines Lineals berechnet, wobei die Stange als gewichtslos gilt. Die Drehzahlen sind nur diejenigen, bei denen die Stange den Arm noch erreicht.",
  text: "Kegelpendel, an einem dünnen Stück runden Drahts aufgehängt. Das untere Ende ist mit einem Arm verbunden, der an einer senkrechten, sich drehenden Spindel sitzt, und wird von ihm im Kreis getrieben. Die Pendelstange beschreibt bei ihrem Umlauf einen Kegel."
});
