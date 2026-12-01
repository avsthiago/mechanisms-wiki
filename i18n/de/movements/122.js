M507.tr(122, {
  title: "Zwei Kurbelräder und eine Stange",
  lede: "Zwei Zahnräder verschiedener Größe drehen sich zusammen. Ein kurzer Stift an jedem Rad schiebt eine Stange, und beide Stangen bewegen ein aufrechtes Glied. Eine Stange in der Mitte dieses Glieds gleitet hin und her. Ihre Hübe sind nicht alle gleich lang, weil die beiden Stifte manchmal zusammen ziehen und manchmal gegeneinander.",
  alt: "Ein großes Zahnrad über einem kleineren, die ineinandergreifen. Jedes hat einen Stift nahe am Rand. Von jedem Stift führt eine Stange zu den Enden eines aufrechten Glieds rechts. Eine Stange, die in der Mitte des Glieds befestigt ist, ragt nach rechts heraus.",
  parts: {
    drive: { name: "Antriebsrad", note: "Das größere Zahnrad, oben. Es dreht das angetriebene Rad und hat nahe am Rand einen Stift, der eine Stange schiebt." },
    driven: { name: "Angetriebenes Rad", note: "Das kleinere Zahnrad. Es dreht schneller und in die andere Richtung. Sein Stift schiebt die zweite Stange. Achte auf den roten Streifen." },
    link: { name: "Kurbelzapfen, Pleuel und Glied", note: "Ein Kurbelzapfen an jedem Rad treibt ein Pleuel an. Die beiden Pleuel halten die Enden eines aufrechten Glieds, das schwingt, wenn sie schieben." },
    bar: { name: "Gleitende Stange", note: "Sie ist mit der Mitte des Glieds verbunden und kann nur zwischen zwei Führungen seitwärts gleiten. Das rote Band zeigt, wie weit sie sich bewegt hat." }
  },
  controls: { wr: { label: "Stift am angetriebenen Rad", options: { "12": "Nahe der Mitte", "18": "In der Mitte", "24": "Nahe am Rand" } } },
  readouts: { up: "Antriebsrad", lo: "Angetriebenes Rad", bar: "Stange" },
  how: [
    "Dreh die Räder, dann laufen die beiden Stifte im Kreis. Jeder Stift schiebt seine Stange, und die beiden Stangen schwingen das aufrechte Glied. Die Stange in der Mitte des Glieds kann nicht schwingen, also gleitet sie hin und her.",
    "Die Räder sind verschieden groß, darum drehen sie sich nicht Umdrehung für Umdrehung gleich. Der Stift am angetriebenen Rad liegt mit jeder Umdrehung ein Stück weiter vorn als der andere. So treffen sich die Stifte jedes Mal anders, und die Hübe der Stange ändern ihre Länge. Es dauert mehrere Umdrehungen, bis sich das Muster wiederholt.",
    "Probiere die drei Stellen für den Stift am angetriebenen Rad aus. Achte darauf, wie die Hübe der Stange länger oder kürzer werden."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Platte hinter den Rädern, der Sockel, die Führungen für die Stange, die Zähnezahlen, die Länge der Pleuel und des Glieds und die Dicke jedes Teils sind erfunden. Die Stifte wurden näher an die Mitte gesetzt als gezeichnet, damit sich die Pleuel in einer vollen Umdrehung nie verklemmen. Die Wahl der Stiftstelle wurde ergänzt, um zu zeigen, was sie verändert.",
  text: "Die Drehung der beiden Stirnräder mit angebrachten Kurbelzapfen erzeugt eine veränderliche hin und her gehende Bewegung der waagerechten Stange."
});
