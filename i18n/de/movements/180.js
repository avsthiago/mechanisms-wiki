M507.tr(180, {
  title: "Einfache Werkbankklemme",
  lede: "Eine gebogene Backe dreht sich auf einer Schraube neben einer festen Leiste. Schieb ein Brett zwischen beide nach unten, und das Brett dreht die Backe, indem es sie berührt. Die Backe klemmt das Brett dann gegen die Leiste und hält es fest.",
  alt: "Links eine hohe feste Leiste. Daneben ein aufrecht stehendes Brett. Rechts eine gebogene orangefarbene Backe in Form eines Hakens, von einer großen runden Schraube gehalten. Die Innenkante der Backe berührt das Brett.",
  parts: {
    drive: { name: "Feste Seitenleiste", note: "Eine Leiste, an der Werkbank festgeschraubt. Sie bewegt sich nicht. Das Brett wird gegen sie gedrückt." },
    driven: { name: "Gebogene Backe", note: "Sie kann sich nur auf ihrer Schraube drehen. Ihre Innenkante ist gebogen, also kommt sie der Leiste näher, wenn sie sich in die eine Richtung dreht. Achte auf den roten Punkt." },
    out: { name: "Brett", note: "Das Holz, das gehalten wird. Wird es nach unten geschoben, dreht es die Backe. Sobald die Backe sich daran verklemmt hat, kann es nicht weiter." },
    crank: { name: "Drehschraube", note: "Der eine feste Punkt der Backe. Die Backe dreht sich um sie, und nichts anderes hält die Backe." }
  },
  controls: { wood: { label: "Brett", options: { thin: "Dünn", mid: "Mittel", thick: "Dick" } } },
  readouts: { depth: "Hineingeschoben", turn: "Backe gedreht" },
  how: [
    "Schieb das Brett nach unten. Seine untere Ecke gleitet an der gebogenen Kante der Backe entlang und schiebt sie. Die Backe kann sich nur auf ihrer Schraube drehen, also schwingt sie zur Seite, um das Brett durchzulassen.",
    "Sobald das Brett am engsten Teil der Kurve vorbei ist, bleibt die Backe gedreht und drückt auf das Brett, unterstützt von einer leichten Feder. Ein dickeres Brett dreht die Backe weiter, und sein unteres Ende schwingt hinein, bis das Brett nicht tiefer kann. Zieht man das Brett nach oben, dreht sich die Backe zurück zur Leiste, also wird der Griff fester.",
    "Probiere das dünne Brett aus, dann das dicke. Achte darauf, wie weit jedes hineingeht, bevor es gehalten wird, und wie weit sich die Backe dreht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die Leiste, die Backe und die Schraube, von oben gesehen. Der Umriss der Backe ist von der Zeichnung nachgezeichnet. Das Brett, die Rückplatte, die Auswahl der Dicken und die Tiefe des Bretts sind erfunden. Die Backe hat eine leichte Feder, damit sie im leeren Zustand an der Leiste anliegt. Der Kontakt wird genau aus dem Umriss der Backe und den Kanten des Bretts berechnet.",
  values: { " deg": " Grad" },
  text: "Diese unterscheidet sich von 174 nur darin, dass sie aus einer einzelnen schwenkbaren Klemme besteht, die im Zusammenspiel mit einer festen Seitenleiste arbeitet."
});
