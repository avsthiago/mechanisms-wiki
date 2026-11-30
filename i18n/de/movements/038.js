M507.tr(38, {
  title: "Teils gleichmäßige, teils veränderliche Drehung",
  lede: "Zwei gleiche Zahnräder drehen sich fast die ganze Umdrehung lang mit derselben Geschwindigkeit. Dann hören ihre Zähne auf, und zwei Paare gezahnter Arme übernehmen. Ein Paar lässt das zweite Rad eilen und das andere lässt es trödeln, während sich das erste Rad gleichmäßig weiterdreht.",
  alt: "Zwei gleiche Zahnräder nebeneinander auf einer aufrechten Platte, jedes mit einem breiten ausgeschnittenen Stück. In jedem Ausschnitt sitzen ein kurzer gezahnter Arm nahe der Mitte und ein langer gezahnter Arm, der hinüber zum anderen Rad reicht. Das linke Rad treibt an, und ein roter Streifen markiert das rechte Rad.",
  parts: {
    drive: { name: "Antriebsrad", note: "Ein Zahnrad mit einem ausgeschnittenen Stück, das mit gleichmäßiger Geschwindigkeit gedreht wird. Solange seine Zähne in die Zähne des anderen Rades greifen, drehen sich beide gleich schnell." },
    driven: { name: "Abtriebsrad", note: "Dasselbe Zahnrad, um eine halbe Umdrehung versetzt. Achte auf den roten Streifen. Er dreht sich gleichmäßig, dann eilt er, dann trödelt er." },
    fast: { name: "Schnelles Paar", note: "Ein langer gezahnter Arm am Antriebsrad schiebt einen kurzen am Abtriebsrad. Ein kleiner Schwung des langen Arms dreht den kurzen weit." },
    slow: { name: "Langsames Paar", note: "Ein kurzer gezahnter Arm am Antriebsrad schiebt einen langen am Abtriebsrad. Der kurze Arm muss sich weit drehen, um den langen ein kleines Stück zu schwenken." }
  },
  controls: { arms: { label: "Gezahnte Arme", options: { drawn: "Wie gezeichnet", close: "Ähnlicher in der Größe" } } },
  readouts: { in: "Antrieb", out: "Abtrieb", mesh: "Im Eingriff" },
  how: [
    "Das linke Zahnrad dreht sich gleichmäßig. Fast die ganze Umdrehung lang schieben seine Zähne die Zähne des rechten Rades. Die Räder sind gleich groß, also dreht sich das rechte gleich schnell, in die andere Richtung. Ein Minuszeichen in der Anzeige bedeutet die andere Richtung.",
    "Jedes Zahnrad hat ein ausgeschnittenes Stück, deshalb treffen sich die großen Zähne eine Weile nicht. Gezahnte Arme füllen den Ausschnitt. Zuerst schiebt ein langer Arm links einen kurzen Arm rechts. Die Spitze eines langen Arms legt einen weiten Weg zurück, also wird der kurze Arm herumgewirbelt und das rechte Zahnrad eilt. Später schiebt ein kurzer Arm links einen langen Arm rechts, und das rechte Zahnrad trödelt.",
    "Das Eilen und das Trödeln gleichen sich aus, deshalb schaffen beide Zahnräder jede Umdrehung trotzdem gleichzeitig. Probiere Wie gezeichnet aus, dann Ähnlicher in der Größe, und achte darauf, wie stark sich die Abtriebsgeschwindigkeit ändert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur die beiden ausgeschnittenen Räder und die gezahnten Arme zwischen ihren Mittelpunkten. Die Platte, die Größen und die Zähnezahl sind erfunden. Am Ende mancher Reihen fehlen ein oder zwei Zähne, damit sich die Zähne beim Geschwindigkeitswechsel nicht treffen. In einer echten Maschine kämen diese Geschwindigkeitswechsel als harte Stöße. Die Wahl der Armgrößen wurde hinzugefügt, um zu zeigen, was sie ändert.",
  values: { "Fast pair": "Schnelles Paar", "Gear teeth": "Zahnradzähne", "Slow pair": "Langsames Paar" },
  text: "Ein Mittel, um Drehbewegung so umzuwandeln, dass die Geschwindigkeit während eines Teils der Umdrehung gleichmäßig und während eines anderen Teils veränderlich ist."
});
