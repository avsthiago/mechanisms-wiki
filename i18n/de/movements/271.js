M507.tr(271, {
  title: "Hebel mit zwei Sperrklinken an einer Sperrstange",
  lede: "Ein Hebel schwingt hin und her. Zwei kleine Haken, Sperrklinken genannt, hängen daran und greifen in die Zähne einer langen Stange. Eine Klinke zieht die Stange beim Aufwärtsgang, die andere beim Abwärtsgang. So bewegt sich die Stange fast ohne Pause weiter.",
  alt: "Eine lange, flache Stange mit feinen Sägezähnen liegt auf einem niedrigen Tisch. Rechts trägt ein hoher Pfosten einen Hebel mit einem langen Griff, der nach rechts oben ragt. Zwei lange Klinken hängen am Hebel und liegen mit den Spitzen auf den Zähnen der Stange. Am linken Ende führt ein Band von der Stange zu einer kleinen Rolle.",
  parts: {
    lever: { name: "Schwingarm", note: "Er schwingt um einen Stift am Pfosten. Eine Hand am langen Griff bewegt ihn. Die beiden Klinken hängen daran, eine über dem Stift und eine darunter." },
    pawls: { name: "Zwei Sperrklinken", note: "Zwei lange Haken. Schau genau hin: Während eine einen Zahn mitzieht, gleitet die andere über die Zähne zurück. Dann tauschen sie." },
    bar: { name: "Sperrstange", note: "Eine Stange mit Sägezähnen. Jeder Zahn hat eine lange Schräge und eine kurze, steile Fläche. Die roten Markierungen zeigen, wie weit sie gewandert ist." },
    reel: { name: "Band und Rolle", note: "Ein Band ist am Ende der Stange festgeklemmt und führt zu einer kleinen Rolle. Die Rolle dreht sich, wenn das Band abgezogen wird." }
  },
  controls: { swing: { label: "Ausschlag des Hebels", options: { "0.22": "Klein", "0.34": "Mittel", "0.46": "Groß" } } },
  readouts: { bar: "Stange", lever: "Hebel", who: "Zieht" },
  speed: { label: "Schwinggeschwindigkeit", unit: " U/min" },
  how: [
    "Sieh zu, wie der Hebel um seinen Stift schwingt. Eine Klinke hängt an einem Punkt über dem Stift, die andere an einem Punkt darunter. Dreht sich der Hebel, bewegen sich die beiden Punkte in entgegengesetzte Richtungen: Einer geht nach links, während der andere nach rechts geht.",
    "Eine Klinke, die nach rechts bewegt wird, greift mit ihrer steilen Fläche in einen Zahn und zieht die Stange mit. Gleichzeitig wird die andere Klinke nach links bewegt. Sie gleitet die lange Schräge eines Zahns hinauf und fällt in die nächste Lücke. Dreht sich der Hebel zurück, tauschen die beiden ihre Aufgaben. So wird die Stange bei beiden Hüben gezogen und steht nur einen Augenblick still, wenn die Klinken wechseln.",
    "Probiere die drei Ausschläge aus. Bei einem kleinen Ausschlag zieht jede Klinke die Stange nur etwa um einen Zahn. Bei einem großen zieht sie mehrere Zähne weit, und die Stange wird schneller."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt eine Stange auf einem Tisch, einen Pfosten mit Hebel, zwei lange Klinken und eine Rolle. Der Tisch, der Pfosten, der Sockel, die Klemmen, die Lage der Stifte, die Größe der Zähne und die Ausschläge des Hebels sind erfunden. Die Stange ist als endloses Band dargestellt: Nur ihre Zähne und roten Markierungen wandern, sodass sie nie zu Ende ist. Brown sagt nicht, in welche Richtung sich die Stange bewegt. Hier geht sie nach rechts und zieht das Band von der Rolle ab.",
  values: { " teeth": " Zähne", "None": "Keine", "Both": "Beide", "Upper pawl": "Obere Klinke", "Lower pawl": "Untere Klinke" },
  text: "Wenn man den Hebel, an dem die beiden Sperrklinken befestigt sind, in Schwingung versetzt, erhält die Sperrstange eine fast ununterbrochene geradlinige Bewegung."
});
