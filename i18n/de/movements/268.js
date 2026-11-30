M507.tr(268, {
  title: "Kurbel und schwingende Stange",
  lede: "Eine lange Stange ist an einem Ende mit einer drehenden Kurbel verbunden. Nahe ihrem anderen Ende gleitet sie durch eine Führung, die schwingen kann. Läuft die Kurbel herum, gleitet die Stange durch die Führung hin und her, und ihr fernes Ende schwingt auf und ab.",
  alt: "Eine runde Scheibe rechts trägt eine Kurbel mit einem Stift. Eine lange gerade Stange ist am Stift angelenkt und gleitet durch eine kleine schwingende Führung links, neben einer runden Rolle. Das ferne Ende der Stange ist abgeschnitten.",
  parts: {
    crank: { name: "Kurbelscheibe", note: "Eine Scheibe mit einem kurzen Arm und einem Stift auf der Fläche. Sie dreht sich gleichmäßig und führt das nahe Ende der Stange im Kreis." },
    rod: { name: "Stange", note: "Eine lange Stange, am Stift angelenkt. Sie gleitet durch die Führung und neigt sich. Achte darauf, wie das rote Ende auf und ab schwingt." },
    guide: { name: "Schwingende Führung", note: "Ein Block auf einem Stift. Er hält die Stange, dreht sich ein wenig, wenn sich die Stange neigt, und lässt die Stange durch sich gleiten. Das Rad daneben bleibt in Ruhe." }
  },
  controls: { arm: { label: "Kurbelarm", options: { short: "Kurz", mid: "Mittel", long: "Lang" } } },
  readouts: { h: "Höhe des Stangenendes", s: "Stange gleitet" },
  how: [
    "Der Stift an der Kurbel läuft im Kreis. Die Stange ist am Stift angelenkt, also läuft ihr nahes Ende auch herum. Aber die Stange muss durch die Führung gehen, also kann sie nicht einfach dem Stift folgen. Sie neigt sich und gleitet zugleich durch die Führung.",
    "Steht der Stift hoch, steht das ferne Ende der Stange tief. Steht der Stift tief, steht das ferne Ende hoch. Die Führung wirkt wie die Mitte einer Wippe. Die Stange gleitet auch ein wenig in die Führung hinein und heraus, weil der Stift mal näher an ihr ist und mal weiter weg.",
    "Probiere die drei Kurbelarme aus. Ein längerer Arm gibt dem Stift einen größeren Kreis, also schwingt das ferne Ende der Stange in einem größeren Bogen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet die Stange auch in einer zweiten Stellung mit gestrichelten Linien; das Modell zeigt das durch Bewegung. Der Sockel, die Pfosten, der Stift, der die Führung hält, die Größen und die drei Kurbelarme sind erfunden. In der Zeichnung ist das Rad nur ein Ständer neben der Führung, also bleibt es hier in Ruhe.",
  values: {},
  text: "Kreisbewegung in hin und her gehende Bewegung durch eine Kurbel und eine schwingende Stange."
});
