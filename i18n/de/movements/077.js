M507.tr(77, {
  title: "Hebel mit zwei Sperrklinken",
  lede: "Ein Hebel wippt neben einem Rad mit einem Kranz aus Stiften hin und her. Zwei Stangen hängen am Hebel und schieben die Stifte herum. Bei jedem Schwung schiebt eine, das Rad dreht sich also fast die ganze Zeit in dieselbe Richtung.",
  alt: "Ein Rad mit vier Speichen und einem Kranz kurzer Stifte nahe am Rand. Rechts davon steht ein senkrechter Hebel, der sich auf einem Stift nahe seiner Mitte dreht. Zwei Stangen laufen vom Hebel zum Rad, eine von oberhalb des Stifts und eine von unterhalb, und jede endet in einer hakenförmigen Spitze zwischen den Stiften.",
  parts: {
    lever: { name: "Hebel", note: "Wippt auf einem Stift hin und her. Eine Stange ist oberhalb des Stifts angelenkt und eine unterhalb, ihre Enden bewegen sich also in entgegengesetzte Richtungen." },
    wheel: { name: "Rad mit Stiften", note: "Dreht sich auf seiner eigenen Welle. Ein Kranz kurzer Stifte ragt aus seiner Fläche. Achte auf die rote Speiche, um zu sehen, dass sie immer nur in eine Richtung geht." },
    pawl: { name: "Sperrklinken", note: "Zwei Stangen mit hakenförmiger Spitze, Sperrklinken. Jede Spitze schiebt bei einem Schwung einen Stift und gleitet beim nächsten über die Stifte zurück. Die schiebende wird rot." }
  },
  controls: { swing: { label: "Ausschlag des Hebels", presets: { "15": "Winzig", "40": "Mittel", "60": "Weit" } } },
  speed: { label: "Wipp-Geschwindigkeit", unit: " pro Minute" },
  readouts: { lev: "Hebel", turns: "Rad" },
  how: [
    "Der Hebel wippt auf seinem Stift hin und her. Die obere Stange ist oberhalb des Stifts angelenkt und die untere unterhalb. Wenn sich die eine Stange nach links bewegt, bewegt sich die andere also nach rechts.",
    "Jede Stange endet in einer hakenförmigen Spitze, die zwischen den Stiften ruht. Eine leichte Feder hält sie unten. Wenn sich eine Stange nach links bewegt, schiebt die flache Vorderseite ihrer Spitze einen Stift und dreht das Rad. Wenn sie sich nach rechts bewegt, reitet die schräge Rückseite ihrer Spitze über die Stifte hinter ihr und fällt in die nächste Lücke. Während die eine Stange zurückgleitet, schiebt die andere. Das Rad dreht sich also bei beiden Schwüngen, mit nur einer kurzen Pause, wenn der Hebel die Richtung wechselt.",
    "Die Stange, die gerade schiebt, wird rot. Probiere Winzig aus. Die Spitzen gleiten nicht mehr an einem Stift vorbei zurück, also bewegt sich das Rad kaum. Probiere dann Weit aus und sieh zu, wie es fast ohne Halt läuft."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nicht, wie die Stangen das Rad fassen. Hier sind die Kreise in seiner Zeichnung kurze Stifte, und jede Stange endet in einer hakenförmigen Spitze, die zwischen sie fällt. Der erhabene Ring, auf dem die Spitzen ruhen, die Federn, die Platte und der Sockel, die Zahl der Stifte und alle Größen sind erfunden.",
  values: { " turns": " Umdrehungen" },
  text: "Das Schwingen des Hebels C um den Drehpunkt A erzeugt mittels der beiden Sperrklinken, die abwechselnd wirken, eine Drehbewegung des Rades B. Dies ist beinahe eine stetige Bewegung."
});
