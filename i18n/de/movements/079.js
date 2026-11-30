M507.tr(79, {
  title: "Zwei Sperrklinken an Schwingarmen",
  lede: "Eine Stange gleitet hin und her, und ein gezahntes Rad dreht sich in eine Richtung, ohne lange stillzustehen. Zwei Arme teilen sich die Arbeit. Einer schiebt das Rad, während der andere zurückgeht, um neu zu greifen.",
  alt: "Ein großes Rad mit einem Kranz schräger Zähne auf seiner Vorderseite. Zwei Arme schwingen auf der Welle des Rades, einer oben und einer unten. Jeder Arm trägt einen kleinen Finger, der auf den Zähnen ruht. Zwei Pleuel verbinden die Armenden mit einer Gleitstange rechts.",
  parts: {
    rod: { name: "Gleitstange", note: "Gleitet zwischen zwei Rollen nach links und rechts. Ihr Ende verbindet beide Pleuel." },
    wheel: { name: "Sperrrad", note: "Seine Zähne stehen von der Vorderseite ab, jeder eine Schräge mit steilem Rücken. Achte auf den roten Streifen: Er dreht sich immer nur in eine Richtung." },
    pawl: { name: "Sperrklinken", note: "Eine Sperrklinke ist ein kleiner Finger, der auf den Zähnen ruht. Er drückt in der einen Richtung gegen eine steile Fläche und gleitet in der anderen die Schrägen hinauf. Solange er schiebt, wird er rot." },
    arms: { name: "Schwingarme", note: "Zwei Arme, die lose auf der Welle des Rades schwingen. Jeder trägt nahe seinem Ende eine Sperrklinke." },
    links: { name: "Pleuel", note: "Verbinden die Stange mit den Armenden. Wenn sich die Stange nach rechts bewegt, ziehen sie die Arme zusammen. Wenn sie sich nach links bewegt, schieben sie sie auseinander." }
  },
  controls: { stroke: { label: "Weg der Stange", presets: { "12": "Winzig", "36": "Kurz", "80": "Lang" } } },
  speed: { label: "Geschwindigkeit der Stange", unit: " pro Minute" },
  readouts: { in: "Stange", out: "Rad" },
  how: [
    "Die Stange gleitet nach rechts. Beide Pleuel ziehen an den Armenden. Der obere Arm schwingt nach unten und der untere nach oben. Die obere Sperrklinke fasst eine steile Zahnfläche und schiebt das Rad herum. Die untere Sperrklinke gleitet die Schrägen zurück hinauf und klickt darüber.",
    "Dann gleitet die Stange nach links. Jetzt schwingen die Arme auseinander. Die untere Sperrklinke fasst einen Zahn und schiebt, und die obere gleitet zurück. Jede Sperrklinke schiebt also bei einem Hub und ruht beim anderen. Das Rad dreht sich die ganze Zeit in dieselbe Richtung, mit nur einer kurzen Pause, wenn die Stange umkehrt.",
    "Achte darauf, welche Sperrklinke rot wird. Probiere Winzig aus. Die Arme schwingen weniger als einen Zahn weit, also erreichen die Sperrklinken nie einen neuen Zahn, und das Rad bleibt stehen. Probiere dann Kurz und Lang aus und zähle die Zähne, die bei jedem Hub vorbeikommen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Rollen, die die Stange führen, die aufrechte Platte, der Ständer, die Form der Sperrklinken und die Zähnezahl sind erfunden. Ein echtes Rad würde zwischen den Stößen ein wenig weiterlaufen. Hier bleibt es sofort stehen.",
  values: { " turns": " Umdrehungen" },
  text: "Die geradlinig hin- und hergehende Bewegung der Stange B erzeugt eine nahezu stetige Drehbewegung des Rades A mit Sperrverzahnung durch die Sperrklinken, die an den Enden der schwingenden Radialarme C, C befestigt sind."
});
