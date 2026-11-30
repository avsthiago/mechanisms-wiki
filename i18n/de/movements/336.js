M507.tr(336, {
  title: "Geradführung für Schiffsmaschinen mit Schwingwelle",
  lede: "Bei einer Seitenhebelmaschine wippt ein langer Hebel tief unten, und eine Seitenstange verbindet sein Ende mit dem oberen Ende der Kolbenstange. Das Hebelende schwingt auf einer Kurve, aber die Kolbenstange muss sich gerade bewegen. Hier hängen die Stangen, die sie gerade halten, an kurzen Armen einer Schwingwelle über dem Zylinder.",
  alt: "Ein langer Hebel wippt auf einer Welle unten links. Eine Seitenstange steigt von seinem Ende zum Kreuzkopf oben auf der Kolbenstange, die aus einem durchsichtigen Zylinder kommt. Eine senkrechte Stange steht auf dem Hebel; ihr oberes Ende wird von einem kurzen Arm auf einer Welle in einem festen Lager gehalten, und eine schräge Stange verbindet sie mit dem Kreuzkopf.",
  parts: {
    lever: { name: "Seitenhebel", note: "Ein langer Hebel, der tief unten auf einer Welle wippt. Sein fernes Ende schwingt auf einer Kurve." },
    side: { name: "Seitenstange", note: "Verbindet das Hebelende mit dem Kreuzkopf oben auf der Kolbenstange. Sie überträgt den Schub zwischen Kolben und Hebel." },
    links: { name: "Parallelstangen", note: "Eine senkrechte Stange steht auf dem Hebel, und eine schräge Stange verbindet ihr oberes Ende mit dem Kreuzkopf. Mit der Seitenstange und dem Hebel bilden sie ein Viereck, dessen gegenüberliegende Seiten parallel bleiben." },
    radius: { name: "Schwingwelle und Arm", note: "Ein kurzer Arm, fest auf einer Welle, die in einem festen Lager schwingt. Er hält das obere Ende der senkrechten Stange auf einer kurzen Kurve." },
    rod: { name: "Kolbenstange", note: "Trägt oben ein Querstück, den Kreuzkopf. Achte darauf, wie ihre rote Spur gerade bleibt." }
  },
  controls: { swing: { label: "Hebelausschlag", presets: { 4: "Kurz", 10: "Üblich", 13: "Lang" } } },
  readouts: { lever: "Hebel", off: "Abweichung", worst: "Größte" },
  closed: "Zylinder",
  how: [
    "Schau auf das Ende des Hebels. Es schwingt auf einem Stück Kreis, und seine graue Spur ist gebogen. Der Kreuzkopf auf der Kolbenstange hängt über die Seitenstange an diesem Ende, und doch ist seine rote Spur eine gerade Linie.",
    "Die senkrechte Stange wird an ihrem Fuß vom Hebel bewegt, dessen Kurve sich in die eine Richtung biegt. Ihr oberes Ende wird vom kurzen Arm gehalten, dessen Kurve sich in die andere Richtung biegt. Ein Punkt weit unten an der senkrechten Stange bewegt sich fast gerade. Das Viereck aus Stangen gibt die Bewegung dieses Punktes an den Kreuzkopf weiter, nur größer.",
    "Die Anzeige Abweichung zeigt in Millimetern, wie weit die Stange zur Seite abweicht. Ein kurzer Arm macht eine enge Kurve, deshalb wächst der Fehler bei langem Ausschlag schnell. Probiere einen kurzen Ausschlag aus, dann einen langen, und vergleiche den größten Fehler. Wähle Geschlossen, um den Zylinder und den Schieberkasten so zu sehen, wie sie von außen aussehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt einen Hebel und einen Satz Stangen; eine echte Maschine hat ein Paar, je eines auf jeder Seite des Zylinders, mit den Armen an den beiden Enden derselben Schwingwelle. Das schwere Gestell oben links in der Zeichnung ist weggelassen. Der Pfeiler für die Schwingwelle steht auf dem Schieberkasten neben dem Zylinder. Das Wellenlager, der Ständer unter dem Zylinder und der Boden wurden hinzugefügt. Die Schwingwelle wurde ein wenig nach rechts von der Stelle verschoben, wo Brown sie gezeichnet hat, was den Arm etwas länger macht, sodass die Linie gerader wird. Die Zeichnung zeigt den Hebel am unteren Ende seines Ausschlags. Er wird gleichmäßig gewippt, so wie die Kurbel der Maschine ihn wippen würde.",
  text: "Eine Anordnung der Geradführung für Seitenhebel-Schiffsmaschinen. Die Parallelstangen, die mit den Seitenstangen der Balanciers oder Seitenhebel verbunden sind, sind auch mit kurzen Radiusarmen auf einer in festen Lagern laufenden Schwingwelle verbunden."
});
