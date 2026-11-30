M507.tr(136, {
  title: "Gezahntes Kurvenrad",
  lede: "Ein Rad hat einen Ring von Zähnen in seine flache Seite geschnitten. Eine Stange, von einer Feder gegen die Zähne gedrückt, wird von jedem Zahn hinausgeschoben und zwischen ihnen zurückgezogen. Das Rad dreht sich, und die Stange geht auf einer geraden Linie hinein und heraus.",
  alt: "Ein rundes Rad auf einer waagerechten Welle, von einem aufrechten Lager links gehalten. Seine rechte Seite hat einen Ring spitzer Zähne. Eine Stange von einer Wand rechts drückt auf die Zähne. Eine Schraubenfeder windet sich um die Stange, zwischen einem Bund und der Wand.",
  parts: {
    wheel: { name: "Kurvenrad", note: "Ein rundes Rad auf einer Welle. Ein Ring von Zähnen ist in seine flache Seite geschnitten. Die Zähne schieben die Stange, während sich das Rad dreht." },
    rod: { name: "Stange", note: "Gleitet durch ein Loch in der Wand hin und her. Ihr flaches Ende liegt auf den Zähnen." },
    spring: { name: "Feder", note: "Eine Spirale um die Stange. Sie drückt die Stange zurück gegen die Zähne, sodass sie sie nie verlässt." },
    mark: { name: "Markierring", note: "Ein Ring am fernen Ende der Stange. Achte darauf, wie er sich bei jedem Zahn hinaus und zurück bewegt." }
  },
  controls: { shape: { label: "Zahnform", options: { tri: "Spitz", round: "Rund", saw: "Sägezahn" } } },
  readouts: { w: "Rad", x: "Stange heraus", n: "Hübe" },
  how: [
    "Das Rad dreht sich auf seiner Welle. Das flache Ende der Stange liegt auf dem Zahnring. Kommt ein Zahn heran, schiebt seine Schräge die Stange nach rechts. Dann geht der Zahn weiter, und die Feder drückt die Stange zurück nach links.",
    "Die Stange geht für jeden Zahn, der an ihr vorbeikommt, einmal hinaus und zurück. Das Rad hat viele Zähne, die Stange macht also in jeder Umdrehung viele kurze Hübe. Ihre Stellung ist einfach die Höhe des Zahns unter ihrem Ende.",
    "Die Form der Zähne bestimmt, wie sich die Stange bewegt. Probiere Spitz aus, dann Rund, dann Sägezahn. Beim Sägezahn wird die Stange langsam hinausgeschoben und fällt dann schnell zurück."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet das Rad von der Seite, die Zähne zeigen sich also als Zickzackkante. Hier sind sie in die flache Seite des Rads geschnitten. Die Zahl und Höhe der Zähne, das Lager und der Sockel, die Wand mit ihrem Loch, der Bund an der Stange und der Markierring sind erfunden. Brown sagt nicht, was die Stange auf die Zähne drückt, er zeichnet eine Feder, wie hier. Die anderen Zahnformen wurden zum Vergleich ergänzt.",
  text: "Ein Kurvenrad, von dem eine Seitenansicht gezeigt ist, hat seinen Rand zu Zähnen geformt oder in jeder gewünschten Profilform ausgeführt. Die Stange rechts wird ständig gegen die Zähne oder die Kante des Rands gedrückt. Beim Drehen des Rads erhält die Stange eine wechselnde geradlinige Bewegung. Die Art dieser Bewegung lässt sich ändern, indem man die Form der Zähne oder das Profil der Kante des Radrands verändert."
});
