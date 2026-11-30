M507.tr(115, {
  title: "Zwei Ritzel und eine Doppelzahnstange",
  lede: "Zwei gleiche kleine Zahnräder, die Ritzel, sitzen übereinander, mit ineinandergreifenden Zähnen. Ein Rahmen mit Zähnen an seiner Ober- und Unterkante umgibt sie. Wenn sich die Ritzel drehen, werden beide Kanten des Rahmens in dieselbe Richtung geschoben, und der Rahmen gleitet gleichmäßig weiter.",
  alt: "Zwei Zahnräder, übereinander gestapelt und ineinandergreifend, in einem ovalen Rahmen. Der Rahmen hat Zähne an seiner inneren Ober- und Unterkante, und jedes Zahnrad greift in eine davon. Das obere Zahnrad schwingt hin und her, und ein roter Streifen markiert jedes Zahnrad.",
  parts: {
    pin: { name: "Zwei Ritzel", note: "Zwei gleich große Zahnräder, ineinandergreifend, sodass sie sich in entgegengesetzte Richtungen drehen. Achte auf die roten Streifen." },
    rack: { name: "Doppelzahnstange", note: "Ein Rahmen mit einer Reihe Zähne an der Oberkante und einer weiteren an der Unterkante. Jede Reihe greift in ein Ritzel, und der ganze Rahmen gleitet zur Seite." }
  },
  controls: { swing: { label: "Wie weit sich die Ritzel drehen", unit: " Umdrehungen", presets: { "0.1": "Kurz", "0.15": "Mittel", "0.25": "Lang" } } },
  readouts: { turns: "Ritzel", trav: "Zahnstange" },
  how: [
    "Das obere Ritzel schwingt hin und her. Seine Zähne schieben die Zähne des unteren Ritzels, sodass sich dieses in die entgegengesetzte Richtung dreht. Jedes Ritzel schiebt seine eigene Zahnreihe im Rahmen.",
    "Die Oberseite des einen Ritzels und die Unterseite des anderen bewegen sich in dieselbe Richtung. Deshalb werden beide Zahnreihen in dieselbe Richtung geschoben, mit gleicher Kraft und gleicher Geschwindigkeit. Der Rahmen bleibt gerade und verdreht sich nicht. Die roten Streifen zeigen, dass sich die Ritzel in entgegengesetzte Richtungen drehen, und das Minuszeichen in der Anzeige bedeutet links.",
    "Probiere Kurz aus, dann Mittel, dann Lang. Eine längere Drehung der Ritzel trägt den Rahmen weiter, in gerader Linie. Achte auf den Rahmen und die Anzeigen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die Zahnräder, den ovalen Rahmen und kurze Stangenenden. Der hintere Pfosten, die Führungen für die Stangenenden, der Sockel, die Maße und die Zahl der Zähne sind erfunden. Der Rahmen hat Stangenenden, damit er geführt werden kann. Die Ritzel und der Rahmen schwingen hin und her, statt sich herumzudrehen, und die Wahl, wie weit sie sich drehen, wurde hinzugefügt.",
  values: { " turns": " Umdrehungen" },
  text: "Die Drehbewegung der Zahnräder erzeugt eine geradlinige Bewegung der Doppelzahnstange und gibt jeder Seite gleiche Kraft und Geschwindigkeit, da beide Räder gleich groß sind."
});
