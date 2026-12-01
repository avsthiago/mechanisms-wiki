M507.tr(235, {
  title: "Klinkenarm und Sperrrad",
  lede: "Ein langer Arm schwingt auf und ab. Ein angelenkter Haken an seinem Ende, die Klinke, fängt eine Spitze eines sternförmigen Rades und schiebt es herum, während der Arm steigt. Beim Abwärtsgehen klappt der Haken aus dem Weg. So dreht sich das Rad immer nur in eine Richtung.",
  alt: "Ein sternförmiges Rad mit sechs scharfen Spitzen. Unten rechts davon liegt ein langer Arm fast waagerecht, an seinem rechten Ende angelenkt. Ein spitzer Haken ist am linken Ende des Arms angelenkt und lehnt sich nach oben zum Stern. Eine kleine Schraubenfeder unter dem Arm verbindet den Schwanz des Hakens mit dem Arm. Ein gebogener Finger hängt an einem Stift über dem Stern und liegt auf seiner linken Seite zwischen zwei Spitzen.",
  parts: {
    wheel: { name: "Sternrad", note: "Ein Rad mit sechs scharfen Spitzen, wie ein Stern. Es wird Spitze für Spitze herumgeschoben. Achte auf die rote Markierung auf seiner Fläche." },
    arm: { name: "Schwingarm", note: "Ein langer Stab, an seinem rechten Ende angelenkt. Er schwingt auf und ab und trägt die Klinke." },
    tappet: { name: "Klinke", note: "Ein spitzer Haken, am Arm angelenkt. Beim Aufwärtsgehen schiebt seine Spitze den Stern herum. Beim Abwärtsgehen klappt er ein und gleitet über die nächste Spitze. Sieh ihm zu." },
    click: { name: "Haltefinger", note: "Ein gebogener Finger auf einem festen Stift, der zwischen zwei Spitzen des Sterns liegt. Er lässt den Stern vorwärts drehen und hindert ihn am Zurückdrehen." },
    spring: { name: "Kleine Feder", note: "Eine Schraubenfeder vom Schwanz der Klinke zum Arm. Sie hält die Klinke gegen einen Anschlagstift und dehnt sich, wenn die Klinke einklappt." }
  },
  controls: { swing: { label: "Ausschlag des Arms", unit: "°", presets: { "8": "Klein", "26": "Mittel", "40": "Weit" } } },
  readouts: { arm: "Arm", wheel: "Rad", teeth: "Weitergedreht" },
  speed: { label: "Schwingungen", unit: " pro Minute" },
  how: [
    "Der lange Arm schwingt hinauf, dann hinunter. Ein spitzer Haken, die Klinke, ist an seinem linken Ende angelenkt und lehnt sich nach oben zum Stern. Eine kleine Feder unter dem Arm hält den Haken gegen einen Anschlagstift.",
    "Beim Aufwärtsgehen trifft die Spitze des Hakens auf die Unterseite einer Spitze des Sterns. Der Anschlagstift lässt den Haken nicht nachgeben, darum schiebt er den Stern herum. Beim Abwärtsgehen trifft der Haken auf die Oberseite der nächsten Spitze. Jetzt kann er nachgeben. Er klappt nach außen, gleitet um die Spitze, und die Feder zieht ihn zurück. Ein gebogener Finger auf einem festen Stift hindert den Stern am Zurückdrehen.",
    "Probiere den kleinen Ausschlag. Der Haken erreicht den Stern nie, darum bewegt sich der Stern nicht. Probiere dann Mittel und Weit. Der Stern rückt bei jedem Ausschlag um eine Spitze weiter, weil der Haken eine Spitze loslässt, sobald er sie aus seinem Weg geschoben hat."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet die Klinke längs des Arms liegend. Hier lehnt sie sich vom Ende des Arms nach oben, sodass ihre Spitze beim Einklappen vom Stern wegschwingt. Brown zeigt die Feder als dünnen gekrümmten Draht. Hier ist sie eine Schraubenfeder. Der Anschlagstift für die Klinke, die Platte dahinter, die Stifte, die Größen und die genauen Formen des Hakens und des Fingers sind erfunden. Brown sagt nicht, was der gebogene Finger ist. Hier ist es ein Haltefinger, der durch sein eigenes Gewicht auf dem Stern liegt.",
  values: { " point": " Spitze", " points": " Spitzen" },
  text: "Das Schwingen des Klinkenarms erzeugt eine aussetzende Drehbewegung des Sperrrads. Die kleine Feder unten am Klinkenarm hält die Klinke in der in der Zeichnung gezeigten Stellung, während der Arm steigt, lässt sie aber bei der Rückbewegung über die Zähne hinweggehen."
});
