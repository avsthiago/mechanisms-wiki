M507.tr(29, {
  title: "Spiralscheibenrad",
  lede: "Eine Scheibe mit einer erhabenen Spirale auf ihrer Fläche dreht ein Zahnrad auf einer Welle im rechten Winkel dazu. Bei jeder Umdrehung der Scheibe rückt das Rad nur um einen Zahn weiter. So kann eine schnelle Welle auf einfache Weise eine sehr langsame antreiben.",
  alt: "Eine große senkrechte Scheibe mit einer erhabenen Spiralrippe auf ihrer Vorderseite. Ein Zahnrad auf einer senkrechten Welle steht rechts vor der Scheibe, seine unteren Zähne sitzen in der Spirale.",
  parts: {
    disc: { name: "Scheibe", note: "Das Antriebsrad. Es dreht sich auf einer Welle, die direkt auf dich zeigt." },
    thread: { name: "Spiralgewinde", note: "Eine erhabene Rippe, die von der Mitte nach außen läuft. Wo sie am Zahnrad vorbeigeht, wandert sie bei der Drehung der Scheibe nach außen und schiebt einen Zahn weiter." },
    gear: { name: "Zahnrad", note: "Ein gewöhnliches Zahnrad. Einer seiner Zähne sitzt in der Spirale. Achte auf den roten Zahn, wie er bei jeder Umdrehung der Scheibe einen Schritt weiterrückt." },
    shaft: { name: "Abtriebswelle", note: "Die langsame Welle, die das Zahnrad dreht. Sie steht senkrecht, im rechten Winkel zur Welle der Scheibe." }
  },
  controls: { n: { label: "Größe des Zahnrads", options: { "12": "Klein", "20": "Mittel", "30": "Groß" } } },
  readouts: { d: "Scheibe", g: "Zahnrad" },
  how: [
    "Achte auf die Stelle, an der die Spirale unter dem Zahnrad durchläuft. Dreht sich die Scheibe, wandert die Rippe dort nach außen, weg von der Mitte. Sie schiebt den Zahn vor sich her, deshalb dreht sich das Zahnrad langsam.",
    "Die Rippe ist eine Spirale, deshalb rückt sie in einer Umdrehung der Scheibe um den Abstand zwischen zwei Windungen nach außen. Dieser Abstand ist so groß wie der Abstand zwischen zwei Zähnen. Eine Umdrehung der Scheibe schiebt das Zahnrad also um einen Zahn weiter. Erreicht die Rippe ihr äußeres Ende, ist ihr inneres Ende schon herumgekommen und fängt den nächsten Zahn.",
    "Ein Zahnrad mit mehr Zähnen braucht mehr Umdrehungen der Scheibe für eine ganze Runde. Probiere das kleine Rad aus, dann das große. Vergleiche, wie viele Umdrehungen der Scheibe jedes für eine Umdrehung des Zahnrads braucht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Wie in der Zeichnung macht die Spirale etwas mehr als eine Windung, deshalb überlappen sich ihre beiden Enden dort, wo ein Zahn an den nächsten übergeben wird. Der Ständer, die Lager, die Größen und die Zähnezahlen sind erfunden. Brown zeigt ein Zahnrad; die anderen beiden Größen wurden zum Vergleich hinzugefügt.",
  values: { " turns": " Umdrehungen" },
  text: "Übertragung einer Drehbewegung von einer Welle auf eine andere im rechten Winkel. Das Spiralgewinde der Scheibe treibt das Stirnrad an und bewegt es bei jeder Umdrehung um die Strecke eines Zahns."
});
