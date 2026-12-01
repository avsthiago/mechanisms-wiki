M507.tr(466, {
  title: "Hydraulische Presse",
  lede: "Eine kleine Handpumpe drückt Wasser unter einen breiten, schweren Tauchkolben, den Presskolben. Der Presskolben steigt und presst einen Ballen gegen die Oberseite des Rahmens. Ein sanfter Druck auf den Pumpenhebel wird zu einem riesigen Druck auf den Ballen.",
  alt: "Eine Presse, in der Mitte aufgeschnitten. Links sitzt ein breiter Presskolben in einem dicken, wassergefüllten Zylinder und hebt eine Platte, die einen Ballen unter einem schweren oberen Balken presst. Rechts steht eine Handpumpe in einem Wassertank, ein Rohr führt zum Boden des Presszylinders.",
  parts: {
    pump: { name: "Pumpenhebel und Tauchkolben", note: "Der Hebel bewegt einen dünnen Tauchkolben in der Pumpe auf und ab. Jeder Hub nach unten schickt ein wenig Wasser zur Presse." },
    ram: { name: "Presskolben und Platte", note: "Ein breiter massiver Tauchkolben mit einer Platte oben. Das Wasser drückt ihn von unten, und er hebt den Ballen." },
    valve: { name: "Ventile", note: "Zwei kleine Kugeln, die Wasser nur in eine Richtung durchlassen. Sieh, wie sie abwechselnd abheben: die untere, wenn der Tauchkolben steigt, die im Rohr, wenn er sinkt." },
    frame: { name: "Zylinder und Rahmen", note: "Der Presszylinder, die Säulen und der obere Balken sowie der Pumpenzylinder. Sie halten still und nehmen den Druck auf." },
    bale: { name: "Ballen", note: "Stoff oder Baumwolle, die zwischen der Platte und dem oberen Balken flachgepresst werden." }
  },
  controls: { rd: { label: "Breite des Presskolbens", presets: { "24": "Klein", "36": "Wie gezeichnet", "60": "Groß" } } },
  closed: "Zylinder",
  readouts: { gn: "Erzeugter Druck", nk: "Hübe", up: "Kolben gehoben" },
  how: [
    "Sieh dir die Pumpe an. Steigt der Tauchkolben, hebt sich die untere Kugel, und Wasser kommt aus dem Tank herauf. Geht er nach unten, schließt diese Kugel, die Kugel im Rohr hebt sich, und das Wasser wird durch das Rohr unter den Presskolben geschoben.",
    "Wasser lässt sich nicht kleiner pressen, und es drückt auf jedes Stück Fläche, das es berührt, gleich stark. Der Presskolben hat viel mehr Fläche als der Tauchkolben, er bekommt also einen viel größeren Druck. Browns Beispiel: Ein Presskolben, der 30-mal so breit ist wie der Tauchkolben, hat 900-mal so viel Fläche und drückt 900-mal so stark. Der Preis ist der Weg. Der Presskolben steigt bei jedem Hub nur ein winziges Stück.",
    "Probiere einen kleinen Presskolben aus, dann einen großen. Sieh, wie viel stärker der große drückt und wie viele Hübe mehr er braucht, um gleich weit zu steigen. Wähle Geschlossen, um die Presse so zu sehen, wie sie von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Presse und Pumpe sind in der Mitte aufgeschnitten. Das Wasser ist hellblau gezeigt, und die bewegten Punkte zeigen, wie es fließt. Die Führung für das obere Ende des Tauchkolbens fehlt. Ist der Ballen ganz gepresst, öffnet sich ein Hahn am Rohr und lässt das Wasser in den Tank zurück, damit der Presskolben sinkt; Brown zeigt diesen Hahn nicht. Alle Größen sind erfunden, und der Druck wird allein aus den Flächen berechnet, ohne Reibung in den Teilen.",
  values: { "Letting down": "Wird abgelassen", " cm": " cm" },
  text: "Hydraulische Presse. Das Wasser, das von der Pumpe durch das kleine Rohr in den Presszylinder und unter den massiven Presskolben gedrückt wird, drückt den Presskolben nach oben. Die erzielte Kraft steht im Verhältnis zu den Flächen oder Quadraten der Durchmesser des Pumpentauchkolbens und des Presskolbens. Angenommen, der Pumpentauchkolben habe einen Zoll Durchmesser und der Presskolben dreißig Zoll, so wäre der Druck nach oben auf den Presskolben 900-mal so groß wie der Druck des Tauchkolbens nach unten."
});
