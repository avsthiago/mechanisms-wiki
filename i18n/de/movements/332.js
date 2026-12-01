M507.tr(332, {
  title: "Geradführung an der Seitenhebelmaschine",
  lede: "Bei einer Seitenhebelmaschine wippt ein langer Hebel tief unten neben dem Zylinder. Eine Seitenstange verbindet sein Ende mit dem oberen Ende der Kolbenstange. Das Hebelende schwingt auf einer Kurve, aber die Kolbenstange muss sich geradeaus bewegen. Ein paar leichte Stangen halten sie gerade.",
  alt: "Ein langer Hebel wippt auf einer Welle unten links. Eine Seitenstange steigt von seinem Ende zu einem Kreuzkopf oben auf der Kolbenstange, die aus einem durchsichtigen Zylinder kommt. Eine senkrechte Stange steht auf dem Hebel, ein kurzer Stab verbindet ihr oberes Ende mit dem Kreuzkopf, und eine Lenkerstange hält ihre Mitte an einem festen Bolzen rechts.",
  parts: {
    lever: { name: "Seitenhebel", note: "Ein langer Hebel, der tief unten auf einer Welle wippt. Sein fernes Ende schwingt auf einer Kurve." },
    side: { name: "Seitenstange", note: "Verbindet das Hebelende mit dem Kreuzkopf oben auf der Kolbenstange. Sie überträgt den Schub zwischen Kolben und Hebel." },
    links: { name: "Parallelstangen", note: "Eine senkrechte Stange steht auf dem Hebel, und ein Stab verbindet ihr oberes Ende mit dem Kreuzkopf. Mit der Seitenstange und dem Hebel bilden sie ein Viereck, dessen gegenüberliegende Seiten parallel bleiben." },
    radius: { name: "Lenkerstange", note: "Schwingt an einem festen Bolzen und hält die Mitte der senkrechten Stange, damit dieser Punkt der Kurve des Hebels nicht folgen kann." },
    rod: { name: "Kolbenstange", note: "Trägt oben ein Querstück, den Kreuzkopf. Achte darauf, wie ihre rote Spur gerade bleibt." }
  },
  controls: { swing: { label: "Hebelausschlag", presets: { 6: "Kurz", 12: "Üblich", 18: "Lang" } } },
  readouts: { lever: "Hebel", off: "Abweichung", worst: "Größte" },
  closed: "Zylinder",
  how: [
    "Schau auf das Ende des Hebels. Es schwingt auf einem Stück Kreis, und seine graue Spur ist gebogen. Der Kreuzkopf oben auf der Kolbenstange hängt über die Seitenstange an diesem Ende, und doch ist seine rote Spur eine gerade Linie.",
    "Die senkrechte Stange wird an ihrem Fuß vom Hebel bewegt, dessen Kurve sich in die eine Richtung biegt. Nahe ihrer Mitte wird sie von der Lenkerstange gehalten, deren Kurve sich in die andere Richtung biegt. Ein Punkt zwischen beiden bewegt sich fast gerade. Das Viereck aus Stangen gibt die Bewegung dieses Punktes an den Kreuzkopf weiter, nur größer.",
    "Die Anzeige Abweichung zeigt in Millimetern, wie weit die Stange zur Seite abweicht. Sie bleibt winzig. Probiere einen kurzen Ausschlag aus, dann einen langen, und achte darauf, wie der größte Fehler wächst. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt einen Hebel und einen Satz Stangen; eine echte Maschine hat ein Paar, je eines auf jeder Seite des Zylinders. Das Wellenlager, der Pfosten für den festen Bolzen, der Ständer unter dem Zylinder und der Boden wurden hinzugefügt. Der Zylinder ist etwas tiefer gemacht als gezeichnet, damit der Kolben Platz hat. Der feste Bolzen wurde ein wenig von der Stelle verschoben, wo Brown ihn gezeichnet hat, damit die Linie so gerade wie möglich wird. Der Hebel wird gleichmäßig gewippt, so wie die Kurbel der Maschine ihn wippen würde.",
  text: "Eine Geradführung für die Kolbenstange von Seitenhebel-Schiffsmaschinen. F, C ist die Lenkerstange und E der Kreuzkopf, an dem die Parallelstange E, D befestigt ist."
});
