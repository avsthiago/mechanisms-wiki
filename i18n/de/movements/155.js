M507.tr(155, {
  title: "Sperrklinke am Winkelhebel",
  lede: "Eine Stange bewegt sich auf und ab, und ein Sperrrad dreht sich in kleinen Schritten. Ein Hebel mit einer Ecke, der Winkelhebel, schwingt hin und her und trägt eine Sperrklinke, die die Zähne weiterschiebt. Setz die Sperrklinke auf die andere Seite, und das Rad dreht sich in die andere Richtung.",
  alt: "Ein großes Sperrrad mit eckigen Zähnen. Ein Winkelhebel dreht sich um die Mitte des Rads. Eine Stange kommt von oben zum Ende seines rechten Arms. Eine Sperrklinke hängt am oberen Arm und ruht in einer Lücke zwischen zwei Zähnen.",
  parts: {
    rod: { name: "Kurbel und Pleuel", note: "Eine kleine Kurbel oben bewegt die Stange auf und ab. Die Stange lässt den Winkelhebel schwingen." },
    lever: { name: "Winkelhebel", note: "Ein Hebel mit einer Ecke, der sich lose auf der Welle des Rads dreht. Die Stange zieht an einem Arm, und der andere Arm trägt die Sperrklinke." },
    cog: { name: "Sperrrad", note: "Das Rad, das gedreht wird. Seine Zähne sind auf beiden Seiten gleich. Achte auf die rote Markierung, um zu sehen, in welche Richtung es läuft." },
    click: { name: "Sperrklinke", note: "Ein kleiner Arm, der am Hebel hängt. Bei einem Schwung schiebt sie einen Zahn, beim anderen rutscht sie über die Zähne." }
  },
  controls: { dir: { label: "Sperrklinke auf der", options: { fwd: "rechten Seite", back: "linken Seite" } } },
  readouts: { rod: "Stange", cog: "Rad" },
  speed: { label: "Drehzahl der Kurbel", unit: " U/min" },
  how: [
    "Die Kurbel oben bewegt die Stange auf und ab. Die Stange zieht am Ende des Winkelhebels, also schwingt der Hebel ein kurzes Stück zur einen Seite und dann zurück. Die Sperrklinke hängt am anderen Arm des Hebels und schwingt mit.",
    "Bei einem Schwung fasst die Sperrklinke die Seite eines Zahns und schiebt das Rad weiter. Beim anderen Schwung gleitet sie an der anderen Seite des Zahns hinauf und fällt in die nächste Lücke. Das Rad steht dabei still, also bewegt es sich in Schritten.",
    "Um das Rad in die andere Richtung zu drehen, setz die Sperrklinke auf die andere Seite. Dann fasst sie die andere Seite der Zähne. Probiere „rechten Seite“ aus, dann „linken Seite“, und achte auf die rote Markierung. Hobelmaschinen nutzen das, um das Werkstück Stück für Stück vorzuschieben."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die Stange oben abgeschnitten, also wurde eine kleine Kurbel ergänzt, die sie bewegt. Die Platte, der Sockel, die Stifte, die Maße und die Zahl der Zähne sind erfunden. Auch die Form der Sperrklinke ist erfunden: eine kurze Stange mit einem Finger, der auf die Mitte des Rads zeigt. Die Seite des Fingers, die zum Stift zeigt, ist schräg, damit er über die Zähne gleiten kann. Wenn die Sperrklinke auf die andere Seite gesetzt wird, wartet die Maschine.",
  values: { " tooth": " Zahn", " teeth": " Zähne" },
  text: "Hin- und hergehende geradlinige Bewegung wird in ruckweise Kreisbewegung umgewandelt, mit Hilfe der Sperrklinke, die am Kniehebel befestigt ist und in das Zahnrad eingreift. Das Rad erhält Bewegung in jeder der beiden Richtungen, je nach der Seite, auf der die Sperrklinke arbeitet. Dies wird verwendet, um Hobelmaschinen und anderen Werkzeugen die Vorschubbewegung zu geben."
});
