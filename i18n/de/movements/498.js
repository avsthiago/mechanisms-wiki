M507.tr(498, {
  title: "Heberdruckmesser",
  lede: "Ein U-förmiges Glasrohr mit Quecksilber im Bogen misst den Druck von Dampf. Der Dampf drückt das Quecksilber auf der einen Seite nach unten und auf der anderen nach oben. Der Höhenunterschied zeigt dir, wie stark der Dampf drückt.",
  alt: "Ein hohes, U-förmiges Glasrohr. Sein linker Schenkel ist oben an ein Rohr mit einem Hahn angeschlossen, das von einem Kessel kommt. Sein rechter Schenkel ist oben offen und hat daneben eine Skala. Quecksilber füllt den Bogen und steht im rechten Schenkel höher als im linken.",
  parts: {
    tube: { name: "Glasrohr", note: "Ein zu einem U gebogenes Rohr. Die linke Seite ist an die Dampfleitung angeschlossen, und die rechte Seite ist zur Luft hin offen." },
    mercury: { name: "Quecksilber", note: "Ein flüssiges Metall, mehr als dreizehnmal so schwer wie Wasser. Achte darauf, wie sich beide Oberflächen bewegen." },
    pipe: { name: "Rohr und Hahn", note: "Bringt Dampf vom Kessel zum oberen Ende der linken Seite. Der Hahn kann ihn absperren." },
    scale: { name: "Skala", note: "Zeigt den Druck des Dampfes in Kilopascal, abgelesen am oberen Ende des Quecksilbers rechts." }
  },
  controls: { p: { label: "Dampfdruck", unit: " kPa", presets: { "0": "Keiner", "20": "Niedrig", "40": "Mittel", "60": "Hoch" } } },
  readouts: { p: "Dampf", h: "Höhenunterschied" },
  how: [
    "Ohne Dampf steht das Quecksilber auf beiden Seiten des U gleich hoch. Dann wird oben links Dampf eingelassen. Er drückt das Quecksilber dort nach unten, und das Quecksilber steigt auf der rechten Seite, über der nur Luft ist.",
    "Das Quecksilber bleibt stehen, wenn das zusätzliche Gewicht der höheren Seite dem Druck des Dampfes die Waage hält. Je stärker der Dampf drückt, desto größer der Höhenunterschied. Das ist der genaueste Druckmesser, den es gibt. Aber ein Kessel mit zehnfachem Luftdruck bräuchte eine Säule von etwa 7,6 m Höhe, also wird er nur für sanfte Drücke benutzt.",
    "Eine Seite sinkt, während die andere steigt, also liegen die Striche auf der Skala nur halb so weit auseinander wie die wirkliche Höhe. Probiere Keiner aus, dann Hoch, und achte darauf, dass sich beide Oberflächen um gleich viel bewegen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Browns Skala hat die Striche 0 bis 6; hier steht jeder Strich für 10 Kilopascal, und das Modell ist in halber Größe gezeichnet. Das Brett, die Klemmen, die Anschlüsse und die Form des Hahns sind erfunden. Echter Dampf würde oben auf dem Quecksilber zu Wasser werden; er ist als blasse Füllung gezeigt.",
  values: {},
  keep: ["kPa"],
  text: "Heber-Druckmesser. Der untere Teil des gebogenen Rohrs enthält Quecksilber. Der Schenkel des Rohrs, an dem die Skala angebracht ist, ist oben offen, der andere Schenkel ist mit dem Dampfkessel oder einer anderen Vorrichtung verbunden, deren Druck angezeigt werden soll. Der Druck auf das Quecksilber in dem einen Schenkel bewirkt, dass es dort herabgedrückt und im anderen angehoben wird, bis sich ein Gleichgewicht einstellt zwischen dem Gewicht des Quecksilbers samt dem Druck des Dampfes im einen Schenkel und dem Gewicht des Quecksilbers samt dem Druck der Atmosphäre im anderen. Dies ist der genaueste bekannte Druckmesser; da aber hoher Druck ein so langes Rohr verlangt, ist er durch solche ersetzt worden, die praktisch genau genug und von bequemerer Form sind."
});
