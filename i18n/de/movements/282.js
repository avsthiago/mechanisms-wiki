M507.tr(282, {
  title: "Geschlitzte Stange, Segment und Zahnstangen",
  lede: "Eine drehende Scheibe wiegt eine lange, senkrechte Stange von Seite zu Seite. Ihr unteres Ende schiebt eine Zahnstange hin und her. Ihr oberes Ende zieht eine Schnur, die ein Gewicht hebt und senkt. Eine gleichmäßige Drehung wird zu zwei Hin- und Herbewegungen zugleich.",
  alt: "Ein Gestell aus zwei Ständern mit einem gebogenen Oberteil. Davor hat eine lange Stange, nahe dem Boden angelenkt, einen Schlitz. Ein Stift an einer Scheibe dahinter läuft im Schlitz. Zähne an einem Fächer am Fuß der Stange greifen in eine Zahnstange, die quer am Fuß des Gestells liegt. Eine Schnur vom oberen Ende der Stange läuft über eine Rolle rechts zu einem hängenden Gewicht.",
  parts: {
    disc: { name: "Scheibe", note: "Dreht sich gleichmäßig auf ihrer Welle. Sie hat drei Löcher für ihren Stift, in unterschiedlichen Abständen von der Mitte." },
    pin: { name: "Stift", note: "Steht aus der Scheibe heraus und läuft beim Kreisen im Schlitz der Stange auf und ab. Sieh zu, wie er die Stange von Seite zu Seite schiebt." },
    bar: { name: "Geschlitzte Stange", note: "Wiegt auf einem Stift nahe ihrem Fuß. Der Fächer aus Zähnen an ihrem unteren Ende heißt Segment. Ein Stift nahe oben läuft im gebogenen Schlitz des Gestells und hält sie ruhig." },
    rack: { name: "Gezahnte Stange", note: "Eine Stange mit Zähnen an der Oberseite, Zahnstange genannt. Das Segment rollt darauf ab und schiebt sie durch ihre Führungen hin und her." },
    weight: { name: "Schnur und Gewicht", note: "Die Schnur ist am oberen Ende der Stange festgebunden. Neigt sich die Stange von der Rolle weg, steigt das Gewicht, und neigt sie sich zurück, sinkt es." }
  },
  controls: { r: { label: "Loch für den Stift", options: { "30": "Innen", "45": "Mitte", "60": "Außen" } } },
  readouts: { tilt: "Stange", rack: "Zahnstange" },
  how: [
    "Der Stift an der Scheibe läuft im Kreis. Er sitzt in einem langen Schlitz in der Stange, kann also entlang der Stange gleiten, aber nicht quer dazu. Schwingt er zu einer Seite, schiebt er die Stange mit. Die Stange wiegt auf dem Stift nahe ihrem Fuß hin und her.",
    "Die beiden Enden der Stange bewegen sich in entgegengesetzte Richtungen. Neigt sich das obere Ende nach links, schwingt der Zahnfächer unten nach rechts und rollt die Zahnstange nach rechts. Gleichzeitig zieht das obere Ende die Schnur von der Rolle weg, und das Gewicht steigt. Das obere Ende ist viel weiter vom Drehpunkt entfernt als die Zähne, deshalb legt es einen viel weiteren Weg zurück.",
    "Die Scheibe dreht sich die ganze Zeit gleich schnell, die Stange aber nicht. Am schnellsten ist sie, wenn der Stift die Mitte passiert, und an jedem Ende wird sie bis zum Stillstand langsamer. Probiere das innere Loch aus, dann das äußere, und vergleiche, wie weit sich die Zahnstange und das Gewicht bewegen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Schienen, die die Welle der Scheibe und den Drehpunkt der Stange tragen, die Führungen für die Zahnstange und der Halter für die Rolle sind erfunden. Brown zeigt nur ein Stiftloch in der Scheibe, die anderen beiden wurden für den Regler hinzugefügt. Der gebogene Schlitz im oberen Teil des Gestells wird als Führung für einen Stift an der Stange gelesen. Das Gewicht hängt etwas tiefer als gezeichnet, damit es nie die Rolle erreicht.",
  values: {},
  text: "Durch die Umdrehung der Scheibe, in der ein Stift befestigt ist, der in einem Schlitz der aufrechten Stange arbeitet, die sich auf einem Mittelpunkt nahe dem Boden dreht, werden beide Enden der Stange zu einer Bewegung gebracht. Das gezahnte Segment erzeugt eine abwechselnde geradlinige Bewegung in der waagerechten Stange unten und auch eine abwechselnde senkrechte Bewegung des Gewichts."
});
