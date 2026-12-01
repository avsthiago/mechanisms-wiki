M507.tr(308, {
  title: "Freie Pendelhemmung",
  lede: "Hier schwingt das Pendel fast frei. Ein Hebel hält das Hemmungsrad fest. Bei jedem zweiten Schwung nach links löst ein kleiner Finger am Pendel, die Sperrklinke genannt, den Hebel aus, und ein Zahn gibt dem Pendel einen einzigen Stoß.",
  alt: "Ein kleines Rad mit fünf gebogenen Zähnen, gehalten von einer festen Konsole. Ein breiter Pendelrahmen hängt darum herum, mit einer flachen Stange quer unter dem Rad. Auf der Stange sitzen ein kleiner Klotz direkt unter dem Rad und weiter unten ein kleiner, beweglicher Finger. Ein langer Hebel hängt an einem Stift oben rechts vom Rad. Sein kurzer Arm reicht bis zur Oberseite des Rads und sein langer Schwanz hinunter bis zum Finger.",
  parts: {
    wheel: { name: "Hemmungsrad", note: "Ein Gewicht, das nicht gezeigt wird, will es immer im Uhrzeigersinn drehen. Seine Zähne sind gebogene Klingen. Achte darauf, wie der rote Zahn bei jeweils zwei Schlägen um einen Platz weiterrückt." },
    lever: { name: "Sperrhebel", note: "Er schaukelt auf einem festen Stift. Der Anschlag an seinem kurzen Arm fällt oben am Rad vor einen Zahn und hält ihn fest. Sein langer Schwanz hängt hinunter bis zur Sperrklinke." },
    pallet: { name: "Palette", note: "Ein Klotz am Pendel, direkt unter dem Rad. Er ist das einzige Teil, das das Rad je schiebt. Achte darauf, wie ein Zahn auf sein rechtes Ende trifft." },
    click: { name: "Sperrklinke", note: "Ein kleiner Finger, der am Pendel angelenkt ist. Nach links ist er steif und schiebt den Schwanz des Hebels. Nach rechts kippt er um und rutscht unter dem Schwanz durch." },
    pend: { name: "Pendel", note: "Ein breiter Rahmen, der an einem Stift hängt und die Palette und die Sperrklinke trägt, mit einem schweren Pendelgewicht darunter. Seine Länge bestimmt, wie schnell es schwingt." }
  },
  controls: { len: { label: "Pendellänge", presets: { "340": "Kurz", "375": "Mittel", "410": "Lang" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Das Rad will sich im Uhrzeigersinn drehen, aber der Anschlag am Hebel sitzt vor dem obersten Zahn und hält ihn fest. Das Pendel schwingt unten hin und her und berührt die meiste Zeit nichts.",
    "Schwingt das Pendel nach links, trifft die Sperrklinke auf den Schwanz des Hebels und schiebt ihn zur Seite. Dadurch hebt sich der Anschlag, und das Rad ist frei. Ein Zahn unten am Rad läuft gegen das rechte Ende der Palette und schiebt das Pendel nach links, in die Richtung, in die es schon geht. Dann rutscht die Sperrklinke unter dem Schwanz heraus, der Hebel fällt zurück, und der Anschlag fängt den nächsten Zahn.",
    "Beim Zurückschwingen nach rechts kippt die Sperrklinke nur um und läuft unter dem Schwanz durch. Nichts wird freigegeben, deshalb bekommt das Pendel bei zwei Schlägen einen Stoß. Seine Länge bestimmt das Tempo. Probiere Kurz aus, dann Lang, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Das obere Ende des Pendels, das Pendelgewicht, die Rückplatte, der Stift, auf dem der Hebel ruht, und die Maße sind erfunden. Die genaue Form des kurzen Hebelarms und des Anschlags ist geschätzt, weil die Zeichnung dort schwer zu lesen ist. Von den zwei kleinen Stiften neben der Sperrklinke in der Zeichnung ist nur der gezeigt, auf dem sie ruht. Die Sperrklinke gilt als so leicht, dass das Pendel sie ohne Mühe mitträgt. Das Gewicht, das das Rad dreht, fehlt, und sein Zug wird als gleichmäßig angenommen. Die Teile gleiten ohne Reibung aufeinander, und nur das Pendel und das Rad werden ein wenig gebremst.",
  values: { " a min": " pro Minute" },
  text: "Eine freie Pendelhemmung, bei der das Pendel, P, vom Hemmungsrad frei oder gelöst ist, außer in dem Augenblick, in dem es den Impuls erhält und das Rad freigibt. Es gibt nur eine Palette, I, die den Impuls nur bei den Schwingungen des Pendels nach links erhält. Der Hebel, Q, sperrt das Hemmungsrad bis kurz vor dem Zeitpunkt, an dem der Impuls gegeben wird; dann wird er von der am Pendel befestigten Klinke, C, ausgelöst. Wenn das Pendel nach rechts zurückkehrt, wird die Klinke, die auf einem Zapfen schwingt, vom Hebel zur Seite geschoben."
});
