M507.tr(450, {
  title: "Druckpumpe",
  lede: "Eine Pumpe, die Wasser hinausdrückt, statt es nur zu heben. Der Kolben ist massiv, also saugt er beim Aufwärtsgehen Wasser an und presst es beim Abwärtsgehen hinaus. Sie kann Wasser durch ein Rohr so hoch schicken, wie du drücken kannst.",
  alt: "Eine Pumpe, in der Mitte aufgeschnitten. Ein massiver Kolben gleitet in einem oben offenen Rohr, bewegt von einem Hebel an einer kurzen, schwingenden Lasche. Eine Scharnierklappe deckt das Loch im Boden. Ein Seitengang verlässt den Boden des Rohrs, führt nach links und oben zu einem Klappenventil und weiter ein hohes Rohr hinauf. Blaue Punkte zeigen das Wasser.",
  parts: {
    handle: { name: "Hebel und Stange", note: "Der Hebel hängt links an einer kurzen, schwingenden Lasche, sodass die Stange gerade auf und ab gehen kann." },
    piston: { name: "Kolben", note: "Massiv, mit einem Lederband darum. Kein Wasser kommt an ihm vorbei." },
    valves: { name: "Ventile", note: "Eine Scharnierklappe im Boden lässt Wasser herein. Eine Klappe unter der Kuppel lässt es hinaus. Achte auf die roten Markierungen: Sie öffnen sich nie zugleich." },
    body: { name: "Pumpengehäuse", note: "Das Rohr, in dem der Kolben gleitet, das Rohr vom Brunnen darunter und der Gang zum hohen Austrittsrohr." }
  },
  speed: { label: "Hübe", unit: " pro Minute" },
  readouts: { q: "Gefördert", s: "Hub" },
  closed: "Pumpe",
  how: [
    "Achte darauf, wie der Kolben steigt. Er lässt unter sich einen leeren Raum, und Wasser aus dem Brunnen drückt durch die Klappe im Boden hinauf und füllt ihn. Die Klappe unter der Kuppel bleibt zu, also kommt nichts das Austrittsrohr herunter zurück.",
    "Nun geht der Kolben nach unten. Die Klappe im Boden fällt zu, also kann das Wasser nicht zurück in den Brunnen. Es hat nur einen Ausweg: den Gang entlang, an der Klappe vorbei nach oben und in das hohe Rohr. Das Wasser verlässt die Pumpe nur bei diesem Hub, in Stößen.",
    "Je fester du drückst, desto höher kann das Wasser steigen. Probiere eine langsame Geschwindigkeit aus, dann eine schnelle, und achte auf die Stöße oben am Rohr. Wähle Geschlossen, um die Pumpe so zu sehen, wie sie von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die ein Schnittbild ist. Die vordere Hälfte der Pumpe fehlt, damit du hineinsehen kannst. Der Gang vom Rohr zur Kuppel ist als ein einfaches Rohr gezeichnet. Die Maße, die Form der Ventile und die erfundene Größe für die Liter stehen nicht im Buch. Das Austrittsrohr ist abgeschnitten, und das Modell beginnt schon mit Wasser in der Pumpe.",
  values: { "Up": "Aufwärts", "Down": "Abwärts", "Stopped": "Steht" },
  text: "Gewöhnliche Druckpumpe mit zwei Ventilen. Der Zylinder liegt über dem Wasser und ist mit einem massiven Kolben versehen. Ein Ventil verschließt das Austrittsrohr, das andere das Saugrohr. Steigt der Kolben, ist das Saugventil offen, und Wasser strömt in den Zylinder, während das Austrittsventil geschlossen ist. Beim Abwärtsgehen des Kolbens schließt sich das Saugventil, und das Wasser wird durch das Austrittsventil auf jede beliebige Entfernung oder Höhe gedrückt."
});
