M507.tr(47, {
  title: "Reibungskupplung",
  lede: "Zwei Wellen treffen sich Ende an Ende. Ein Kegel auf der einen kann in eine Schale auf der anderen geschoben werden, und die Reibung dreht die zweite Welle mit. So fährt eine schwere Maschine sanft an, statt mit einem plötzlichen Ruck.",
  alt: "Eine Welle mit einer breiten Schale am Ende, ein Viertel davon weggeschnitten. Ein Kegel auf einer zweiten Welle passt in die Schale. Ein Hebel darunter schiebt den Kegel hinein und heraus.",
  parts: {
    drive: { name: "Antriebsschale", note: "Eine breite Schale, fest am Ende der Antriebswelle. Ein Viertel ist weggeschnitten, damit du hineinsehen kannst. Ihre Innenwand ist schräg wie das Innere einer Schüssel." },
    cone: { name: "Gleitender Kegel", note: "Passt in die Schale. Er gleitet auf der Abtriebswelle entlang, dreht sich aber immer mit ihr. Achte auf den dunklen Streifen auf seiner Fläche." },
    out: { name: "Abtriebswelle", note: "Trägt eine lange Passfeder, auf der der Kegel gleitet. Ihr Ende dreht sich frei in einem Loch in der Schale." },
    lever: { name: "Hebel", note: "Schiebt den Kegel in die Schale oder zieht ihn heraus. Sein oberes Ende sitzt in einem Ring, der in einer Nut um die Nabe des Kegels liegt." }
  },
  controls: { clutch: { label: "Kupplung", options: { in: "Eingekuppelt", out: "Ausgekuppelt" } } },
  readouts: { in: "Antriebswelle", out: "Abtriebswelle" },
  closed: "Schale",
  how: [
    "Die Antriebswelle und ihre Schale drehen sich die ganze Zeit. Die Abtriebswelle dreht sich nur, wenn der Kegel in die Schale gedrückt ist. Dann reiben die schräge Seite des Kegels und die schräge Wand der Schale fest aneinander.",
    "Reibung ist kein fester Griff. Zuerst rutscht die Schale am Kegel vorbei, und die Abtriebswelle wird nach und nach schneller. Wenn beide gleich schnell laufen, rutschen sie nicht mehr und drehen sich als eins. Zieh den Kegel heraus, und die Abtriebswelle läuft langsam aus.",
    "Probiere Ausgekuppelt aus und warte, bis die Abtriebswelle stillsteht. Probiere dann Eingekuppelt aus. Achte darauf, wie ihre Geschwindigkeit in der Anzeige steigt, statt zu springen. Wähle Geschlossen, um die Schale ganz zu sehen, so wie sie von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die die Kupplung in der Mitte durchgeschnitten zeigt. Hier ist nur ein Viertel der Schale weggeschnitten, damit du den Kegel darin siehst. Die Größen, die Neigung des Kegels, die Ständer und die Form des Hebels sind erfunden. Brown zeigt nicht, wo die Abtriebswelle endet; hier dreht sie sich in einem Loch in der Nabe der Schale. Das Schnellerwerden ist ein einfaches Modell: Die Reibung fügt jede Sekunde dieselbe Menge Geschwindigkeit hinzu, bis die beiden Wellen gleich sind.",
  values: {},
  text: "Eine Reibungskupplung, die durch den Hebel unten ein- und ausgerückt wird. Sie dient zum Verbinden und Trennen schwerer Maschinen. Das Auge der Scheibe rechts hat einen Schlitz, der auf einer langen, in der Welle befestigten Passfeder gleitet."
});
