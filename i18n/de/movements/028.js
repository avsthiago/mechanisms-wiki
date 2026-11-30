M507.tr(28, {
  title: "Reibräder",
  lede: "Eine flache Scheibe dreht sich auf einer senkrechten Welle. Ein kleines Rad liegt auf ihrer Fläche und wird durch Reibung gedreht. Schiebst du das kleine Rad näher an den Rand, dreht es sich schneller, ohne dass die Maschine anhält.",
  alt: "Eine breite flache Scheibe auf einer senkrechten Welle, mit dunklem Gummi belegt. Darüber trägt eine waagerechte Welle zwischen zwei Ständern ein kleines Rad, das auf der Fläche der Scheibe liegt und entlang der Welle gleiten kann.",
  parts: {
    disc: { name: "Scheibe", note: "Ein breites flaches Rad auf einer senkrechten Welle. Sie treibt an. Ihre Oberseite ist mit Gummi belegt, damit sie besser greift." },
    wheel: { name: "Kleines Rad", note: "Liegt auf der Scheibe und wird durch Reibung gedreht. Es kann entlang seiner Welle gleiten. Achte auf die rote Markierung, dann siehst du, wie schnell es sich dreht." },
    shaft: { name: "Abtriebswelle", note: "Die waagerechte Welle, die das kleine Rad antreibt. Ein langer dünner Streifen darauf, eine Passfeder, passt in eine Nut im Rad. Das Rad kann gleiten, sich aber nicht allein drehen." }
  },
  controls: { d: { label: "Platz des kleinen Rades", unit: " % zum Rand", presets: { "15": "Nahe der Mitte", "45": "Mitte", "85": "Nahe am Rand", "-45": "Andere Seite" } } },
  readouts: { disc: "Scheibe", wheel: "Kleines Rad" },
  how: [
    "Die Scheibe dreht sich, und das kleine Rad dreht sich mit, weil sich die beiden aneinander reiben. Sonst verbindet sie nichts. Das Gummi auf der Fläche der Scheibe hilft ihr zu greifen.",
    "Ein Punkt nahe dem Rand der Scheibe legt bei jeder Umdrehung einen langen Weg zurück. Ein Punkt nahe der Mitte bewegt sich kaum. Der Rand des kleinen Rades muss mit der Stelle der Scheibe mithalten, auf der es sitzt. Nahe am Rand dreht es sich also schnell, und nahe der Mitte dreht es sich kaum.",
    "Probiere aus, das kleine Rad im Lauf von nahe der Mitte nahe an den Rand zu schieben. Schiebe es dann über die Mitte hinaus auf die andere Seite und beobachte, wie es sich andersherum dreht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur die Scheibe, ihre Welle und das kleine Rad. Die Ständer, das Spurlager, die Grundplatte und die Passfeder auf der Welle sind erfunden, ebenso alle Größen. Ein echter Reibantrieb rutscht ein wenig, deshalb dreht sich das kleine Rad etwas langsamer als gezeigt.",
  text: "Diese werden manchmal „Bürstenräder“ genannt. Die Drehzahlverhältnisse lassen sich ändern, indem man den Abstand des oberen Rades von der Mitte des unteren verändert. Das eine treibt das andere durch Reibung oder Haftung an, und diese lässt sich erhöhen, indem man das untere mit Gummi belegt."
});
