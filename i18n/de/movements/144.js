M507.tr(144, {
  title: "Scherengitter",
  lede: "Metallstreifen kreuzen sich wie eine Schere und sind durch Stifte verbunden. Wird das rechte Ende ein wenig hinein- und hinausgeschoben, bewegt sich das linke Ende viel weiter hinein und hinaus. Greifer-Spielzeug und alte Pumpen nutzten das, um mit einem kleinen Stoß weit zu reichen.",
  alt: "Ein Zickzack aus gekreuzten Stangen, durch Stifte verbunden, mit einem Ring an jedem Ende und einer Stange, die aus jedem Ring kommt. Ein Block steht unter der Kreuzung nahe dem rechten Ende und hält sie fest.",
  parts: {
    input: { name: "Antriebsstange", note: "Die Stange, die du schiebst und ziehst. Sie bewegt sich nur ein kurzes Stück." },
    link: { name: "Gekreuzte Stangen", note: "Gleiche Stangen, in der Mitte und an den Enden verbunden. Sie öffnen und schließen sich wie eine Schere." },
    pin: { name: "Stifte", note: "Jeder Stift ist ein Gelenk. Achte auf die Stifte oben und unten. Sie gehen auseinander und zusammen, wenn sich die Stangen öffnen und schließen." },
    output: { name: "Abtriebsstange", note: "Die Stange am fernen Ende des Zickzacks. Sie bewegt sich viel weiter als die rechte Stange." }
  },
  controls: { n: { label: "Kreuzungen" } },
  readouts: { i: "Rechte Stange", o: "Linke Stange" },
  how: [
    "Jede Stange ist gleich lang. Wo sich zwei Stangen kreuzen, verbindet sie ein Stift in der Mitte. Der Block hält die Kreuzung nahe dem rechten Ende fest. Die zwei Stangen können sich nur von ihm weg oder auf ihn zu bewegen.",
    "Bewegt sich die rechte Stange ein wenig hinaus, wird jeder Rhombus im Zickzack ein wenig breiter. Alle Verbreiterungen zählen entlang der ganzen Kette zusammen. Zwischen der linken Stange und dem Block liegen mehr Rhomben, also bewegt sie sich weiter.",
    "Probiere 3 Kreuzungen aus, dann 5, dann 7. Vergleiche die beiden Anzeigen. Die linke Stange bewegt sich drei-, fünf- oder siebenmal so weit wie die rechte."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Block, sein Sockel, die zwei Lagen von Stangen, die Stangenlängen und alle Maße sind erfunden. Brown zeigt vier Rhomben. Die unterschiedlichen Zahlen von Kreuzungen wurden zum Vergleich ergänzt.",
  text: "Ein System gekreuzter Hebel, \"Lazy Tongs\" (Scherengitter) genannt. Eine kurze wechselnde geradlinige Bewegung der Stange rechts erzeugt eine ähnliche, aber viel größere Bewegung der Stange links. Es wird häufig in Kinderspielzeug verwendet. In Frankreich wurde es bei einer Maschine zum Heben gesunkener Schiffe angewandt; auch bei Schiffspumpen, vor dreiviertel Jahrhundert."
});
