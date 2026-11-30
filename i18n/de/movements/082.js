M507.tr(82, {
  title: "Tretschemel und Sperrrad",
  lede: "Zwei Trittbretter, Tretschemel genannt, werden abwechselnd nach unten gedrückt. Jedes zieht an einem Arm, der ein gezahntes Rad herumzieht. Ein Tretschemel arbeitet, während der andere steigt, das Rad dreht sich also fast ohne Halt in eine Richtung.",
  alt: "Links steht ein großes Rad mit schrägen Zähnen. Zwei Arme schwingen auf seiner Welle und reichen nach rechts, jeder mit einem Hakenfinger, der auf den Zähnen ruht. Von jedem Arm hängt eine Stange zu einem von zwei langen Tretschemeln, die links angelenkt sind. Ein Riemen verbindet die Tretschemel über eine kleine Rolle auf einem Ständer rechts.",
  parts: {
    treadles: { name: "Tretschemel", note: "Zwei lange Bretter, am linken Ende angelenkt, eines hinter dem anderen. Ein Fuß drückt jedes abwechselnd nach unten." },
    wheel: { name: "Sperrrad", note: "Ein Rad mit schrägen Zähnen, ein Sperrrad. Achte auf die rote Speiche: Sie dreht sich immer nur in eine Richtung." },
    arms: { name: "Schwingarme", note: "Zwei Arme, die lose auf der Welle des Rades schwingen, einer vor dem Rad und einer dahinter. Jeder trägt eine Sperrklinke." },
    pawls: { name: "Sperrklinken", note: "Eine Sperrklinke ist ein Hakenfinger, der einen Zahn fasst. Sie zieht das Rad, wenn ihr Arm nach unten schwingt, und gleitet über die Zähne zurück, wenn er nach oben schwingt. Solange sie zieht, wird sie rot." },
    rods: { name: "Pleuel", note: "Jede Stange verbindet einen Tretschemel mit dem Ende eines Arms. Wird der Tretschemel gedrückt, zieht er den Arm nach unten." },
    strap: { name: "Riemen und Rolle", note: "Ein Riemen läuft von einem Tretschemel über die Rolle und hinunter zum anderen. Wenn ein Tretschemel nach unten geht, hebt der Riemen den anderen. Achte darauf, wie die rote Markierung auf der Rolle hin und her wippt." }
  },
  controls: { tread: { label: "Weg der Tretschemel", presets: { "2": "Winzig", "5": "Kurz", "8.5": "Lang" } } },
  speed: { label: "Trittgeschwindigkeit", unit: " pro Minute" },
  readouts: { in: "Neigung des Tretschemels", out: "Rad" },
  how: [
    "Drücke den vorderen Tretschemel nach unten. Seine Stange zieht den vorderen Arm nach unten, die Sperrklinke des Arms zieht einen Zahn, und das Rad dreht sich. Gleichzeitig hebt der Riemen über der Rolle den hinteren Tretschemel. Das schiebt den hinteren Arm nach oben, und seine Sperrklinke gleitet über die schrägen Zähne zurück.",
    "Drücke nun den hinteren Tretschemel. Die beiden tauschen die Aufgaben. Die hintere Sperrklinke zieht das Rad, und die vordere gleitet zurück, um neu zu greifen. Beide Hübe drehen das Rad in dieselbe Richtung, mit nur einer kurzen Pause, wenn die Tretschemel wechseln.",
    "Achte darauf, welche Sperrklinke rot wird. Probiere Winzig aus. Die Arme schwingen weniger als einen Zahn weit, also erreichen die Sperrklinken nie eine neue Lücke, und das Rad bleibt bald stehen. Probiere dann Kurz und Lang aus und zähle die Zähne, die bei jedem Hub vorbeikommen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Platte hinter dem Rad, der Gelenkblock, der Ständer um die Rolle, die Form der Sperrklinken, die Zähnezahl und alle Größen sind erfunden. Ein echtes Rad würde zwischen den Zügen ein wenig weiterlaufen. Hier bleibt es sofort stehen.",
  values: { " turns": " Umdrehungen" },
  text: "Wird den beiden Tretschemeln D eine Bewegung erteilt, so wird durch die schwingenden Arme B und ihre daran befestigten Sperrklinken dem Sperrrad A eine nahezu stetige Bewegung mitgeteilt. Eine Kette oder ein Riemen, an jedem Tretschemel befestigt, läuft über die Rolle C, und wenn ein Tretschemel niedergedrückt wird, wird der andere gehoben."
});
