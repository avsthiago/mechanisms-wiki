M507.tr(292, {
  title: "Stifthemmung",
  lede: "Diese Hemmung wurde für große Uhren gebaut, etwa die Uhr in einem Turm. Kleine Stifte ragen von beiden Seiten eines Rades ab. Zwei Paletten an einem schwingenden Rahmen, eine vor dem Rad und eine dahinter, lassen die Stifte einzeln vorbei.",
  alt: "Ein großes Rad mit einem Kranz aus kleinen Stiften am Rand, auf beiden Seiten. Ein Stift weit über dem Rad trägt zwei lange Arme, die zum rechten Rand des Rades hinunterreichen. Jeder Arm endet in einem kurzen gebogenen Block, einer vor dem Rand und einer dahinter. Ein Pendel hängt am selben Stift.",
  parts: {
    wheel: { name: "Stiftrad", note: "Ein Gewicht, das nicht gezeigt wird, will es ständig im Uhrzeigersinn drehen. Es hat vorn und hinten denselben Kranz aus Stiften. Achte auf den roten Stift, um zu sehen, wie es weiterrückt." },
    arms: { name: "Palettenarme", note: "Zwei fest verbundene Arme, die auf dem Stift oben schwingen. Der Block am Ende jedes Arms ist eine Palette. Eine arbeitet an den vorderen Stiften und die andere an den hinteren." },
    pend: { name: "Pendel", note: "An den Palettenarmen befestigt und schwingt mit ihnen. Seine Länge bestimmt, wie schnell sie wippen." }
  },
  controls: { len: { label: "Pendellänge", presets: { "220": "Kurz", "280": "Mittel", "340": "Lang" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Das Rad will sich immer drehen. Ein Stift läuft gegen die gebogene Fläche einer Palette und ruht dort, deshalb kann sich das Rad nicht bewegen.",
    "Die Paletten schwingen mit dem Pendel. Jede gebogene Fläche ist ein Stück eines Kreises um den Stift oben. So kann die Palette unter einem ruhenden Stift entlanggleiten, ohne das Rad zurückzuschieben oder vorwärts kriechen zu lassen. Gleitet das Ende der Fläche unter dem Stift weg, läuft der Stift das schräge Ende hinunter und schiebt die Palette zur Seite. Dieser Stoß hält das Pendel in Gang. Das Rad rückt ein Stück weiter, bis ein Stift auf seiner anderen Seite auf der anderen Palette landet.",
    "Das Pendel bestimmt das Tempo. Ein langes Pendel schwingt langsamer, deshalb liegen die Schläge weiter auseinander, und das Rad dreht sich langsamer. Probiere Kurz aus, dann Lang, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die einen Teil des Rades und die beiden Paletten zeigt. Der Rest des Rades, das Pendel, die Rückplatte und die Größen sind erfunden. Die Stifte sind hier halbrund. Das Pendel hängt davor, damit man es sehen kann. Das Gewicht, das das Rad dreht, fehlt, und sein Zug wird als gleichmäßig angenommen. Die Stifte gleiten ohne Reibung auf den Paletten, und nur das Pendel und das Rad werden ein wenig gebremst.",
  values: { " a min": " pro Minute" },
  text: "Stifthemmung, in großen Uhren verwendet. Eine Palette, B, arbeitet vor dem Rad und die andere dahinter. Die Stifte sind auf dieselbe Weise angeordnet und ruhen abwechselnd auf der vorderen oder der hinteren Palette. Da die Kurve der Paletten ein von F aus beschriebener Bogen ist, ist dies eine Ruhe- oder Dead-beat-Hemmung."
});
