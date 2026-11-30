M507.tr(448, {
  title: "Gewöhnliche Saugpumpe",
  lede: "Die Pumpe, die du auf einem alten Bauernhof mit der Hand bedienst. Bei jedem Senken des Hebels hebt ein Kolben im Rohr das Wasser darüber an, und etwas gießt aus dem Auslauf. Zwei kleine Ventile sorgen dafür, dass das Wasser immer nur nach oben geht.",
  alt: "Eine Pumpe, in der Mitte aufgeschnitten. Ein schmales Rohr weitet sich oben zu einem Becher mit einem Auslauf links. Ein Hebel auf einem Drehpunkt oben rechts bewegt eine Stange, die hinunter zu einem Kolben im Rohr führt. Der Kolben hat oben ein kleines Klappenventil, und ein weiteres Klappenventil sitzt unten im Rohr. Blaue Punkte zeigen das Wasser.",
  parts: {
    handle: { name: "Hebel und Stange", note: "Drückst du das lange Ende des Hebels nach unten, hebt das kurze Ende die Stange und den Kolben." },
    piston: { name: "Kolben", note: "Ein Ring mit einem Lederband, das fest im Rohr sitzt. Er ist in der Mitte hohl und hat oben ein Ventil, sodass Wasser beim Abwärtsgehen hindurchkann." },
    valves: { name: "Ventile", note: "Zwei Klappen, die sich heben, um Wasser nach oben zu lassen, und fallen, damit es nicht zurückgeht. Achte auf die roten Knöpfe: Ein Ventil öffnet sich, während das andere schließt." },
    body: { name: "Pumpengehäuse", note: "Das Rohr, der weite Becher oben und der Auslauf. Das Rohr darunter reicht hinunter in den Brunnen." }
  },
  controls: { d: { label: "Tiefe bis zum Wasser" } },
  speed: { label: "Hübe", unit: " pro Minute" },
  readouts: { q: "Gefördert", s: "Hub" },
  closed: "Pumpe",
  how: [
    "Achte auf den Kolben, während er steigt. Die Klappe auf ihm wird zugedrückt, also hebt er das ganze Wasser darüber an. Unter ihm öffnet sich das untere Ventil, und Wasser aus dem Brunnen strömt hinauf und füllt den Raum. Erreicht das Wasser oben den Auslauf, gießt es heraus.",
    "Beim Abwärtsgehen fällt das untere Ventil zu, sodass kein Wasser zurück in den Brunnen geht. Stattdessen hebt sich die Klappe am Kolben, und der Kolben gleitet durch das Wasser nach unten. Bei diesem Hub gießt nichts aus. Das Wasser bleibt, wo es ist, bereit, wieder angehoben zu werden.",
    "Das Wasser unten wird vom Luftdruck auf den Brunnen hinaufgedrückt, nicht gezogen. Dieser Druck kann nur etwa 10 m Wasser halten. Probiere 4 m aus, dann 12 m, und sieh, wie das Rohr leer bleibt. Wähle Geschlossen, um die Pumpe so zu sehen, wie sie von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die ein Schnittbild ist. Die vordere Hälfte der Pumpe fehlt, damit du hineinsehen kannst. Die Maße, die Form der Ventile und die erfundene Größe für die Liter stehen nicht im Buch. Das Rohr zum Brunnen ist abgeschnitten, und das Modell beginnt schon mit Wasser darin.",
  values: { "Up": "Aufwärts", "Down": "Abwärts", "Stopped": "Steht" },
  text: "Gewöhnliche Saugpumpe. Beim Aufwärtshub von Kolben oder Eimer öffnet sich das untere Ventil und das Ventil im Kolben schließt sich. Luft wird aus dem Saugrohr gesaugt, und Wasser strömt hinauf, um das Vakuum zu füllen. Beim Abwärtshub ist das untere Ventil geschlossen und das Ventil im Kolben öffnet sich, und das Wasser geht einfach durch den Kolben hindurch. Das Wasser über dem Kolben wird angehoben und läuft bei jedem Aufwärtshub aus dem Auslauf. Diese Pumpe kann Wasser nicht höher als dreißig Fuß heben."
});
