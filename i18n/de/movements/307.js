M507.tr(307, {
  title: "Dreibeinhemmung mit Anschlägen",
  lede: "Ein Gewicht will ein Rad mit drei langen Zähnen drehen. Zwei kleine Anschläge am Pendel fangen abwechselnd einen langen Zahn auf und halten das Rad an. Jedes Mal, wenn ein Anschlag loslässt, gibt ein kurzer Zahn nahe der Nabe dem Pendel einen kleinen Stoß.",
  alt: "Das untere Ende eines Pendels in Form einer Flasche, mit einer langen Öffnung quer darin. Davor sitzt ein Rad mit drei langen, dünnen Zähnen. Die Spitze des linken Zahns steht unter einem kleinen Klotz am Pendel, und ein zweiter Klotz sitzt rechts auf gleicher Höhe. Nahe der Nabe sitzen drei kurze Zähne, mit einem kleinen Klotz knapp darüber und einem knapp darunter.",
  parts: {
    wheel: { name: "Hemmungsrad", note: "Ein Gewicht, das nicht gezeigt wird, will es immer im Uhrzeigersinn drehen. Es hat drei lange Zähne, die von den Anschlägen aufgefangen werden, und drei kurze Zähne nahe der Nabe, die den Stoß geben. Achte auf den roten Zahn." },
    pallet: { name: "Paletten", note: "Zwei kleine Klötze am Pendel, einer über der Nabe und einer darunter. Ein kurzer Zahn schiebt jedes Mal einen von ihnen, wenn das Rad losgelassen wird." },
    stop: { name: "Anschläge", note: "Zwei höhere Klötze am Pendel, auf jeder Seite einer. Sie fangen abwechselnd die Spitze eines langen Zahns auf und halten das Rad still." },
    pend: { name: "Pendel", note: "Es hängt an einem Stift und trägt die Anschläge und die Paletten. Die Welle des Rads läuft durch seine lange Öffnung. Seine Länge bestimmt, wie schnell es schwingt." }
  },
  controls: { len: { label: "Pendellänge", presets: { "350": "Kurz", "385": "Mittel", "420": "Lang" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Das Rad will sich im Uhrzeigersinn drehen. Die Spitze eines langen Zahns wird von einem Anschlag am Pendel aufgefangen, und das Rad steht still. Die Fläche des Anschlags ist ein Stück eines Kreises um den Stift des Pendels. Darum kann der Anschlag an der Spitze entlanggleiten, ohne das Rad zu bewegen.",
    "Schwingt das Pendel durch die Mitte, gleitet der Anschlag von der Spitze ab, und das Rad ist frei. Ein kurzer Zahn nahe der Nabe läuft gegen eine Palette und schiebt sie in die Richtung, in die das Pendel schon geht. Dieser Stoß hält das Pendel in Schwung. Dann rutscht der kurze Zahn vorbei, und der nächste lange Zahn landet auf dem anderen Anschlag. Beim Zurückschwingen bekommt die andere Palette den Stoß.",
    "Das Pendel bestimmt das Tempo. Ein langes Pendel schwingt langsamer, darum liegen die Schläge weiter auseinander. Probiere Kurz aus, dann Lang, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das obere Ende des Pendels, das Pendelgewicht, die Rückplatte und die Maße sind erfunden. Das Pendel ist hier viel kürzer als ein echtes. Deshalb sind die beiden Anschläge geneigt, wo die Zeichnung sie waagerecht zeigt, und die langen Zähne sind am Ende nach vorn gebogen, damit nur ihre Spitzen die Anschläge berühren. In der Zeichnung sind die Zähne gerade. Das Gewicht, das das Rad dreht, fehlt, und sein Zug wird als gleichmäßig angenommen. Die Zähne gleiten ohne Reibung auf den Anschlägen und Paletten, und nur das Pendel und das Rad werden ein wenig gebremst.",
  values: { " a min": " pro Minute" },
  text: "Eine Abwandlung der vorigen mit langen Haltezähnen, D und E. A und B sind die Paletten."
});
