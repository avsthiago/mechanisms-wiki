M507.tr(93, {
  title: "Kurbel im Kulissenstein",
  lede: "Eine Kurbel bewegt einen Zapfen im Kreis. Der Zapfen gleitet in einem langen Schlitz in einem Rahmen. Der Rahmen bewegt sich nur auf und ab und nimmt eine gerade Stange mit. Ein Pleuel mit Gelenk ist nicht nötig.",
  alt: "Eine runde Kurbelscheibe mit einem roten Zapfen, hinter einem langen waagerechten Rahmen mit einem Schlitz. Der Zapfen sitzt im Schlitz. Eine senkrechte Stange ist am Rahmen befestigt und läuft oben und unten durch eine Führung.",
  parts: {
    disc: { name: "Kurbelscheibe", note: "Eine Scheibe, die auf einer Welle sitzt. Der Zapfen ist nahe ihrem Rand befestigt, deshalb läuft er im Kreis, wenn sich die Welle dreht." },
    pin: { name: "Kurbelzapfen", note: "Der rote Zapfen, der im Schlitz sitzt. Achte auf ihn. Er läuft im Kreis und gleitet dabei im Schlitz hin und her." },
    yoke: { name: "Rahmen mit Schlitz", note: "Ein flacher Rahmen mit einem langen Schlitz. Der Zapfen schiebt seine Seiten auf und ab, kann aber frei im Schlitz gleiten." },
    rod: { name: "Stange", note: "Sie ist oben und unten am Rahmen befestigt. Sie gleitet durch zwei feste Führungen und bewegt sich deshalb nur gerade auf und ab." }
  },
  controls: { r: { label: "Abstand des Zapfens von der Welle", options: { "30": "Nah", "48": "Mittel", "66": "Wie gezeichnet" } } },
  readouts: { y: "Hub der Stange" },
  how: [
    "Die Welle dreht sich, und der rote Zapfen läuft im Kreis. Der Zapfen sitzt im Schlitz des Rahmens. Der Schlitz ist lang und gerade und liegt quer zur Bewegungsrichtung der Stange.",
    "Wenn der Zapfen nach oben geht, hebt er den Rahmen. Wenn er nach unten geht, senkt er den Rahmen. Wenn er sich nach links oder rechts bewegt, gleitet er nur im Schlitz und schiebt nicht. So geht die Stange nur auf und ab. Sie ist am schnellsten, wenn der Zapfen auf Höhe der Welle ist, und oben und unten bleibt sie kurz stehen.",
    "Die Stange legt doppelt so viel Weg zurück, wie der Zapfen von der Welle entfernt ist. Probiere Nah aus, dann Wie gezeichnet, und beobachte, wie sich der Hub ändert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Führungen, die Platte hinter der Welle, der Sockel und alle Maße sind erfunden. Die Scheibe ist hinter dem Rahmen gezeichnet, damit man den Zapfen im Schlitz sehen kann. Die anderen Abstände des Zapfens wurden zum Vergleich hinzugefügt.",
  text: "Kurbelbewegung, bei der der Kurbelzapfen in einem Kulissenrahmen arbeitet, wodurch das schwingende Pleuel oder die Pleuelstange entfällt."
});
