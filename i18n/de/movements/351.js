M507.tr(351, {
  title: "Stampfer mit Teilzahn-Ritzel",
  lede: "Ein kleines Zahnrad, Ritzel genannt, mit Zähnen nur auf einem Teil seines Randes hebt eine senkrechte Stange mit einer Zahnreihe an. Wenn der letzte Zahn loslässt, fällt die Stange durch ihr eigenes Gewicht und schlägt auf den Sockel. Dann kommt das Zahnrad herum und hebt sie wieder an.",
  alt: "Eine senkrechte Stange mit einer Reihe von Zähnen auf der rechten Seite, von zwei Führungen gehalten, mit einem schweren, sechseckigen Kopf an ihrem Fuß über einem Sockel. Rechts ein Zahnrad mit Zähnen nur auf einem Teil seines Randes, das in die Zähne der Stange greift.",
  parts: {
    gear: { name: "Antriebsrad", note: "Ein Ritzel mit Zähnen nur auf einem Teil seines Randes. Es dreht sich die ganze Zeit. Achte auf den roten Streifen, um seine Umdrehungen zu zählen." },
    rod: { name: "Stampferstange", note: "Die senkrechte Stange mit einer Zahnreihe, Zahnstange genannt. Sie gleitet in zwei Führungen auf und ab. Achte darauf, wie sie langsam steigt und schnell fällt." },
    head: { name: "Stampferkopf", note: "Der schwere Fuß der Stange. Er schlägt zu, wenn die Stange fällt." },
    anvil: { name: "Sockelblock", note: "Der Block, auf den der Kopf fällt. Er bewegt sich nicht." }
  },
  controls: { k: { label: "Zähne am Zahnrad", options: { 3: "3 Zähne", 5: "5 Zähne", 7: "7 Zähne" } } },
  readouts: { h: "Stange gehoben", n: "Schläge" },
  how: [
    "Das Zahnrad dreht sich gleichmäßig. Solange seine Zähne an der Stange vorbeilaufen, haken sie in die Zähne der Stange und schieben sie nach oben. Die Stange steigt mit derselben Geschwindigkeit wie der Rand des Zahnrads.",
    "Dann lässt der letzte Zahn los. Der glatte Teil des Randes kann die Stange nicht halten, also hält sie nichts mehr oben. Sie fällt durch ihr eigenes Gewicht, und der Kopf schlägt auf den Sockel. Dort ruht sie, bis der erste Zahn wieder herumkommt und in dieselbe Lücke fällt.",
    "Je mehr Zähne das Zahnrad hat, desto höher geht die Stange und desto härter ist der Schlag. Probiere 3 Zähne aus, dann 7, und achte darauf, wie weit die Stange fällt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die beiden Führungen, die Rückwand, der Sockel und die Maße sind erfunden. Der Kopf ist wie in der Zeichnung sechseckig gezeigt. Die Stange fällt wie im Buch nur durch ihr eigenes Gewicht, ohne Feder. Die Wahl von 3 oder 5 Zähnen wurde zum Vergleich hinzugefügt.",
  text: "Stampfer. Senkrechte Schlagfälle, abgeleitet von einer waagerechten, sich drehenden Welle. Das verstümmelte Zahnritzel wirkt auf die Zahnstange und hebt die Stange, bis ihre Zähne die Zahnstange verlassen und die Stange fallen lassen."
});
