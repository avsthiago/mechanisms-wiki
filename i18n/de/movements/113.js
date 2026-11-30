M507.tr(113, {
  title: "Zahnstange und Ritzel",
  lede: "Ein kleines Zahnrad, das Ritzel, dreht sich an einer geraden Stange mit Zähnen, der Zahnstange. Wenn sich das Zahnrad dreht, gleitet die Stange weiter. Wenn die Stange geschoben wird, dreht sich das Zahnrad. Es macht aus Drehung eine gerade Bewegung oder umgekehrt.",
  alt: "Ein langer flacher Tisch liegt auf zwei runden Walzen. Unter dem Tisch hängt eine kurze Stange mit Zähnen an der Unterkante. Ein Zahnrad darunter greift in diese Zähne und dreht sich auf einer kurzen Welle in einer senkrechten Platte.",
  parts: {
    pinion: { name: "Ritzel", note: "Das kleine Zahnrad, das sich dreht. Seine Zähne passen in die Lücken der Zahnstange. Achte auf den roten Streifen, um zu sehen, wie es sich erst in die eine Richtung dreht, dann zurück." },
    rack: { name: "Zahnstange und Tisch", note: "Eine Stange mit Zähnen an der Unterkante, unter einem flachen Tisch befestigt. Sie gleitet nach links und rechts. Achte auf den roten Block auf dem Tisch." },
    roller: { name: "Walzen", note: "Zwei runde Walzen tragen den Tisch. Sie bleiben an ihrem Platz und drehen sich, während der Tisch über sie gleitet." }
  },
  controls: { size: { label: "Größe des Ritzels", options: { small: "Klein", mid: "Mittel", large: "Groß" } } },
  readouts: { a: "Ritzel", x: "Tisch" },
  how: [
    "Das Zahnrad dreht sich in eine Richtung, und seine Zähne schieben die Zähne der Zahnstange. Die Zahnstange und der Tisch darüber gleiten zur Seite. Am Ende des Schwungs dreht sich das Zahnrad zurück, und der Tisch gleitet zurück.",
    "Das Zahnrad und die Zahnstange bewegen sich zusammen, Zahn für Zahn. Für jeden Zahn, der die Berührungsstelle passiert, rückt der Tisch einen Zahn weiter. Ein Zahnrad, das sich einmal dreht, lässt den Tisch also so weit gleiten, wie sein Umfang lang ist. Es funktioniert in beide Richtungen. Schieb den Tisch, und das Zahnrad dreht sich.",
    "Probiere Klein aus, dann Groß. Das Zahnrad schwingt jedes Mal gleich weit, aber achte darauf, wie weit der rote Block auf dem Tisch wandert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die Zahnstange auf einem Tisch, der auf zwei Walzen ruht, mit dem Zahnrad darunter. Die senkrechte Platte und der Sockel, die Art, wie das Zahnrad hin und her schwingt, die Maße und die Zahl der Zähne sind erfunden. Die Wahl der Größe des Zahnrads wurde hinzugefügt, um zu zeigen, was sie ändert.",
  text: "Kreisbewegung in geradlinige Bewegung oder umgekehrt, mittels Zahnstange und Ritzel."
});
