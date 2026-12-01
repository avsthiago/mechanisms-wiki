M507.tr(277, {
  title: "Trommelschaltung eines Revolvers",
  lede: "Wird der Hahn dieses Revolvers zurückgezogen, dreht sich dabei auch seine Trommel. Ein kleiner Finger am Hahn, Sperrklinke genannt, schiebt ein Sperrrad an der Rückseite der Trommel weiter. Bei jedem Zurückziehen des Hahns dreht sich die nächste Kammer nach oben und ist schussbereit.",
  alt: "Links die Rückseite einer großen runden Trommel von der Seite, mit einem Ring aus Sägezähnen an der Rückfläche. Rechts ein Hahn, der sich um einen Stift dreht. Ein dünner Finger hängt an einem Stift tief am Hahn und reicht hinauf zu den Zähnen. Eine dünne Feder von einem festen Block darüber drückt den Finger gegen die Zähne.",
  parts: {
    hammer: { name: "Hahn", note: "Er schwingt auf seinem Stift zurück, wenn du ihn mit dem Daumen ziehst. Das kleine dunkle Loch zeigt, dass er sich dreht." },
    hand: { name: "Sperrklinke", note: "Ein dünner Finger, der schiebt, Sperrklinke genannt, an einem Stift tief am Hahn. Geht der Hahn zurück, steigt sie auf und schiebt einen Zahn. Achte auf ihre Spitze." },
    spring: { name: "Feder", note: "Eine dünne Blattfeder, oben befestigt. Sie hält den Finger an die Zähne gedrückt." },
    ratchet: { name: "Sperrrad", note: "Sechs Sägezähne an der Rückseite der Trommel, einer für jede Kammer. Jeder Zahn hat eine steile Seite, an der der Finger schiebt." },
    cyl: { name: "Trommel", note: "Sie fasst sechs Schuss. Das rote Ende der Kammer zeigt, wie weit sie sich gedreht hat." }
  },
  controls: { cock: { label: "Hahn zurückgezogen", presets: { "0": "Unten", "50": "Halb", "100": "Ganz" } } },
  readouts: { ch: "Kammer oben", turn: "Gedreht" },
  speed: { label: "Schüsse pro Minute", unit: "" },
  how: [
    "Zieh den Hahn zurück, und er schwingt auf seinem Stift. Tief am Hahn sitzt ein Stift, der einen dünnen Finger trägt. Schwingt der Hahn zurück, wandert dieser Stift nach oben, und der Finger steigt mit.",
    "Eine Feder drückt die Spitze des Fingers gegen die Sägezähne an der Rückseite der Trommel. Beim Aufsteigen trifft die Spitze auf die steile Seite eines Zahns und schiebt ihn, sodass sich die Trommel um ein Sechstel einer Umdrehung dreht. Fällt der Hahn, gleitet der Finger über die schräge Seite des nächsten Zahns zurück nach unten und fällt dahinter ein, bereit für den nächsten Schuss.",
    "Halte an, dann schiebe den Regler für den Hahn langsam von unten bis ganz zurück. Sieh zu, wie der Finger den Zahn anhebt. Dann schiebe ihn zurück nach unten und sieh zu, wie der Finger über einen Zahn rutscht, während die Trommel stehen bleibt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Rahmenplatte, der Sockel, der Block, der die Feder hält, und das vordere Lager der Trommel sind erfunden. Der Umriss des Hahns ist der Zeichnung nachgezeichnet. In einem echten Revolver sperrt ein Anschlag die Trommel nach jeder Drehung, und eine Schlagfeder schleudert den Hahn nach vorn. Beides fehlt hier, die Trommel bleibt einfach dort stehen, wo der Finger sie verlässt. Das Ende der Feder ist hier an einer Stelle am Finger fixiert, in einer echten Waffe gleitet es ein Stück daran entlang. Auch der Abzug und die Lasche unten am Hahn fehlen.",
  values: {},
  text: "Colts Erfindung, die Bewegung der Trommel einer Drehwaffe durch das Spannen des Hahns zu erzeugen. Wird der Hahn zum Spannen zurückgezogen, wirkt die Klinke, a, die mit der Nuss verbunden ist, auf das Sperrrad, b, an der Rückseite der Trommel. Die Klinke wird durch eine Feder, c, an das Sperrrad gedrückt."
});
