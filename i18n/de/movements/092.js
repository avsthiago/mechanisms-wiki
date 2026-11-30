M507.tr(92, {
  title: "Kurbel und Pleuel",
  lede: "Ein schweres Rad dreht sich, und ein Zapfen auf seiner Fläche schwingt im Kreis herum. Eine Stange verbindet den Zapfen mit einem Block, der nur geradeaus gleiten kann. So wird die Drehung des Rades zu einem Hin und Her. Dampfmaschinen arbeiten auf diese Weise.",
  alt: "Links ein großes Speichenrad auf einer Welle, mit einem Zapfen auf der Fläche nahe am Rand. Eine flache Stange führt vom Zapfen zu einem Block rechts. Der Block gleitet zwischen zwei festen Stäben.",
  parts: {
    wheel: { name: "Schwungrad und Kurbel", note: "Ein schweres Rad auf einer Welle. Ein kurzer Arm, die Kurbel, ist auf seiner Fläche befestigt. Das Gewicht des Rades hält es gleichmäßig in Drehung." },
    pin: { name: "Kurbelzapfen", note: "Der Zapfen am Ende der Kurbel. Er läuft im Kreis herum. Achte auf ihn." },
    rod: { name: "Pleuel", note: "Eine flache Stange vom Kurbelzapfen zum gleitenden Block. Ein Ende läuft im Kreis, das andere geht hin und her, deshalb schwingt die Stange von Seite zu Seite." },
    block: { name: "Kreuzkopf", note: "Der Block, der zwischen zwei festen Stäben gleitet. Er kann sich nur geradlinig bewegen." }
  },
  controls: { l: { label: "Länge der Stange", options: { "160": "Kurz", "200": "Wie gezeichnet", "320": "Lang" } } },
  readouts: { x: "Kreuzkopf", v: "Geschwindigkeit", a: "Neigung der Stange" },
  how: [
    "Der Kurbelzapfen läuft im Kreis. Die Stange schiebt und zieht den Block, und die Stäbe lassen den Block nur geradeaus gleiten. Eine Umdrehung des Rades ergibt einen Weg hinaus und einen zurück.",
    "Der Block bewegt sich nicht gleichmäßig schnell. An jedem Ende seines Weges bleibt er einen Augenblick stehen. Weil die Stange schräg steht, ist der Block in der Hälfte des Weges weit vom Rad entfernt schneller als in der Hälfte nahe am Rad.",
    "Probiere Kurz aus, dann Lang, und vergleiche. Eine längere Stange steht weniger schräg, deshalb werden sich die beiden Hälften des Weges ähnlicher. Achte darauf, wie die Anzeige der Neigung und der Geschwindigkeit kleiner oder größer wird."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Welle, das Lager, der Sockel, die Pfosten unter den Führungsstäben, die Kappen auf dem Zapfen und alle Maße sind erfunden. Browns Führungsstäbe laufen über den Rand der Zeichnung hinaus. Die kürzere und die längere Stange wurden zum Vergleich hinzugefügt.",
  text: "Gewöhnliche Kurbelbewegung."
});
