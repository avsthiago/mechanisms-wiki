M507.tr(360, {
  title: "Balken, Trommel und Sperrklinkenwerk",
  lede: "Ein Balken wippt hin und her, aber das große Rad dahinter dreht sich nur in eine Richtung. Eine Schnur vom Balken dreht eine Trommel hin und her, und eine kleine Klinke an der Trommel, Sperrklinke genannt, schiebt ein Zahnrad, Sperrrad genannt, in eine Richtung herum. So wird eine Wippbewegung in eine gleichmäßige Drehung verwandelt.",
  alt: "Ein Balken mit einem gebogenen Stück an jedem Ende wippt oben auf einem senkrechten Pfosten. Eine Schnur vom rechten Ende läuft nach unten um eine Trommel. In der Trommel sitzt ein Zahnrad, auf dessen Zähne eine Klinke drückt, und dahinter dreht sich ein großes Speichenrad. Ein Gewicht hängt an einer Schnur am linken Ende.",
  parts: {
    beam: { name: "Wippbalken", note: "Wippt oben auf dem Pfosten. Ein gebogenes Stück an jedem Ende lässt die Schnüre sich ohne Knick herumlegen." },
    rope: { name: "Schnüre", note: "Die rechte Schnur läuft um die Trommel. Die linke Schnur trägt eine Kugel, die gerade nach unten hängt." },
    drum: { name: "Trommel", note: "Die Trommel sitzt lose auf der Welle. Die Schnur dreht sie hin und her, und sie trägt die Sperrklinke." },
    pawl: { name: "Sperrklinke", note: "Eine kleine Klinke, fest an der Trommel. Sie schiebt das Sperrrad in die eine Richtung und rutscht in der anderen über die Zähne zurück." },
    ratchet: { name: "Sperrrad", note: "Ein Rad mit schrägen Zähnen, fest auf der Welle. Die Sperrklinke schiebt es in die eine Richtung und klickt in der anderen über seine Zähne. Achte darauf." },
    wheel: { name: "Großes Rad und Welle", note: "Schwer, deshalb dreht es sich weiter, wenn es einmal läuft, während die Sperrklinke zurückrutscht." }
  },
  controls: { sw: { label: "Wie weit der Balken wippt", presets: { 8: "Klein", 14: "Mittel", 20: "Groß" } } },
  readouts: { b: "Balken", d: "Trommel", f: "Großes Rad" },
  speed: { label: "Balken wippt", unit: " pro min" },
  how: [
    "Achte auf die Schnur am rechten Ende des Balkens. Wenn dieses Ende nach oben geht, zieht die Schnur die Trommel in die eine Richtung. Wenn es nach unten geht, dreht sich die Trommel zurück. Die Trommel wippt immer nur.",
    "Die Sperrklinke ist an der Trommel befestigt und liegt an den Zähnen des Sperrrads an. In der einen Richtung schiebt sie einen Zahn und dreht das Rad und das große Rad mit. Zurück gleitet sie mit einem Klick über die Zähne und lässt das Rad in Ruhe. Das schwere große Rad dreht sich dazwischen weiter.",
    "Probiere ein kleines Wippen aus, dann ein großes. Ein größeres Wippen dreht die Trommel weiter, sodass die Sperrklinke bei jedem Hub mehr Zähne schiebt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Balken wird von einer unsichtbaren Hand oder Kurbel gewippt. Der Pfosten, der Sockel und die beiden Lager wurden hinzugefügt, damit alles steht, und die Maße, die Zahl der Zähne und die Reibung am großen Rad sind erfunden. Die Schnur ist an beiden Enden festgebunden, deshalb hängt die Kugel nur da und folgt dem linken Ende des Balkens.",
  text: "Fortlaufende Drehbewegung aus einer schwingenden. Wird der Balancier in Schwingung versetzt, so gibt die Trommel, an der die Schnur befestigt ist und die lose auf der Schwungradwelle arbeitet, dieser Welle über die Sperrklinke und das Sperrrad Bewegung, wobei die Sperrklinke an der Trommel befestigt ist und das Sperrrad fest auf der Welle sitzt."
});
