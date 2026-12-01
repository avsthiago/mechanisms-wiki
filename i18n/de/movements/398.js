M507.tr(398, {
  title: "Rad mit Kurvenantrieb und Stillstand",
  lede: "Eine Scheibe mit einer dreilappigen Nut dreht sich gleichmäßig. Ein Stift in der Nut schiebt einen Rahmen hinein und hinaus, und eine Stange vom Rahmen dreht ein Rad. Das Rad dreht sich in Schritten und steht bei jeder Umdrehung zweimal still.",
  alt: "Links eine runde Scheibe mit einer Nut in der Form eines dreiblättrigen Kleeblatts. Ein Stift am Ende einer Stange läuft in der Nut. Die Stange ist an einem kleinen Gleitrahmen mit einer Spule in der Mitte befestigt. Vom Rahmen läuft eine lange Stange nach rechts zu einer kurzen Kurbel an einem großen Rad.",
  parts: {
    cam: { name: "Kurvenscheibe", note: "Eine Scheibe, die sich gleichmäßig dreht. In ihre Fläche ist eine Nut mit drei Lappen geschnitten." },
    slide: { name: "Gleitrahmen", note: "Sein Stift läuft in der Nut. Er kann nur nach links und rechts gleiten, zwischen den zwei festen Schienen." },
    rod: { name: "Pleuel und Kurbel", note: "Das lange Pleuel verbindet den Rahmen mit einer kurzen Kurbel am Rad." },
    wheel: { name: "Rad", note: "Wird von der Kurbel gedreht. Achte auf die rote Speiche: Sie bleibt stehen und bewegt sich dann weiter." }
  },
  controls: { dw: { label: "Stillstände in der Nut", options: { short: "Kurz", long: "Lang" } } },
  readouts: { w: "Rad", n: "Umdrehungen" },
  speed: { label: "Drehzahl der Kurvenscheibe" },
  how: [
    "Die Kurvenscheibe dreht sich gleichmäßig. Ihr Stift kann die Nut nicht verlassen, und der Rahmen kann nur seitwärts gleiten. Ändert sich der Abstand der Nut von der Mitte, wird der Rahmen also hinausgeschoben und hereingezogen. Das Pleuel gibt das an die Kurbel am Rad weiter.",
    "Jeder Lappen der Nut schiebt den Rahmen einmal hinaus und zurück, und das dreht die Kurbel einmal. Drei Lappen ergeben drei Umdrehungen des Rads bei jeder Umdrehung der Kurvenscheibe. Zwischen den Bewegungen verlaufen Teile der Nut im Kreis um die Mitte. Dort bleibt der Stift gleich weit außen, der Rahmen steht still, und das Rad auch.",
    "Probiere Kurz aus, dann Lang. Lang ergibt eine Nut mit längeren Kreisstücken, das Rad wartet also länger und bewegt sich dann schneller."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Schienen, die Rückplatte, die genaue Form der Nut und alle Größen sind erfunden. Brown sagt nicht, wo das Rad stehen bleibt. Hier bleibt es mit der Kurbel im rechten Winkel zum Pleuel stehen, es hält also nie an einem Totpunkt. Die Spule im Rahmen ist gezeichnet, wie Brown sie zeigt, tut hier aber nichts.",
  text: "Fortlaufende Kreisbewegung in aussetzende Kreisbewegung, wobei die Kurvenscheibe C der Antrieb ist."
});
