M507.tr(317, {
  title: "Pendel mit Verbundstab",
  lede: "Das Pendelgewicht dieser Uhr trägt einen gebogenen Stab mit einem kleinen Gewicht an jedem Ende. Wird es warm, wird die Stange länger und das Pendelgewicht sinkt. Der Stab aber biegt sich nach oben und hebt die Gewichte, und das gleicht das Sinken aus.",
  alt: "Das untere Ende eines Pendels. Ein hohes, gerundetes Pendelgewicht hängt an der Stange. Quer über seiner Oberseite liegt ein langer, dünner Stab, an beiden Enden nach oben gebogen, mit einem kleinen eckigen Gewicht nahe jedem Ende. Unter dem Pendelgewicht ist eine Mutter aufgeschraubt. Eine rote Linie läuft um das Pendelgewicht.",
  parts: {
    rod: { name: "Pendelstange", note: "Eine lange Stahlstange, an einer kurzen Feder aufgehängt. Bei Wärme wird sie etwas länger, und das senkt alles, was an ihr hängt." },
    bob: { name: "Pendelgewicht", note: "Das Hauptgewicht des Pendels. Die Mutter darunter wird nach oben oder unten geschraubt, um die Uhr einzustellen." },
    bar: { name: "Zweimetallstab", note: "Ein Messingstreifen mit einem Stahlstreifen darauf. Messing dehnt sich bei Wärme stärker aus als Stahl, darum biegt sich der Stab nach oben." },
    weights: { name: "Kleine Gewichte", note: "Zwei Gewichte, nahe den Enden des Stabs festgeklemmt. Sie gehen auf und ab, wenn sich der Stab biegt." },
    mark: { name: "Mittelmarke", note: "Kein echtes Teil. Die rote Linie zeigt die Mitte des Schwingens an. Achte darauf, wie sie auf gleicher Höhe mit der dunklen Linie auf dem Brett bleibt." }
  },
  controls: { temp: { label: "Temperatur" } },
  readouts: { rod: "Stange länger", w: "Gewichte höher", plain: "Einfaches Gewicht" },
  how: [
    "Ändere die Temperatur und achte auf den Stab. Bei Wärme wird die Stange länger, und das Pendelgewicht sinkt. Gleichzeitig krümmt sich der Stab an seinen Enden nach oben und hebt die zwei kleinen Gewichte. Die rote Linie bleibt auf gleicher Höhe mit der dunklen Linie auf dem Brett.",
    "Der Stab ist unten aus Messing und oben aus Stahl, der Länge nach fest verbunden. Messing dehnt sich bei Wärme stärker aus als Stahl. Die Unterseite wird länger als die Oberseite, darum muss sich der Stab nach oben biegen. Die Gewichte sind klein, darum müssen sie etwa fünfmal so weit steigen, wie das Pendelgewicht sinkt, damit die Mitte des ganzen Gewichts an einer Stelle bleibt.",
    "Ein Pendel hält die Zeit durch seine Länge, darum geht dieses bei Wärme und Kälte gleich. Die wirklichen Änderungen sind viel zu klein, um sie zu sehen, und das Modell macht sie viel größer. Probiere 5 °C aus, dann 35 °C, und achte auf die Gewichte."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die nur das Pendelgewicht-Ende des Pendels zeigt. Die Stange darüber, ihre Feder, die Halterung und das Rückbrett sind erfunden, und die Stange ist viel kürzer gezeichnet als eine echte. Die Gewichte gelten als ein Viertel so schwer wie das Pendelgewicht. Die Biegung und die Längenänderungen sind weit größer gemacht als die echten, damit man sie sieht. Die Anzeigen sind für eine Stahlstange von etwa einem Meter Länge berechnet.",
  values: { " s a day": " s pro Tag" },
  text: "Kompensationspendel mit Verbundstab. C ist ein Verbundstab aus Messing und Eisen oder Stahl, zusammengelötet, mit dem Messing nach unten. Da sich Messing stärker ausdehnt als Eisen, biegt sich der Stab bei steigender Wärme nach oben und trägt die Gewichte, W, W, mit hinauf; dadurch hebt sich der Schwerpunkt des Gesamtgewichts, M, W, und hebt den Schwingungsmittelpunkt gerade so weit, wie die Verlängerung der Pendelstange ihn senken würde."
});
