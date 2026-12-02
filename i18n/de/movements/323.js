M507.tr(323, {
  title: "Rollendes Parallellineal",
  lede: "Ein breites Lineal trägt eine Stange mit einem geriffelten Rad an jedem Ende. Die Räder rollen über das Papier und drehen sich immer gleich, darum kann das Lineal nur geradeaus rollen. Ein Bleistift an seiner Kante zieht Linien, die sich nie treffen.",
  alt: "Ein breites, flaches Lineal auf einem Blatt Papier. Eine Stange läuft durch seine Mitte, mit einem großen geriffelten Rad an jedem Ende, jedes in einem kleinen Rahmen. Das Lineal rollt das Blatt hinauf, während ein Bleistift Linien an seiner Kante entlang zieht.",
  parts: {
    ruler: { name: "Lineal", note: "Ein breites, flaches Brett. Die Stange wird in Rahmen an seinen Enden gehalten, und seine lange Kante führt den Bleistift." },
    wheels: { name: "Geriffelte Räder", note: "Sie sitzen in Schlitzen im Lineal und ragen unten ein wenig heraus. Die Riffeln greifen ins Papier, darum können die Räder nicht seitlich rutschen." },
    axle: { name: "Stange", note: "Sie verbindet die beiden Räder, damit sie sich immer gemeinsam und gleich schnell drehen." },
    pencil: { name: "Bleistift", note: "Er zeichnet an der hinteren Kante des Lineals entlang, so bleiben die Linien sichtbar, während es weiterrollt. Achte darauf, wie sich die Linien häufen." }
  },
  controls: { step: { label: "Abstand zwischen den Linien", presets: { "8": "Eng", "16": "Mittel", "24": "Weit" } } },
  speed: { label: "Tempo", unit: " Zyklen/min" },
  readouts: { s: "Gerollt", n: "Linien" },
  how: [
    "Die beiden Räder sitzen auf einer Stange, darum drehen sie sich gemeinsam und gleich schnell. Beide Enden des Lineals bewegen sich um denselben Betrag vorwärts. Deshalb kann das Lineal nicht herumschwenken.",
    "Die Riffeln beißen sich ins Papier, darum rollen die Räder, statt zu rutschen. Der Bleistift läuft jedes Mal an derselben Kante entlang, und jede Linie ist parallel zur vorigen.",
    "Probiere Eng aus, dann Weit. Das Lineal rollt für weitere Abstände weiter, und die Räder drehen sich mehr."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Blatt Papier und der Bleistift wurden hinzugefügt, damit man die Linien sieht. Die Riffeln an den Rädern sind einfach angedeutet, und alle Maße sind erfunden.",
  values: { "of": "von" },
  text: "Parallellineal, bestehend aus einem einfachen geraden Lineal, B, mit einer angebrachten Achse, C, und einem Paar Räder, A, A. Die Räder, die nur ein wenig durch die Unterseite des Lineals ragen, haben eingekerbte Ränder, um das Papier zu fassen und das Lineal immer parallel zu allen darauf gezogenen Linien zu halten."
});
