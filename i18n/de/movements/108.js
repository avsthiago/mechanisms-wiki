M507.tr(108, {
  title: "Zylinder mit gekreuzten Nuten",
  lede: "Ein Zylinder hat zwei Nuten, die sich in entgegengesetzten Richtungen um ihn winden und sich deshalb kreuzen. Ein kleiner Zeiger läuft in der Nut und gleitet an einer Stange auf und ab. Der Zylinder dreht sich immer nur in eine Richtung, und doch geht der Zeiger nach oben und kommt dann mit gleicher Geschwindigkeit wieder nach unten.",
  alt: "Ein senkrechter Zylinder zwischen einer oberen und einer unteren Platte, mit dunklen Nuten, die sich in einem Rautenmuster über seine Fläche kreuzen. Ein Zahnrad sitzt darunter. Eine Stange links trägt einen gleitenden Block mit einem Arm, der in einem roten Zeiger endet, der den Zylinder berührt.",
  parts: {
    cyl: { name: "Zylinder mit Nuten", note: "Das treibende Teil. Seine dunklen Nuten winden sich in beide Richtungen um ihn und treffen an den Enden zusammen, sodass sie eine lange geschlossene Bahn bilden. Das Zahnrad darunter dreht ihn." },
    shoe: { name: "Zeiger", note: "Ein spitzer Schuh, der in der Nut läuft. Achte darauf: Er wird erst in die eine Richtung nach oben geschoben, dann in die andere nach unten. Er ist lang genug, dass er an der Kreuzung der Nuten nicht falsch abbiegt." },
    carriage: { name: "Gleitender Block", note: "Ein Block, der an der senkrechten Stange gleitet und den Zeiger trägt. Er kann sich nur gerade auf und ab bewegen." }
  },
  controls: { turns: { label: "Nuten", options: { "2": "Weit auseinander", "3": "Mittel", "4": "Dicht beieinander" } } },
  readouts: { t: "Zylinder", s: "Zeiger" },
  how: [
    "Achte auf den roten Zeiger. Er sitzt in einer Nut im Zylinder, und der Block, an dem er befestigt ist, kann nur an der Stange auf und ab gleiten. Wenn sich der Zylinder dreht, schiebt die Nut den Zeiger weiter.",
    "Eine Nut windet sich wie ein Schraubengewinde um den Zylinder nach oben. Wenn sie das Ende erreicht, biegt sie um und windet sich in die andere Richtung zurück. So wird der Zeiger mit gleicher, gleichmäßiger Geschwindigkeit nach oben getragen und dann wieder nach unten. Wo sich die beiden Nuten kreuzen, geht der Zeiger geradeaus weiter.",
    "Der Zylinder ändert nie seine Richtung. Probiere Weit auseinander aus, dann Dicht beieinander. Dicht liegende Nuten brauchen für jeden Weg mehr Umdrehungen, deshalb bewegt sich der Zeiger langsamer."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Gestell, die Stange, der gleitende Block, das Zahnrad und alle Maße sind erfunden. Brown zeigt geschnittene Nuten. Hier sind sie als dunkle erhabene Bänder gezeichnet, auf denen der Zeiger ruht. Die Nuten haben an den Enden abgerundete Ecken, damit der Zeiger sanft umkehrt. Die Wahl des Abstands der Nuten wurde hinzugefügt.",
  values: { " turns": " Umdrehungen" },
  text: "Gleichförmige hin- und hergehende geradlinige Bewegung aus gleichförmiger Drehbewegung eines Zylinders, in den gegenläufige Gewinde oder Nuten geschnitten sind, die sich notwendigerweise bei jeder Umdrehung zweimal kreuzen. Eine in die Nut eingesetzte Spitze wird den Zylinder von einem Ende zum anderen durchlaufen."
});
