M507.tr(361, {
  title: "Stiftkupplung für eine Seilrolle",
  lede: "Eine Schnur dreht eine Rolle, die lose auf einer Welle sitzt. Schieb die Rolle an der Welle entlang. Dann trifft ein Stift an ihrer Seite auf einen Stift der Welle, und die Welle dreht sich mit. Schieb sie zurück, und die Welle ist wieder frei. So schaltest du eine Maschine einfach ein und aus, während die Antriebswelle weiterläuft.",
  alt: "Zwei waagerechte Wellen übereinander, jede in zwei senkrechten Ständern gelagert. Die Antriebswelle hat an einem Ende ein schweres Rad, am anderen eine Kurbel und eine Trommel mit Rille. Eine Schnur läuft von ihr hinunter zu einer Rolle auf der getriebenen Welle. Ein Hebel rechts verschiebt diese Rolle auf ihrer Welle. Ein Stift ragt von der getriebenen Welle nach oben, ein zweiter Stift steht seitlich von der Rolle ab.",
  parts: {
    upper: { name: "Antriebswelle", note: "Die Kurbel dreht sie. Das schwere Rad darauf hält sie gleichmäßig in Gang." },
    cord: { name: "Schnur", note: "Läuft von der oberen Trommel hinunter und um die Rolle. Die rote Markierung wandert auf ihr mit." },
    pulley: { name: "Verschiebbare Rolle", note: "Sitzt lose auf der getriebenen Welle und kann sich drehen, ohne die Welle mitzudrehen. Sie gleitet auch an der Welle entlang." },
    shaft: { name: "Getriebene Welle", note: "Sie dreht sich nur, wenn der Stift der Rolle den Stift der Welle schiebt." },
    pins: { name: "Stifte", note: "Einer steht auf der Welle, einer ragt aus der Rolle. Schau auf beide. Wenn sie sich berühren, wird die Welle mitgenommen." },
    lever: { name: "Hebel", note: "Schwingt am rechten Ständer. Sein Ende greift zwischen zwei Scheiben der Rolle und verschiebt sie." }
  },
  controls: { cl: { label: "Rolle", options: { "0": "Gelöst", "1": "Eingekuppelt" } } },
  readouts: { u: "Antriebswelle", l: "Getriebene Welle", s: "Rolle verschoben" },
  how: [
    "Dreh die Kurbel. Die Antriebswelle dreht sich, und die Schnur lässt die untere Rolle gleich schnell laufen. Doch die Rolle sitzt lose auf der getriebenen Welle, also steht diese still.",
    "Drück jetzt auf Eingekuppelt. Der Hebel schiebt die Rolle an der Welle entlang, und ihr seitlicher Stift gelangt in die Bahn des Wellenstifts. Nach einem Teil einer Umdrehung treffen sich die Stifte. Die Rolle schiebt die Welle mit sich. Drück auf Gelöst, dann rutschen die Stifte auseinander, und die Welle wird langsamer und bleibt stehen.",
    "Probiere Eingekuppelt aus, dann Gelöst. Achte darauf, dass die Stifte sich erst treffen müssen, bevor die Welle anläuft. Es gibt also eine kurze Wartezeit. Darum passt diese einfache Kupplung am besten zu langsamen Maschinen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die obere Trommel ist breit gemacht, damit die Schnur darauf bleibt, während die Rolle gleitet. Die Ständer, der Sockel, die Halterung für den Hebel und alle Größen sind hinzugefügt oder erfunden. Reibung bremst die getriebene Welle bis zum Stillstand, wenn sie losgelassen wird.",
  values: {},
  text: "Eine weitere einfache Form der Kupplung für Rollen, bestehend aus einem Stift auf der unteren Welle und einem Stift an der Seite der Rolle. Die Rolle wird mittels eines Hebels oder auf andere Weise der Länge nach auf der Welle verschoben, um ihren Stift mit dem Stift auf der Welle in oder außer Berührung zu bringen."
});
