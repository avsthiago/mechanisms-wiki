M507.tr(421, {
  title: "Tauchkolbenmaschine",
  lede: "Eine Schiffsmaschine, die in wenig Höhe passt. Ein weites Rohr, der Tauchkolben, sitzt fest am Kolben und gleitet oben aus dem Zylinder heraus. Das Pleuel zur Kurbel geht innen im Rohr nach unten und ist direkt am Kolben befestigt. Eine lange Kolbenstange ist nicht nötig.",
  alt: "Ein Dampfzylinder, in der Mitte aufgeschnitten. Ein Kolben trägt ein weites Rohr, das oben aus dem Zylinder ragt. Ein Pleuel führt von einem Bolzen am Kolben, innen im Rohr nach oben, zu einer Kurbel.",
  parts: {
    cyl: { name: "Zylinder", note: "Vorn aufgeschnitten, damit du hineinsehen kannst. Das Rohr gleitet oben durch einen engen Ring, die Stopfbuchse, die den Dampf drinnen hält." },
    piston: { name: "Kolben und Rohr", note: "Der Kolben und das weite Rohr darauf sind ein einziges Stück. Sie gleiten zusammen auf und ab." },
    rod: { name: "Pleuel", note: "Unten im Rohr am Kolben befestigt. Es neigt sich im Rohr hin und her, während sich die Kurbel dreht." },
    crank: { name: "Kurbel und Welle", note: "Ein Arm an der drehenden Welle oben. Er macht aus dem Auf und Ab des Kolbens eine Drehung." },
    pin: { name: "Kurbelzapfen", note: "Hier trifft das Pleuel auf die Kurbel. Achte darauf, wie er im Kreis läuft." }
  },
  controls: { tw: { label: "Breite des Rohrs", presets: { 30: "Schmal", 35: "Wie gezeichnet", 46: "Breit" } } },
  readouts: { st: "Dampf auf", ar: "Fläche oben" },
  closed: "Zylinder",
  how: [
    "Schau auf den Kolben. Er gleitet auf und ab, und das Rohr gleitet mit ihm oben durch den Zylinder. Das Pleuel im Rohr neigt sich erst zur einen Seite, dann zur anderen, und dreht die Kurbel oben.",
    "Der Dampf drückt abwechselnd auf beide Seiten des Kolbens. Unten drückt er auf den ganzen Kolben. Oben deckt das Rohr die Mitte ab, also drückt der Dampf nur auf den Ring drumherum. Zum Ausgleich strömt zuerst frischer, starker Dampf nach oben. Dann fließt er in den größeren Raum unten, breitet sich aus und drückt noch einmal.",
    "Probiere ein schmales Rohr aus, dann ein breites. Achte darauf, wie viel von der Kolbenoberseite dem Dampf zum Drücken bleibt. Wähle Geschlossen, um die Maschine so zu sehen, wie sie von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die vordere Hälfte von Zylinder, Kolben und Rohr ist weggeschnitten, damit man das Innere sieht. Der Sockel, der Pfosten für die Kurbelwelle, die Form der Kurbel und alle Maße sind erfunden. Die Dampfrohre und Ventile fehlen. Die blauen Punkte zeigen den Dampf. Dunkle Punkte sind frischer Dampf, der drückt, helle Punkte sind verbrauchter Dampf, der abzieht.",
  values: { "Top": "Oben", "Bottom": "Unten" },
  text: "Tauchkolbenmaschine für Schiffe. Am Kolben ist ein Tauchkolben befestigt, an dessen unterem Ende das Pleuel unmittelbar mit dem Kolben verbunden ist. Der Tauchkolben arbeitet durch eine Stopfbuchse im Zylinderdeckel. Die wirksame Fläche der Oberseite des Kolbens wird durch den Tauchkolben stark verkleinert. Um die Kraft auf beiden Seiten des Kolbens auszugleichen, wird zuerst Hochdruckdampf auf der Oberseite verwendet und danach in den Teil des Zylinders darunter abgelassen und dort durch Expansion genutzt."
});
