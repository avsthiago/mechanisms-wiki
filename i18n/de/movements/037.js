M507.tr(37, {
  title: "Kegelritzel und Spiralstifte",
  lede: "Ein gezahnter Kegel dreht sich mit gleichmäßiger Geschwindigkeit. Er treibt einen zweiten Kegel an, der in jeder Umdrehung schneller wird und dann wieder langsam. Der Trick ist eine Reihe von Stiften, die sich spiralförmig um den zweiten Kegel hinaufwindet.",
  alt: "Zwei Kegel stehen nebeneinander auf aufrechten Wellen. Der linke Kegel ist oben breit und hat lange Zähne über seine ganze schräge Fläche. Der rechte Kegel ist unten breit und trägt eine Reihe von Stiften, die sich spiralförmig um ihn hinaufwindet. Die Stifte passen zwischen die Zähne, wo sich die beiden Schrägen treffen.",
  parts: {
    drive: { name: "Zahnkegel", note: "Ein Kegel mit Zähnen über die ganze Länge seiner Schräge. Er dreht sich mit gleichmäßiger Geschwindigkeit und treibt an." },
    driven: { name: "Stiftrad", note: "Ein Kegel, andersherum aufgestellt, der von seinen Stiften gedreht wird. Er ist langsam, wenn ein tiefer Stift geschoben wird, und schnell, wenn es ein hoher ist." },
    studs: { name: "Stifte", note: "Kurze Stifte in einer Spirale, die sich um das Stiftrad hinaufwindet. Achte auf den roten. Es ist der Stift, den die Zähne gerade schieben." }
  },
  controls: { spiral: { label: "Stiftspirale", options: { steep: "Steiler Anstieg", gentle: "Sanfter Anstieg" } } },
  readouts: { in: "Antrieb", out: "Abtrieb" },
  how: [
    "Der linke Kegel dreht sich gleichmäßig. Einer seiner Zähne fasst einen Stift am rechten Kegel und schiebt ihn weiter. Dann fasst der nächste Zahn den nächsten Stift. Der Stift, der gerade geschoben wird, ist rot. Die beiden Kegel drehen sich in entgegengesetzte Richtungen, deshalb hat die Abtriebsgeschwindigkeit ein Minuszeichen.",
    "Die Stifte winden sich spiralförmig um den rechten Kegel hinauf. Weit unten ist der Zahnkegel dünn und das Stiftrad breit, also dreht sich das Stiftrad langsam. Weiter oben ist der Zahnkegel breit und das Stiftrad dünn, also dreht derselbe Schub das Stiftrad viel schneller. Jeder Stift sitzt höher als der letzte, deshalb wird das Stiftrad Schritt für Schritt schneller.",
    "Nach dem obersten Stift kommt wieder der unterste, und die Geschwindigkeit fällt auf einmal zurück. Probiere Steiler Anstieg aus, dann Sanfter Anstieg. Achte auf die Abtriebsgeschwindigkeit und sieh, welche Spirale sie stärker ändert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown sagt nicht, welcher Kegel antreibt, wie weit die Spirale ansteigt oder was passiert, wenn sie endet. Hier treibt der Zahnkegel an, und die Spirale geht einmal herum, sodass das Stiftrad in jeder Umdrehung mit einem Stoß von der schnellsten auf die langsamste Geschwindigkeit fällt. Die Geschwindigkeit ändert sich in kleinen Stufen, eine für jeden Stift. Das Gestell, die Größen, die Zahl der Zähne und Stifte und die sanfte Spirale sind erfunden.",
  values: {},
  text: "Gleichmäßige in veränderliche Drehbewegung. Das Kegelrad oder Ritzel links hat Zähne, die über die ganze Breite seiner Fläche geschnitten sind. Seine Zähne arbeiten mit einer spiralförmig angeordneten Reihe von Stiften auf einem kegelförmigen Rad zusammen."
});
