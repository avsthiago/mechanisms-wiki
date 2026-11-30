M507.tr(139, {
  title: "Gleitende Innenzahnstange",
  lede: "Ein kleines Zahnrad dreht sich gleichmäßig in eine Richtung, doch der Rahmen darum gleitet nach rechts und dann zurück nach links. Das Rad läuft an der unteren Zahnreihe entlang, um das Ende des Zahnrings herum und an der oberen Reihe zurück. So wird ein gleichmäßiges Drehen zu einem Hin und Her.",
  alt: "Ein hoher rechteckiger Rahmen auf zwei kleinen Rädern, mit einer Stange, die aus jeder Seite ragt. Darin hängt ein ovaler Ring mit Zähnen rund um seine Innenkante. Ein kleines Zahnrad sitzt in der Mitte des Rings und greift in die Zähne unten. Seine Welle führt zurück zu einer Platte.",
  parts: {
    pinion: { name: "Ritzel", note: "Das kleine Zahnrad, Ritzel genannt. Es dreht sich immer in dieselbe Richtung. Achte auf den roten Streifen, um seine Umdrehungen zu zählen." },
    ring: { name: "Zahnring", note: "Ein ovaler Ring mit Zähnen rund um die Innenseite. Er kann im Rahmen auf und ab gleiten, aber nicht seitwärts." },
    frame: { name: "Rahmen", note: "Der Kasten, der den Ring hält. Er rollt auf zwei Rädern, und eine Stange aus jeder Seite hält ihn auf einer geraden Linie. Dieses Teil geht hin und her." }
  },
  controls: { dir: { label: "Ritzel dreht sich", options: { cw: "Im Uhrzeigersinn", ccw: "Gegen den Uhrzeigersinn" } } },
  readouts: { turns: "Ritzel", pos: "Rahmen", slide: "Ring" },
  how: [
    "Das kleine Zahnrad, Ritzel genannt, dreht sich gleichmäßig. Das Ritzel bleibt an einer Stelle. Es greift in die Zähne unten am Ring. Die Unterseite eines Rads im Uhrzeigersinn bewegt sich nach links, also schiebt es den Ring und den Rahmen nach links.",
    "Am Ende des Rings rollt das Ritzel um das gebogene Ende. Der Ring gleitet im Rahmen nach oben, und das Ritzel kommt an die obere Reihe. Die Oberseite eines Rads im Uhrzeigersinn bewegt sich nach rechts, jetzt geht der Rahmen also nach rechts. Das Ritzel ändert nie die Richtung, aber der Rahmen geht hinaus und kommt zurück.",
    "Probiere Im Uhrzeigersinn aus, dann Gegen den Uhrzeigersinn. Sieh, in welche Richtung sich der Rahmen bewegt, solange das Ritzel an der unteren Reihe ist."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Platte dahinter, der Sockel, die Pfosten, die Maße und die Zähnezahl sind erfunden. Brown zeichnet auch zwei kleine Hebel und eine Stange quer über der Oberseite des Rahmens. Sie sind weggelassen, weil hier allein die Zähne den Ring auf und ab führen. Der Rahmen ist höher als in der Zeichnung, damit der Ring Platz zum Gleiten hat. Die Zähne um die gebogenen Enden sind gleichmäßig entlang der Schleife verteilt, sie greifen also gut, sind aber keine exakten Zahnradzähne.",
  values: { " turns": " Umdrehungen" },
  text: "Die Innenzahnstange, vom rechteckigen Rahmen getragen, kann in diesem ein Stück auf und ab gleiten, sodass das Ritzel mit beiden Seiten der Zahnstange kämmen kann. Die stetige Kreisbewegung des Ritzels erzeugt so eine hin und her gehende geradlinige Bewegung des rechteckigen Rahmens."
});
