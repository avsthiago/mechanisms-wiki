M507.tr(303, {
  title: "Ruhende Pendelhemmung",
  lede: "Ein Gewicht will das Zahnrad einer Uhr drehen. Zwei Paletten an einem schaukelnden Rahmen lassen bei jedem Pendelschwung einen Zahn vorbei. Zwischen den Schritten steht das Rad völlig still und wird nie zurückgestoßen. Deshalb heißt die Hemmung ruhend, und deshalb geht die Uhr so genau.",
  alt: "Ein Rad mit kurzen, stumpfen Zähnen ringsum und vier Speichen. Über dem Rad sitzt ein Stift. Zwei gerade Arme spreizen sich vom Stift nach unten, einer zu jeder Seite, wie ein umgedrehtes V. Jeder Arm endet in einem kleinen, gebogenen Klotz, der zu den Zähnen hin zeigt. Ein Pendel hängt am selben Stift, vorn über das Rad hinunter.",
  parts: {
    wheel: { name: "Hemmungsrad", note: "Ein Gewicht, das nicht gezeigt wird, will es immer im Uhrzeigersinn drehen. Achte auf den roten Zahn. Er rückt einen Schritt vor und steht dann völlig still." },
    anchor: { name: "Palettenrahmen", note: "Zwei Arme, die oben am Stift hängen und mit dem Pendel schaukeln. Der gebogene Klotz am Ende jedes Arms ist eine Palette. Die beiden Paletten fangen abwechselnd einen Zahn." },
    pend: { name: "Pendel", note: "Es ist am Palettenrahmen befestigt und schwingt mit ihm. Seine Länge bestimmt, wie schnell der Rahmen schaukelt." }
  },
  controls: { len: { label: "Pendellänge", presets: { "270": "Kurz", "310": "Mittel", "350": "Lang" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Das Gewicht will das Rad im Uhrzeigersinn drehen. Die Spitze eines Zahns landet auf der gebogenen Fläche einer Palette und bleibt dort liegen. Das Rad kann sich nicht bewegen.",
    "Jede Ruhefläche ist ein Stück eines Kreises um den Stift oben. An der linken Palette ist es die Außenfläche, an der rechten Palette die Innenfläche. Wenn der Rahmen schaukelt, gleitet die Fläche also am Zahn vorbei, ohne ihn zurückzustoßen oder vorrücken zu lassen. Das Rad bleibt völlig still. Wenn das Ende der Fläche frei wird, läuft der Zahn an dem kurzen schrägen Ende entlang und schiebt die Palette zur Seite. Dieser Stoß hält das Pendel in Schwung. Dann landet ein Zahn auf der anderen Seite auf der anderen Palette.",
    "Das Pendel bestimmt das Tempo. Ein langes Pendel schwingt langsamer, darum liegen die Schläge weiter auseinander. Probiere Kurz aus, dann Lang, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Die Rückplatte, der Sockel, das Pendelgewicht und die Maße sind erfunden. Die Zähne sind Keile mit schmaler flacher Spitze, wo Brown eckige Stifte zeichnete, und die Paletten sind schlanker, damit eine Palette zwischen zwei Zähne passt. Brown zeichnet das Pendel zweimal, einmal gerade hängend und einmal zur Seite ausgeschwungen. Hier ist es ein einziges Pendel, das schwingt. Es hängt vorn, damit man es sieht. Das Gewicht, das das Rad dreht, fehlt, und sein Zug wird als gleichmäßig angenommen. Die Zähne gleiten ohne Reibung auf den Paletten, und nur das Pendel und das Rad werden ein wenig gebremst.",
  values: { " a min": " pro Minute" },
  text: "Eine ruhende Pendelhemmung. Die Innenfläche der Palette, E, und die Außenfläche von D sind konzentrisch zur Achse, um die die Paletten schwingen, und deshalb gibt es keinen Rückstoß."
});
