M507.tr(78, {
  title: "Hebel mit zwei Sperrklinken, zweite Form",
  lede: "Ein Griff oben auf einem Ständer wippt auf und ab. Zwei hakenförmige Arme hängen daran und ziehen an den Zähnen eines Rades. Der eine zieht, wenn der Griff nach unten geht, der andere, wenn er hochkommt, das Rad dreht sich also immer in eine Richtung.",
  alt: "Ein Ständer in der Form des Buchstabens A hält ein großes Rad mit schrägen Zähnen. Ein kurzer Hebel wippt auf einem Stift oben am Ständer, mit einem langen Griff nach rechts. Zwei hakenförmige Arme hängen an den Enden des Hebels und fassen die Zähne, einer an der linken Seite des Rades und einer nahe der Oberseite.",
  parts: {
    lever: { name: "Hebel und Griff", note: "Wippt auf einem Stift oben am Ständer. Wenn der Griff nach unten geht, geht das linke Ende des Hebels nach oben." },
    wheel: { name: "Sperrrad", note: "Ein Rad mit schrägen Zähnen, ein Sperrrad. Achte auf den roten Streifen, um zu sehen, dass es sich nur in eine Richtung dreht." },
    pawl: { name: "Sperrklinken", note: "Zwei hakenförmige Arme, Sperrklinken. Jede zieht bei einem Hub einen Zahn und gleitet beim nächsten über die Zähne zurück. Die ziehende wird rot." }
  },
  controls: { swing: { label: "Ausschlag des Griffs", presets: { "30": "Klein", "55": "Weit" } } },
  speed: { label: "Wipp-Geschwindigkeit", unit: " pro Minute" },
  readouts: { lev: "Griff", turns: "Rad" },
  how: [
    "Drücke den Griff nach unten, und der Hebel kippt auf seinem Stift. Sein linkes Ende geht nach oben, und das rechte Ende nahe dem Stift geht nach unten. Hebst du den Griff, passiert das Gegenteil.",
    "Jedes Ende des Hebels trägt einen hakenförmigen Arm, eine Sperrklinke. Ihr Haken sitzt hinter einem Zahn. Die linke Sperrklinke zieht einen Zahn an der linken Seite hinauf, wenn der Griff nach unten geht. Die obere Sperrklinke zieht einen Zahn über die Oberseite, wenn der Griff hochkommt. Beide Züge drehen das Rad in dieselbe Richtung. Während die eine Sperrklinke zieht, gleitet die andere über die schrägen Zähne zurück und rastet in eine neue Lücke ein.",
    "Die Sperrklinke, die gerade zieht, wird rot. Die linke Sperrklinke hängt fast senkrecht nach unten, also zieht sie weiter als die obere. Probiere Klein aus. Die obere Sperrklinke gleitet nie weit genug zurück, um einen Zahn zu fassen, also wartet das Rad beim Aufwärtshub. Probiere dann Weit aus und sieh zu, wie sich beide Sperrklinken die Arbeit teilen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt eine Seite des Ständers. Eine zweite Seite hinter dem Rad und ein Sockel wurden hinzugefügt, um die Welle zu halten. Das Rad wurde breit gemacht, damit die zwei Sperrklinken nebeneinander sitzen und aneinander vorbeigehen können. Die Form der Haken, die Zähnezahl und alle Größen sind erfunden. In einer echten Maschine würde eine leichte Feder jeden Haken gegen die Zähne drücken.",
  values: { " turns": " Umdrehungen" },
  text: "Eine Abwandlung von 77."
});
