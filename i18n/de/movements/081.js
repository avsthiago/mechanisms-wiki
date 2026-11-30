M507.tr(81, {
  title: "Teilverzahntes Rad und Federzahnstange",
  lede: "Ein Zahnrad mit Zähnen nur auf einem Teil seines Randes hebt eine gezahnte Stange an und lässt sie dann los. Eine Feder schnellt die Stange wieder nach unten, bereit für das nächste Anheben. Aus einer gleichmäßigen Drehung wird ein langsames Heben und ein schneller Fall.",
  alt: "Eine aufrechte Stange mit Zähnen auf einem Teil ihrer Länge, in zwei Führungen gehalten. Ein Zahnrad rechts hat Zähne nur auf einem Teil seines Randes. Über der Stange verbindet eine Schraubenfeder die obere Führung mit einer Platte am oberen Ende der Stange.",
  parts: {
    gear: { name: "Antriebsrad", note: "Ein Zahnrad mit Zähnen nur auf einem Teil seines Randes, der Rest bleibt glatt. Achte auf den roten Streifen, um seine Umdrehungen zu zählen." },
    rod: { name: "Zahnstange", note: "Eine gerade Stange mit Zähnen, eine Zahnstange. Sie gleitet in zwei festen Führungen auf und ab." },
    spring: { name: "Feder", note: "Zwischen der oberen Führung und der Platte oben auf der Stange eingehängt. Sie dehnt sich, wenn die Stange steigt, und zieht sie wieder nach unten." }
  },
  controls: { k: { label: "Zähne am Rad", options: { "3": "3 Zähne", "5": "5 Zähne", "7": "7 Zähne" } } },
  readouts: { h: "Stange", n: "Hübe" },
  how: [
    "Das Rad dreht sich ständig im Uhrzeigersinn. Solange seine Zähne an der Stange vorbeilaufen, haken sie in die Zähne der Stange und schieben sie nach oben. Die Feder darüber dehnt sich, während die Stange steigt.",
    "Dann verlässt der letzte Zahn die Stange. Der glatte Teil des Randes ist zu klein, um die Zähne der Stange zu berühren, also hält nichts die Stange oben. Die Feder zieht sie gerade zurück nach unten bis an ihren Anschlag. Dort wartet sie, bis der erste Zahn wieder herumkommt und in dieselbe Lücke fällt wie zuvor.",
    "Je mehr Zähne das Rad hat, desto höher geht die Stange und desto kürzer ruht sie. Probiere 3 Zähne aus, dann 7, und sieh zu, wie hoch die Stange steigt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Browns Feder drückt die Stange nach unten, hier hängt sie an der oberen Führung und zieht, was die gleichen wenigen Teile braucht. Die Platte dahinter, die Führungen, der Anschlag unter der Stange, die Größen und die Zähnezahl sind erfunden. Die Wahl von 3 oder 5 Zähnen wurde zum Vergleichen hinzugefügt.",
  values: { "lifting": "hebt", "falling": "fällt", "resting": "ruht" },
  text: "Die Zahnstange B erhält durch die stetige Umdrehung des verstümmelten Stirnrades A eine abwechselnde geradlinige Bewegung, wobei die Schraubenfeder C die Stange in ihre ursprüngliche Lage zurückdrückt, sobald sie die Zähne des Rades A verlässt."
});
