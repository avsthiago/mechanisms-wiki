M507.tr(290, {
  title: "Pendelhemmung",
  lede: "Hier trägt die Pendelstange einen Ring, der ganz um das Hemmungsrad herum hängt. Zwei kleine Absätze im Ring fangen abwechselnd einen Zahn. Bei jedem Schwung des Pendels rückt das Rad um einen halben Zahn weiter.",
  alt: "Ein kleines Rad mit sieben hakenförmigen Zähnen sitzt in einem runden Ring. Der Ring gehört zu einer langen Pendelstange, die an einem Stift weit oben hängt und unterhalb des Rings weitergeht. Zwei kleine Absätze ragen vom Ring nach innen, einer links und einer rechts, auf Höhe der Radmitte.",
  parts: {
    wheel: { name: "Hemmungsrad", note: "Ein Gewicht, das nicht gezeigt wird, will es ständig im Uhrzeigersinn drehen. Achte darauf, wie der rote Zahn schrittweise herumgeht." },
    ring: { name: "Ring und Absätze", note: "Der Ring schwingt mit dem Pendel von Seite zu Seite. Der Absatz auf jeder Seite ist eine Palette. Gleitet ein Absatz unter einen Zahn, gleitet der andere heraus." },
    pend: { name: "Pendel", note: "Die Stange hängt am Stift oben, der Ring sitzt fest in ihrer Mitte, und unten hängt ein Gewicht. Ihre Länge bestimmt das Tempo." }
  },
  controls: { len: { label: "Pendellänge", presets: { "540": "Kurz", "620": "Mittel", "700": "Lang" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag", rec: "Zurückgeschoben" },
  how: [
    "Das Gewicht will das Rad im Uhrzeigersinn drehen. Rechts kommt die Spitze eines Zahns auf die flache Oberseite eines Absatzes herunter und bleibt stehen. Das Rad kann sich nicht bewegen.",
    "Das Pendel schwingt den Ring nach rechts, und der Absatz gleitet unter dem Zahn heraus. Der Zahn läuft das schräge Ende des Absatzes hinunter und schiebt ihn weiter in dieselbe Richtung. Dieser Stoß hält das Pendel in Gang. Das Rad dreht sich, bis links ein Zahn unter den anderen Absatz kommt, der sich gerade hineinbewegt hat. Beim Zurückschwingen geschieht links dasselbe. Die flachen Flächen bewegen den ruhenden Zahn bei jedem Schwung auch ein wenig, sodass das Rad leicht zurückgeschoben wird. Die Zahl bei Zurückgeschoben zeigt, wie weit.",
    "Das Pendel bestimmt das Tempo. Ein langes Pendel schwingt langsamer, deshalb liegen die Schläge weiter auseinander. Probiere Kurz aus, dann Lang, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown gibt außer dem Namen keine Beschreibung, deshalb ist die Arbeitsweise der Absätze aus dem Bild abgeleitet. Die schrägen Enden der Absätze, das Gewicht am unteren Ende der Stange, der Stift oben, die Rückplatte und die Größen sind erfunden. Die Rücken der Zähne sind stärker ausgehöhlt als gezeichnet, damit die Absätze Platz haben. Das Gewicht, das das Rad dreht, fehlt, und sein Zug wird als gleichmäßig angenommen. Die Zähne gleiten ohne Reibung auf den Absätzen, und nur das Pendel und das Rad werden ein wenig gebremst.",
  values: { " a min": " pro Minute" },
  text: "Eine andere Art der Pendelhemmung."
});
