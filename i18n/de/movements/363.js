M507.tr(363, {
  title: "Wippe",
  lede: "Ein langes Brett liegt in der Mitte auf einem Pfosten. Zwei Kinder sitzen an seinen Enden und stoßen sich abwechselnd vom Boden ab, sodass das Brett auf und ab schaukelt. So wird auf einfachste Weise ein Stoß in ein Hin- und Herschwingen verwandelt.",
  alt: "Ein langes Brett liegt auf einem hohen Pfosten. Es ist geneigt, das linke Ende oben und das rechte unten. An jedem Ende sitzt ein kleiner Fahrgast vor einem kurzen Brett.",
  parts: {
    left: { name: "Linker Fahrgast", note: "Sitzt am linken Ende. Wenn dieses Ende am Boden ist, stößt er sich ab und hebt es an." },
    right: { name: "Rechter Fahrgast", note: "Sitzt am rechten Ende und stößt sich ebenso vom Boden ab. Achte auf ihn, wenn du das Gewicht änderst." },
    plank: { name: "Brett", note: "Ein langes Brett, das sich um die Mitte kippt. Geht ein Ende nach unten, geht das andere nach oben." },
    post: { name: "Pfosten", note: "Der Ständer, auf dem sich das Brett dreht, von zwei gebogenen Streben gehalten. Er bewegt sich nicht." }
  },
  controls: { m: { label: "Rechter Fahrgast", options: { "30": "Gleiches Gewicht", "40": "Etwas schwerer", "60": "Doppelt so schwer" } } },
  speed: { label: "Tempo", unit: " Stöße/min" },
  readouts: { t: "Neigung", n: "Schwünge" },
  how: [
    "Wenn ein Ende den Boden berührt, stößt sich der Fahrgast dort ab. Dieses Ende steigt, und das andere sinkt, bis es den Boden berührt. Dann stößt sich der andere Fahrgast ab, und das Brett schwingt zurück.",
    "Die Schwerkraft zieht jeden Fahrgast nach unten, und jeder Zug dreht das Brett um den Pfosten. Zwei gleich schwere Fahrgäste im gleichen Abstand drehen es gleich stark in entgegengesetzte Richtungen, also ist das Brett im Gleichgewicht. Schon ein kleiner Stoß kann es dann ganz hinüberschwingen.",
    "Macht man den rechten Fahrgast schwerer, ist das Brett nicht mehr im Gleichgewicht. Das schwere Ende bleibt unten, und der Stoß hebt es vielleicht nur ein Stück. Probiere Gleiches Gewicht aus, dann Etwas schwerer, dann Doppelt so schwer."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt keine Fahrgäste. Die beiden Figuren, der Boden, der Sockel und alle Größen sind erfunden. Das Brett hält an, wo sein Ende den Boden trifft, etwas tiefer als in der Zeichnung. Die Stöße der Fahrgäste sind so getaktet, dass sie jeder Landung folgen. Die Gewichte und das Schwingen folgen echtem Gleichgewicht und echter Schwerkraft. Die Wahl des Gewichts wurde zum Vergleichen hinzugefügt.",
  values: {},
  text: "Wippe, eines der einfachsten Beispiele für eine begrenzte schwingende oder abwechselnde Kreisbewegung."
});
