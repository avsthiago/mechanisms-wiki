M507.tr(304, {
  title: "Stiftenhemmung",
  lede: "Dieses Hemmungsrad hat statt Zähnen einen Kranz kleiner Stifte auf seiner Fläche. Zwei Paletten an einem Paar schwingender Arme lassen die Stifte einzeln vorbei. Ist ein Stift beschädigt, kann man einen neuen einsetzen. Ein abgebrochener Zahn würde ein ganzes Zahnrad verderben.",
  alt: "Ein großes Rad mit fünf Speichen und einem Kranz kleiner Stifte, die aus dem Rand ragen. Die Stifte links sind halbrund, die Stifte rechts sind dünne Scheiben. Über dem rechten Rand des Rads sitzt auf einem Stift eine runde Nabe. Zwei flache Arme hängen nebeneinander von der Nabe bis zum Rand des Rads. Jeder Arm hat hinter seinem unteren Ende einen kleinen Klotz, und die Stifte des Rads laufen zwischen den beiden Armen nach unten. Ein Pendel hängt an der Nabe.",
  parts: {
    wheel: { name: "Stiftenrad", note: "Ein Gewicht, das nicht gezeigt wird, will es immer im Uhrzeigersinn drehen. Seine Stifte haben zwei Formen. Die Hälfte ist halbrund, die andere Hälfte besteht aus dünnen Scheiben. Achte darauf, wie der rote Stift zwischen den Armen nach unten wandert." },
    arms: { name: "Palettenarme", note: "Zwei Arme an einer Nabe, die oben auf dem Stift schwingt. Ein kleiner Klotz hinter dem Ende jedes Arms ist eine Palette. Der rechte Arm trägt die obere Palette und der linke die untere." },
    pend: { name: "Pendel", note: "Es ist an den Palettenarmen befestigt und schwingt mit ihnen. Seine Länge bestimmt, wie schnell sie schaukeln." }
  },
  controls: { len: { label: "Pendellänge", presets: { "220": "Kurz", "280": "Mittel", "340": "Lang" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Das Rad will sich immer drehen, deshalb wandern die Stifte rechts nach unten. Ein Stift kommt von oben auf die Oberseite der oberen Palette und bleibt dort liegen. Das Rad kann sich nicht bewegen.",
    "Die Paletten schwingen mit dem Pendel. Die Oberseite jeder Palette ist ein Stück eines Kreises um den Stift oben. So kann die Palette unter einem ruhenden Stift entlanggleiten, ohne das Rad zurückzustoßen oder vorrücken zu lassen. Wenn das Ende der Fläche unter dem Stift hervorgleitet, läuft der Stift an dem schrägen Ende hinunter und schiebt die Palette zur Seite. Dieser Stoß hält das Pendel in Schwung. Das Rad rückt ein Stück weiter, bis ein anderer Stift auf der unteren Palette landet. Beim Zurückschwingen geschieht dort dasselbe.",
    "Das Pendel bestimmt das Tempo. Ein langes Pendel schwingt langsamer, darum liegen die Schläge weiter auseinander und das Rad dreht sich langsamer. Probiere Kurz aus, dann Lang, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Brown sagt nur, dass die Stifte zwei Formen haben und dass die Form rechts die bessere ist. Hier führt bei jedem Stift die runde Seite. Die Stifte links in seiner Zeichnung sind halbrund, die Stifte rechts sind dünne Scheiben, die den Paletten mehr Platz lassen. Die genaue Form der Paletten, das Pendel, die Rückplatte und die Maße sind erfunden. Die Paletten sind kleine Klötze hinter den Armen, sodass die Arme selbst vor den Stiften vorbeilaufen. Das Pendel hängt vorn, damit man es sieht. Das Gewicht, das das Rad dreht, fehlt, und sein Zug wird als gleichmäßig angenommen. Die Stifte gleiten ohne Reibung auf den Paletten, und nur das Pendel und das Rad werden ein wenig gebremst.",
  values: { " a min": " pro Minute" },
  text: "Stiftenhemmung, die der Bolzenhemmung in 292 etwas ähnelt. Die Stifte, A und B, des Hemmungsrads haben zwei verschiedene Formen, aber die Form der Stifte auf der rechten Seite ist die bessere. Ein Vorteil dieser Art von Hemmung ist, dass man einen beschädigten Stift leicht ersetzen kann, während bei einem beschädigten Zahn das ganze Rad verdorben ist."
});
