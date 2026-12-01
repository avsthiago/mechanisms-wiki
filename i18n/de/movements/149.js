M507.tr(149, {
  title: "Kurvenscheiben und Hebel",
  lede: "Zwei ovale Kurvenscheiben drehen sich zusammen auf einer Welle. Jede schiebt einen langen Hebel auf und ab, und der Hebel bewegt eine Stange. Die Welle dreht sich rundherum, während die Stangen auf und ab gleiten.",
  alt: "Zwei lange Hebel, an einem Ende an einem Stift links befestigt. Am anderen Ende hat jeder Hebel ein kleines Rad, das auf einer ovalen Kurvenscheibe liegt. Eine hohe ovale und eine breite ovale Scheibe sitzen auf derselben Welle. Nahe dem Stift hängt von jedem Hebel eine aufrechte Stange, die durch zwei Führungen gleitet.",
  parts: {
    cam: { name: "Ovale Kurvenscheiben", note: "Zwei ovale Platten auf einer Welle. Die Welle sitzt nicht in der Mitte jedes Ovals, also schwingt die Kante beim Drehen hinein und hinaus." },
    lever: { name: "Hebel", note: "Jeder Hebel schwingt auf einem Stift an seinem linken Ende. Er liegt durch sein eigenes Gewicht auf seiner Scheibe, steigt und fällt also mit der Kante der Scheibe." },
    roller: { name: "Räder", note: "Ein kleines Rad am Ende jedes Hebels. Es rollt an der Scheibe entlang. Achte darauf: Es geht bei jeder Umdrehung einmal auf und ab." },
    rod: { name: "Stangen", note: "Jede Stange hängt an ihrem Hebel und gleitet gerade auf und ab in zwei Führungen. Der Hebel schwingt auf einem Bogen, darum gleitet der Stift der Stange in einem Schlitz im Hebel." }
  },
  controls: { oval: { label: "Form der Scheiben", options: { "0.35": "Fast rund", "1": "Mittel", "1.3": "Lang" } } },
  readouts: { up: "Obere Stange", lo: "Untere Stange" },
  how: [
    "Sieh dir das Rad an jedem Hebel an. Es sitzt auf der Kante einer ovalen Scheibe. Die Welle liegt bei jedem Oval auf einer Seite, also bewegt sich die Kante beim Drehen der Scheibe unter dem Rad auf und ab.",
    "Steigt die Kante, hebt sie das Rad, und der Hebel schwingt nach oben. Fällt die Kante, sinkt der Hebel durch sein eigenes Gewicht zurück. Die Stange hängt am Hebel, sie steigt und fällt also mit ihm. Die zwei Scheiben zeigen in verschiedene Richtungen, die zwei Stangen bewegen sich also nicht zusammen.",
    "Das Drehen in eine Richtung mit gleichmäßigem Tempo gibt Stangen, die immer wieder auf und ab gehen. Probiere Fast rund, Mittel und Lang aus und achte darauf, wie weit sich jede Stange bewegt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Maße, die genauen Formen der Ovale, die Welle, der Stift, die Rückplatte, die Führungen und der Sockel sind erfunden. Die zwei Scheiben sitzen nebeneinander auf der Welle, damit jeder Hebel seine eigene hat. Die Hebel werden nur durch ihr Gewicht auf die Scheiben gedrückt. Brown zeichnet die Stangen, als wären sie an den Hebeln befestigt, aber eine Stange, die aufrecht bleibt, kann nicht an einem Hebel befestigt sein, der auf einem Bogen schwingt, darum gleitet der Stift jeder Stange in einem Schlitz. Die Höhen der Hebel werden genau aus den Formen der Scheiben berechnet. Bei den langen Scheiben steigt die Kante manchmal neben dem Rad, und dann liegt der Hebel einen Moment auf der Scheibe auf. Die Wahl der Scheibenform wurde zum Vergleich ergänzt.",
  text: "Gleichförmige Kreisbewegung wird durch die auf die Hebel wirkenden Kurvenscheiben in wechselnde geradlinige Bewegungen der angeschlossenen Stangen umgewandelt."
});
