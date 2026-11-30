M507.tr(214, {
  title: "Uhrenstopp, dritte Art",
  lede: "Eine Sperre, die eine Uhrfeder nur um eine bestimmte Zahl von Umdrehungen aufziehen lässt und dann den Schlüssel blockiert. Zwei Zahnräder verschiedener Größe tragen je einen Finger. Weil sie sich verschieden schnell drehen, verfehlen sich die Finger einige Umdrehungen lang, dann treffen sie sich und halten an.",
  alt: "Zwei Zahnräder nebeneinander, mit ineinandergreifenden Zähnen, das linke etwas größer. Jedes hat vorne auf seiner Welle einen spitzen Finger. Der linke Finger ist rot und zeigt gerade nach oben. Der rechte zeigt nach oben und nach rechts.",
  parts: {
    drive: { name: "Schlüsselrad", note: "Das größere Zahnrad auf der Federwelle, vom Schlüssel gedreht. Achte auf seinen roten Finger." },
    driven: { name: "Stopprad", note: "Das kleinere Zahnrad, vom größeren gedreht. Es hat weniger Zähne und dreht sich daher etwas schneller. Sein dunkler Finger holt den roten langsam ein." },
    crank: { name: "Aufzugsschlüssel", note: "Der Schlüssel, mit dem die Uhr aufgezogen wird. Er sitzt auf dem Vierkant der Welle." }
  },
  readouts: { wound: "Aufgezogen", state: "Schlüssel" },
  how: [
    "Dreh den Schlüssel, und beide Räder drehen sich in entgegengesetzte Richtungen. Das kleine Rad hat weniger Zähne, darum läuft es etwas schneller. Jeder Finger streicht bei jeder Umdrehung einmal über den Raum zwischen den beiden Wellen.",
    "Zuerst kreuzen die Finger diesen Raum zu verschiedenen Zeiten und verfehlen sich. Aber mit jeder Umdrehung liegt das kleine Rad ein Stück weiter vorn. Nach einigen Umdrehungen kommen beide Finger gleichzeitig in den Raum und stoßen zusammen. Dann kann sich keines der Räder mehr drehen, und der Schlüssel bleibt stehen.",
    "Lass es laufen und sieh zu, wie die Umdrehungen hochzählen, bis sich die Finger treffen. Dann dreht es sich zurück, wenn sich die Feder entspannt, bis sich die Finger von der anderen Seite wieder treffen. Achte darauf, wie nah sich die Finger bei jeder Umdrehung kommen, bevor sie zusammenstoßen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Schlüssel, die Platte, die die Wellen hält, die Größen und die Form der Finger sind erfunden. Die Zähnezahlen sind so gewählt, dass sich die Finger nur alle paar Umdrehungen treffen, darum unterscheiden sich die beiden Räder in der Größe etwas mehr als in Browns Zeichnung. Das Modell hält genau an der Stelle an, an der sich die beiden Finger zum ersten Mal berühren. Die Feder fehlt, darum dreht sich das Modell einfach zurück, um das Entspannen zu zeigen.",
  values: { " turns": " Umdrehungen", "Stopped": "Gestoppt", "Winding": "Aufziehen", "Unwinding": "Entspannen" },
  text: "Andere Abwandlungen des Stopps, deren Arbeitsweise sich leicht im Vergleich mit 212 verstehen lässt."
});
