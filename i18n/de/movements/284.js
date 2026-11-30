M507.tr(284, {
  title: "Vorschub eines Sägebetts",
  lede: "Das schiebt das Bett einer Sägemaschine Stück für Stück vorwärts, damit der Stamm darauf an die Säge herangeführt wird. Eine sich drehende Kurbel wiegt einen Hebel. Eine Sperrklinke am Hebel zieht bei jedem Schwung ein Zahnrad um einen oder zwei Zähne weiter.",
  alt: "Ein langes Bett mit einer Zahnstange unter der Vorderkante ruht auf einem Gestell. Davor dreht sich ein großes Rad mit Sägezähnen und vier Speichen, dahinter ein kleines Zahnrad, das in die Zahnstange greift. Eine Kurbel unten rechts treibt eine lange Stange hinauf zu einem L-förmigen Hebel, der oben links angelenkt ist. Eine gebogene Sperrklinke hängt am aufrechten Arm des Hebels und hakt rechts am Rad ein. Eine kurze Haltesperrklinke links ruht auf den Zähnen.",
  parts: {
    crank: { name: "Kurbel und Pleuelstange", note: "Die Kurbel dreht sich gleichmäßig. Ihre Pleuelstange zieht den waagerechten Arm des Hebels nach unten und schiebt ihn wieder nach oben." },
    lever: { name: "Winkelhebel", note: "Ein L-förmiger Hebel, an seiner Ecke angelenkt, Winkelhebel genannt. Sein waagerechter Arm geht auf und ab, sodass sein aufrechter Arm nach links und rechts schwingt. Eine Schraube im aufrechten Arm bestimmt, wo die Sperrklinke hängt." },
    catch: { name: "Sperrklinke", note: "Ein gebogener Haken, Sperrklinke genannt, der am Winkelhebel hängt. Seine Spitze fällt in die Zähne und zieht das Rad herum, dann gleitet sie über sie zurück. Sieh zu, wie sie arbeitet." },
    wheel: { name: "Sperrrad und Zahnrad", note: "Ein Rad mit Sägezähnen, Sperrrad genannt. Ein kleines Zahnrad auf derselben Welle dahinter dreht sich mit." },
    click: { name: "Haltesperrklinke", note: "Ein kurzer Anschlag, Haltesperrklinke genannt, der auf den Zähnen ruht. Er lässt das Rad vorwärts laufen und hält es davon ab zurückzurutschen, während die Sperrklinke zurückgeht." },
    bed: { name: "Bett und Zahnstange", note: "Das Bett gleitet am Gestell entlang. Die Zahnstange unter seiner Kante wird vom kleinen Zahnrad angetrieben, sodass das Bett nach links wandert." }
  },
  controls: { h: { label: "Klinkenstift unter dem Gelenk", presets: { "52": "Kurz", "75": "Wie gezeichnet", "103": "Lang" } } },
  speed: { label: "Kurbelgeschwindigkeit", unit: " U/min" },
  readouts: { feed: "Letzter Zug", bed: "Bett vorgeschoben" },
  how: [
    "Die Kurbel dreht sich, und ihre Stange zieht den waagerechten Arm des Winkelhebels nach unten und schiebt ihn dann nach oben. So schwingt der aufrechte Arm nach links und rechts. Die Sperrklinke hängt an diesem Arm. Schwingt der Arm nach links, wird die Sperrklinke nach oben gezogen, und ihre Spitze zieht einen Zahn des Rades mit.",
    "Schwingt der Arm zurück, gleitet die Spitze über die schrägen Rücken der Zähne nach unten und fällt hinter einem neuen ein. Die Haltesperrklinke links verhindert, dass das Rad mit zurückgeht. Das kleine Zahnrad auf der Welle des Rades rollt auf der Zahnstange, sodass sich das Bett nach jeder Umdrehung der Kurbel ein Stück weiterbewegt.",
    "Die Schraube bestimmt, wie weit unter dem Gelenk die Sperrklinke hängt. Weiter unten schwingt der Arm weiter, sodass die Sperrklinke jedes Mal mehr Zähne zieht. Probiere die kurze Einstellung aus und sieh, wie die Sperrklinke hin und her gleitet, ohne das Rad zu bewegen. Probiere dann die lange."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Gestell, die Bahnen, auf denen das Bett gleitet, die Bolzen und die Zahl der Zähne sind erfunden. Browns Schraube wird als eine gelesen, die den Klinkenstift in einem Schlitz im aufrechten Arm hebt und senkt. Das, was die Kurbel dreht, fehlt. Erreicht das Bett das Ende seines Wegs, setzt das Modell es an den Anfang zurück.",
  values: { " tooth": " Zahn", " teeth": " Zähne" },
  text: "Stellt eine Vorschubvorrichtung für das Bett einer Sägemaschine dar. Durch die Umdrehung der Kurbel im unteren Teil der Abbildung wird eine abwechselnde Bewegung auf den waagerechten Arm des Winkelhebels übertragen, dessen Drehpunkt bei a liegt, nahe der linken oberen Ecke der Abbildung. Dadurch wird die Bewegung auf die Klinke übertragen, die am senkrechten Arm des Hebels befestigt ist, und die Klinke überträgt die Bewegung auf das Sperrrad, auf dessen Welle ein gezahntes Ritzel sitzt, das in die Zahnstange greift, die an der Seite des Schlittens befestigt ist. Der Vorschub wird durch eine Schraube im Winkelhebel verändert."
});
