M507.tr(212, {
  title: "Genfer Stopp",
  lede: "Eine Sperre, die eine Uhrfeder nur um eine bestimmte Zahl von Umdrehungen aufziehen lässt und dann den Schlüssel blockiert. Ein Rad mit einem Finger dreht ein Sternrad pro Umdrehung um einen Schritt weiter. Eine Seite des Sterns ist nicht ausgeschnitten, und genau diese Seite hält ihn an.",
  alt: "Unten eine große runde Scheibe mit einem kurzen roten Finger am Rand, darüber ein Sternrad mit fünf Schlitzen. Zwischen zwei Schlitzen, oben rechts, ist der Stern nicht ausgehöhlt, sondern hat einen vollen runden Rand. Ein Aufzugsschlüssel sitzt vorne auf der Scheibe.",
  parts: {
    drive: { name: "Fingerrad", note: "Eine runde Scheibe mit einem Finger am Rand, vom Schlüssel gedreht. Sieh zu, wie der rote Finger das Sternrad bei jeder Umdrehung einmal weiterschaltet." },
    driven: { name: "Sternrad", note: "Es hat für jeden Schritt einen Schlitz, zwischen den meisten liegt eine Mulde. Eine Seite hat keine Mulde und bleibt rund. Der dunkle Streifen zeigt auf diese nicht ausgeschnittene Seite, die die Sperre ist." },
    crank: { name: "Aufzugsschlüssel", note: "Der Schlüssel, mit dem die Uhr aufgezogen wird. Er dreht das Fingerrad zusammen mit der Federwelle." }
  },
  readouts: { wound: "Aufgezogen", state: "Schlüssel" },
  how: [
    "Dreh den Schlüssel, und die runde Scheibe dreht sich mit. Bei jeder Umdrehung rutscht ihr Finger einmal in einen Schlitz des Sternrades. Er schiebt den Stern um einen Schlitz weiter und gleitet wieder heraus. Dazwischen liegt der runde Rand der Scheibe in einer Mulde des Sterns und hält ihn fest.",
    "Eine Seite des Sterns hat keine Mulde. Dort ist der Rand voll rund. Wenn diese Seite an der Scheibe vorbeischwingen soll, stößt sie an den Rand der Scheibe und kommt nicht weiter. Also bleibt der Schlüssel nach einigen Umdrehungen stehen, und die Feder kann nicht zu fest aufgezogen werden.",
    "Lass es laufen und sieh zu, wie die Umdrehungen hochzählen, bis der Schlüssel anhält. Dann dreht er sich in die andere Richtung zurück, wenn sich die Feder entspannt, bis die nicht ausgeschnittene Seite ihn von der anderen Seite wieder anhält. Zähle die Umdrehungen zwischen den beiden Anschlägen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Schlüssel, die Platte, die die Wellen hält, und die Größen sind erfunden. Die Mulden, die Schlitze und die Aussparungen neben dem Finger sind so berechnet, dass der Finger den Stern genau um einen Schlitz weiterschiebt und nichts reibt. Das Modell hält genau an der Stelle an, an der die nicht ausgeschnittene Seite die Scheibe zum ersten Mal berührt. Die Feder selbst fehlt, darum dreht sich das Modell einfach zurück, um das Entspannen zu zeigen.",
  values: { " turns": " Umdrehungen", "Stopped": "Gestoppt", "Winding": "Aufziehen", "Unwinding": "Entspannen" },
  text: "Das, was man den „Genfer Stopp“ nennt, wird in Schweizer Uhren verwendet, um die Zahl der Umdrehungen beim Aufziehen zu begrenzen. Der gewölbte, gekrümmte Teil a, b des Rades B dient als Anschlag."
});
