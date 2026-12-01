M507.tr(9, {
  title: "Kegelscheiben",
  lede: "Zwei Kegel zeigen in entgegengesetzte Richtungen und sind durch einen Riemen verbunden. Verschiebt man den Riemen, ändert sich die Drehzahl des unteren Kegels Stück für Stück, ohne Sprünge. Baumwollspinnmaschinen nutzen das, um sanft schneller oder langsamer zu werden.",
  alt: "Zwei lange Kegel auf waagerechten Wellen, einer über dem anderen, die in entgegengesetzte Richtungen zeigen. Ein gekreuzter flacher Riemen verbindet sie und kann entlang ihrer Länge gleiten.",
  parts: {
    drive: { name: "Oberer Kegel", note: "Von einem Motor mit gleichmäßiger Drehzahl gedreht. Er zieht den Riemen. Achte auf seinen dunklen Streifen." },
    driven: { name: "Unterer Kegel", note: "Er zeigt in die andere Richtung. Seine Drehzahl hängt davon ab, wo der Riemen auf ihm sitzt." },
    belt: { name: "Riemen", note: "Ein flacher Ring aus Leder, zwischen den Kegeln gekreuzt. Er kann an ihnen entlanggleiten, ändert aber nie seine Länge. Achte auf die rote Markierung, wie sie herumläuft." }
  },
  controls: { pos: { label: "Riemenstellung", presets: { "0": "Langsam", "50": "Mittel", "100": "Schnell" } } },
  readouts: { in: "Oben", out: "Unten" },
  how: [
    "Der obere Kegel dreht sich mit gleichmäßiger Drehzahl und zieht den Riemen. Der Riemen ist gekreuzt, deshalb dreht er den unteren Kegel andersherum. Wo der obere Kegel dick ist, ist der untere dünn.",
    "Bei jeder Umdrehung eines Kegels läuft der Riemen einmal um den Kegel. Bei Schnell sitzt der Riemen dort, wo der obere Kegel dick und der untere dünn ist. Deshalb dreht sich der untere Kegel schneller als der obere.",
    "Ein Riemen muss an jeder Stelle der Kegel passen. Ein gekreuzter Riemen behält dieselbe Länge, wenn die beiden Durchmesser zusammen immer gleich viel ergeben. Gerade Kegel tun genau das. Probiere Langsam aus, zieh dann langsam bis Schnell, und beobachte, wie die untere Drehzahl steigt, während der Riemen straff bleibt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Die Größen und der Rahmen sind erfunden, und der obere Kegel gilt als Antrieb. Browns Zeichnung zeigt den Riemen von der Kante, deshalb sieht man nicht, ob er gekreuzt ist. Hier ist er gekreuzt, denn dann behält der Riemen bei geraden Kegeln genau dieselbe Länge. Bei einem offenen Riemen würden gerade Kegel ihn in der Mitte ein wenig locker lassen. Echte Kegelantriebe haben eine Gabel, die den Riemen verschiebt; sie ist weggelassen.",
  text: "Kegelscheiben für denselben Zweck wie 8. Diese Anordnung wird in Baumwollmaschinen verwendet und in allen Maschinen, die mit allmählich zu- oder abnehmender Geschwindigkeit laufen sollen."
});
