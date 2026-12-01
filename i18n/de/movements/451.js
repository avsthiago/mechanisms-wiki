M507.tr(451, {
  title: "Druckpumpe mit Windkessel",
  lede: "Eine Druckpumpe drückt das Wasser nur beim Abwärtshub hinaus, es kommt also stoßweise. Hier fließt das Wasser zuerst in eine geschlossene Haube, in der Luft eingeschlossen ist. Die zusammengedrückte Luft drückt weiter, während der Kolben wieder hochgeht, und das Wasser fließt gleichmäßig.",
  alt: "Eine Pumpe, in der Mitte aufgeschnitten. Ein massiver Kolben gleitet rechts in einem oben offenen Rohr, bewegt von einem Hebel auf einem gebogenen Ständer. Ein Kanal führt vom Rohrboden zu einer Klappe mit Gelenk unter einer hohen runden Haube links. Ein Rohr kommt oben in die Haube hinein, ein zweites Rohr verlässt sie seitlich und biegt nach oben. Blaue Punkte zeigen das Wasser, darüber Luft in der Haube.",
  parts: {
    handle: { name: "Hebel und Stange", note: "Drück das Kugelende nach unten, dann gehen Stange und Kolben nach unten." },
    piston: { name: "Kolben", note: "Er ist massiv, mit einem Lederband ringsum. Beim Aufwärtshub saugt er Wasser an, beim Abwärtshub drückt er es hinaus." },
    valves: { name: "Ventile", note: "Ein Deckel am Boden des Rohrs lässt Wasser aus dem Brunnen herein. Eine Klappe mit Gelenk unter der Haube lässt es in die Haube und hindert es am Zurückfließen. Achte auf die roten Markierungen." },
    air: { name: "Windkessel", note: "Eine geschlossene Haube mit Luft oben. Das Wasser drückt die Luft zusammen, und die Luft drückt das Wasser aus den beiden Auslassrohren." },
    body: { name: "Pumpengehäuse", note: "Das Rohr, in dem der Kolben gleitet, das Rohr vom Brunnen und der Kanal zur Haube." }
  },
  controls: { air: { label: "Luft in der Haube", presets: { "10": "Wenig", "50": "Halb", "100": "Voll" } } },
  readouts: { q: "Gefördert", s: "Hub", p: "Luft" },
  speed: { label: "Hübe", unit: " pro Minute" },
  closed: "Pumpe",
  how: [
    "Schau, wie der Kolben nach unten geht. Er drückt das Wasser durch den Kanal, an der Klappe vorbei in die Haube. Das Wasser kann nicht schnell genug weg, also steigt es in der Haube und drückt die Luft darüber zusammen.",
    "Geht der Kolben wieder hoch, schließt die Klappe. Die zusammengedrückte Luft federt zurück und drückt weiter Wasser aus den beiden Rohren, die Strahlen werden zwischen den Hüben kaum schwächer. Nach ein paar Hüben pendelt sich die Luft auf eine gleichbleibende Pressung ein, und das Wasser steigt und fällt in der Haube nur wenig.",
    "Viel Luft wirkt wie ein weiches Kissen. Wenig Luft ist hart, sie wird schnell zusammengedrückt und federt schnell zurück. Probiere eine volle Haube aus, dann wenig Luft, und sieh, wie die Strahlen stoßweise kommen. Wähle Geschlossen, um die Pumpe so zu sehen, wie sie von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die ein Schnittbild ist. Die vordere Hälfte der Pumpe ist weggelassen, damit du hineinsehen kannst. Der Kanal zur Haube ist als einfaches Rohr gezeichnet, und die Taille der Haube fehlt. Die Größen, die Form der Ventile, wie leicht das Wasser aus den Rohren fließt und die erfundene Größe für die Liter stammen nicht aus dem Buch. Die Rohre sind kurz abgeschnitten, und das Modell beginnt mit einer Pumpe voller Wasser und schon zusammengedrückter Luft.",
  values: { " L": " L", " bar": " bar", "Up": "Aufwärts", "Down": "Abwärts", "Stopped": "Steht" },
  keep: ["bar"],
  text: "Druckpumpe, wie oben, mit einem zusätzlichen Windkessel am Auslass, um einen gleichmäßigen Strom zu erzeugen. Der Auslass des Windkessels ist an zwei Stellen gezeigt, an jeder von beiden kann Wasser entnommen werden. Die Luft wird beim Abwärtshub des Kolbens vom Wasser zusammengedrückt und dehnt sich beim Aufwärtshub aus und drückt das Wasser aus dem Kessel."
});
