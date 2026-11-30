M507.tr(215, {
  title: "Uhrenstopp, vierte Art",
  lede: "Eine Sperre, die eine Uhrfeder nur um eine bestimmte Zahl von Umdrehungen aufziehen lässt und dann den Schlüssel blockiert. Ein Stift auf einer runden Platte dreht ein welliges Sternrad pro Umdrehung um einen Schritt weiter. Eine Seite des Sterns ist nicht ausgeschnitten, und genau diese Seite hält den Schlüssel an.",
  alt: "Links eine runde Platte mit einer kleineren Scheibe auf ihrer Fläche. Die Scheibe hat rechts einen tiefen runden Ausschnitt, und mitten im Ausschnitt steht ein roter Stift. Rechts ein Sternrad mit sechs schmalen Schlitzen und welligem Rand. Der Stift sitzt im Schlitz, der der Scheibe am nächsten liegt.",
  parts: {
    drive: { name: "Stiftplatte", note: "Eine runde Platte, vom Schlüssel gedreht. Sie trägt eine Scheibe mit tiefem Ausschnitt und einen Stift mitten im Ausschnitt. Sieh zu, wie der rote Stift den Stern bei jeder Umdrehung einmal weiterschaltet." },
    driven: { name: "Sternrad", note: "Es hat rundherum schmale Schlitze, zwischen den meisten eine flache Mulde. Eine Seite hat keine Mulde und bleibt ganz rund. Der dunkle Streifen zeigt auf diese Seite, die die Sperre ist." },
    crank: { name: "Aufzugsschlüssel", note: "Der Schlüssel, mit dem die Uhr aufgezogen wird. Er sitzt auf dem Vierkant der Welle und dreht die Stiftplatte." }
  },
  readouts: { wound: "Aufgezogen", state: "Schlüssel" },
  how: [
    "Dreh den Schlüssel, und die Platte dreht sich mit. Bei jeder Umdrehung gleitet der Stift einmal in einen Schlitz des Sterns. Er dreht den Stern um einen Schlitz weiter und gleitet wieder heraus. Der Ausschnitt in der Scheibe gibt den Spitzen des Sterns Platz, vorbeizuschwingen.",
    "Die übrige Zeit liegt der runde Rand der Scheibe in einer flachen Mulde des Sterns und hält ihn fest. Eine Seite des Sterns hat keine Mulde. Kommt diese Seite herum, stößt sie direkt hinter dem Ausschnitt an den Rand der Scheibe. Dann kann sich der Schlüssel nicht weiter drehen.",
    "Lass es laufen und sieh zu, wie die Umdrehungen hochzählen, bis der Schlüssel anhält. Dann dreht es sich zurück, wenn sich die Feder entspannt, und dieselbe nicht ausgeschnittene Seite hält es von der anderen Seite an. Zähle die Umdrehungen zwischen den beiden Anschlägen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown sagt nicht, wie dieser Stopp arbeitet. Hier ist er als Stift gedeutet, der ein Sternrad weiterschaltet, wobei die nicht ausgeschnittene Seite als eine der gewölbten Seiten des Sterns gezeichnet ist. Der Schlüssel, die Platte, die die Wellen hält, die Größen und die Tiefe der Mulden sind erfunden. Der Ausschnitt und die Schlitze sind so berechnet, dass der Stift den Stern genau um einen Schlitz weiterschiebt und nichts reibt. Die Feder selbst fehlt, darum dreht sich das Modell einfach zurück, um das Entspannen zu zeigen.",
  values: { " turns": " Umdrehungen", "Stopped": "Gestoppt", "Winding": "Aufziehen", "Unwinding": "Entspannen" },
  text: "Andere Abwandlungen des Stopps, deren Arbeitsweise sich leicht im Vergleich mit 212 verstehen lässt."
});
