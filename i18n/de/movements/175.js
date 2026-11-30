M507.tr(175, {
  title: "Eine Umdrehung für jeden Hub",
  lede: "Der Kolben einer Maschine schiebt eine Stange hin und her. Jedes Schieben, hinein oder heraus, ist ein Hub. Dieses Gestänge dreht eine Welle genau einmal bei jedem Hub. Eine einfache Kurbel würde sie nur einmal bei jeweils zwei Hüben drehen.",
  alt: "Ein hoher Rahmen mit einem geschlitzten Turm rechts. Oben links dreht sich ein Kurbelarm, und ein schwach gepunkteter Kreis zeigt den Weg seines Stifts. Eine Stange läuft vom Stift nach unten zu einem Block, der rechts in einer Führung auf und ab gleitet. Hinter dem Rahmen verbinden ein großes und ein kleines Zahnrad mit einem roten Arm die beiden.",
  parts: {
    wheel: { name: "Große Kurbel", note: "Ein großes Zahnrad hinter dem Rahmen mit einem Arm davor. Der Stift am Arm läuft auf dem gepunkteten Kreis. Die Stange schiebt ihn. Sie dreht sich einmal bei jeweils zwei Hüben." },
    crank: { name: "Kleine Kurbel", note: "Ein kleines Zahnrad hinter dem Rahmen mit einem roten Arm auf der Rückseite. Es hat halb so viele Zähne, also dreht es sich doppelt so schnell. Achte auf den roten Arm. Er dreht sich einmal bei jedem Hub." },
    rod: { name: "Pleuel", note: "Eine flache Stange vom Stift an der großen Kurbel zum gleitenden Block. Sie schwingt ein wenig, wenn sich die Kurbel dreht." },
    block: { name: "Kolbenblock", note: "Der Block steht für das Ende der Kolbenstange. Er kann nur im Schlitz des hohen Turms auf und ab gleiten." }
  },
  controls: {},
  readouts: { st: "Hübe", cr: "Kurbel" },
  how: [
    "Der Block geht auf und ab. Die Stange dreht die große Kurbel. Zwei Zahnräder hinter dem Rahmen, ein großes und ein kleines, verbinden die große Kurbel mit der kleinen roten. Schau sie dir in der 3D-Ansicht an.",
    "Das große Zahnrad hat doppelt so viele Zähne wie das kleine, also läuft die kleine Kurbel zweimal herum, während sich die große einmal dreht. Die große Kurbel dreht sich einmal bei jeweils zwei Hüben. Die kleine rote Kurbel dreht sich also einmal bei jedem Hub.",
    "Achte auf die Anzeigen. Jedes Mal, wenn der Block oben oder unten ankommt, steigt die Zahl der Hübe um eins. Die Zahl der Kurbel steigt gleichzeitig um eins."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt eine Kurbel, einen gepunkteten Kreis, eine Stange und einen Schlitz. Er zeigt nicht, wie eine Umdrehung pro Hub erreicht wird. Die zwei Zahnräder hinter dem Rahmen, die die Umdrehungen verdoppeln, sind erfunden. Ebenso die kleine rote Kurbel, der Sockel, die Fensterplatte und alle Maße. Der Schlitz ist wie gezeichnet in den Turm geschnitten. Die Stange ist länger und der Schlitz näher, als gezeichnet, damit die Stange den Stift auf dem ganzen Weg herum erreichen kann.",
  values: { " stroke": " Hub", " strokes": " Hübe", " turns": " Umdrehungen" },
  text: "Ein Mittel, der Kurbel einer Maschine bei jedem Hub des Kolbens eine ganze Umdrehung zu geben."
});
