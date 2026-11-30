M507.tr(105, {
  title: "Spindelpresse",
  lede: "Eine große Schraube dreht sich in einer festen Mutter und gleitet dabei nach unten. Sie trägt einen schweren Block, den Stößel, der auf einen Metallrohling drückt und ihn zusammenpresst. Solche Pressen prägen Münzen und Medaillen.",
  alt: "Ein kräftiges Gestell in Form eines C steht auf einem Sockel. Eine dicke Schraube läuft durch einen Ring in seinem oberen Arm nach unten. Quer über der Schraube ist eine lange Stange mit je einer Kugel an den Enden befestigt, und ein runder Block hängt an ihrem Fuß über einer flachen Scheibe.",
  parts: {
    bar: { name: "Stange und Kugeln", note: "Die Stange ist der Griff. Die schweren Kugeln an ihren Enden halten sie im Schwung, wenn sie einmal läuft, sodass sie kräftig drückt." },
    screw: { name: "Schraube", note: "Eine dicke Schraube mit einem Spiralgewinde. Sie läuft durch eine feste Mutter im Gestell, deshalb bewegt sie sich bei jeder Umdrehung einen Gewindeschritt nach unten." },
    ram: { name: "Stößel", note: "Ein schwerer runder Block am Fuß der Schraube. Achte darauf, wie er gerade nach unten gleitet und den Rohling zusammenpresst." },
    die: { name: "Bett und Rohling", note: "Der flache Block, der sich nicht bewegt, und die Metallscheibe, die darauf liegt. Der Stößel drückt den Rohling gegen das Bett." }
  },
  controls: { pitch: { label: "Gewinde", options: { f: "Fein", c: "Grob" } } },
  readouts: { t: "Schraube", h: "Höhe des Stößels" },
  how: [
    "Schieb die Stange herum. Die Schraube dreht sich mit. Ihr Gewinde läuft in einer im Gestell befestigten Mutter, deshalb kann sich die Schraube nicht einfach drehen. Sie muss die Mutter hinunterwandern, einen Gewindeschritt bei jeder Umdrehung.",
    "Der Stößel sitzt am Fuß der Schraube, deshalb geht er gerade nach unten, ohne sich zu drehen. Er setzt auf dem Rohling auf und presst ihn zusammen. Dann wird die Stange zurückgeschwungen, und die Schraube hebt den Stößel wieder hoch. Die Stange ist lang, deshalb gibt ein kleiner Schub an den Kugeln einen sehr großen Druck auf den Rohling.",
    "Der Stößel geht immer gleich weit nach unten. Probiere Fein aus, dann Grob. Zähle jedes Mal die Umdrehungen, die die Schraube braucht, und sieh dir an, wie weit das Gewinde auseinanderliegt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Gestell, der Sockel, das Bett und der Rohling, die Maße und der Gewindeabstand sind erfunden. Brown zeichnet die Stange hin und her schwingend. Hier dreht sie sich herum und zurück, damit man die Umdrehungen zählen kann. Das grobe Gewinde hat zwei Gewindegänge nebeneinander. Eine Führung im Gestell wurde hinzugefügt, damit der Stößel aufrecht bleibt.",
  values: { " turns": " Umdrehungen" },
  text: "Spindelpresse zum Prägen. Geradlinige Bewegung aus kreisförmiger Bewegung."
});
