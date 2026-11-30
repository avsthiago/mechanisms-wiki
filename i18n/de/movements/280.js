M507.tr(280, {
  title: "Hebelwinde",
  lede: "Eine Art, eine schwere Winde zu drehen, indem man einen langen Handhebel hin und her bewegt. Ein kurzer Hebel greift den Rand des Rades, schiebt es ein Stück weiter, lässt dann los und gleitet für den nächsten Schub zurück. Nichts hat Zähne außer dem Sperrrad, das verhindert, dass das Rad zurückläuft.",
  alt: "Ein großes Rad mit breitem Kranz steht vor einem Holzgestell. Ein Block umfasst die rechte Seite des Kranzes, und ein kurzer roter Hebel auf einem Stift im Block berührt die Außenseite des Kranzes. Eine lange Stange steigt vom kurzen Hebel zu einem hohen Handhebel auf, der oben auf dem rechten Pfosten angelenkt ist. Zwei Haltesperrklinken hängen vom mittleren Pfosten und ruhen auf einem gezahnten Rad hinter dem großen Rad.",
  parts: {
    hand: { name: "Handhebel", note: "Der lange Hebel, den eine Person hin und her bewegt. Sein kurzer Arm oben hebt und senkt die Stange." },
    link: { name: "Stange", note: "Verbindet den Handhebel mit dem äußeren Ende des kurzen Hebels." },
    lever: { name: "Kurzer Hebel", note: "Dreht sich ein wenig auf einem Stift im Block. Sein rundes Ende drückt auf die Außenseite des Kranzes. Achte darauf, wie sich der kleine Spalt öffnet und schließt." },
    block: { name: "Klemmblock", note: "Ein gusseiserner Block mit zwei Backen, eine auf jeder Seite des Kranzes. Eine Leiste an jeder Backe greift unter den Kranz und berührt seine Innenseite." },
    wheel: { name: "Rad", note: "Das Windenrad mit breitem Kranz zum Greifen. Es dreht sich immer nur in eine Richtung." },
    ratchet: { name: "Sperrrad und Haltesperrklinken", note: "Ein Rad mit Sägezähnen auf derselben Welle, hinter dem großen Rad. Zwei Haken, Haltesperrklinken genannt, ruhen darauf und verhindern, dass es zurückdreht." }
  },
  controls: { sw: { label: "Ausschlag des Handhebels", presets: { "5": "Kurz", "12": "Wie gezeichnet", "16": "Lang" } } },
  speed: { label: "Hübe", unit: " pro Minute" },
  readouts: { st: "Kurzer Hebel", per: "Letzter Hub", tot: "Rad" },
  how: [
    "Bewege den Handhebel hin und her, und die Stange geht auf und ab. Beim Aufwärtsgang dreht sich der kurze Hebel zuerst auf seinem Stift, bis sein rundes Ende den Kranz trifft. Dann ist der Kranz fest zwischen diesem Ende und den Leisten an der Innenseite eingeklemmt. Der Block, der kurze Hebel und das Rad drehen sich zusammen.",
    "Beim Abwärtsgang dreht sich der kurze Hebel zurück, und sein Ende hebt sich vom Kranz ab. Nun greift nichts mehr, und der Block gleitet am Kranz zurück nach unten. Das Rad bleibt stehen, weil die Haltesperrklinken dahinter in die Zähne des Sperrrads fallen. Je fester du hebst, desto fester wird der Kranz geklemmt, deshalb rutscht er nicht.",
    "Der erste Teil jedes Hubs geht dafür drauf, den kleinen Spalt am runden Ende zu schließen. Nur der Rest des Hubs dreht das Rad. Probiere einen kurzen Ausschlag aus und sieh, wie wenig sich das Rad bewegt. Probiere dann einen langen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown erwähnt das Sperrrad und die Haltesperrklinken, zeigt das Sperrrad aber nicht. Hier sitzt es hinter dem Rad, und die beiden Stangen, die am mittleren Pfosten gezeichnet sind, werden als Haltesperrklinken gelesen. Die Trommel und das Seil der Winde fehlen, wie in der Zeichnung. Das Lager für die Welle des Rades, die Bolzen, die Größen und das Spiel im kurzen Hebel sind erfunden.",
  values: { "Gripping": "Greift", "Sliding back": "Gleitet zurück", "Turning on pin": "Dreht sich am Stift" },
  text: "Eine Art, eine Winde zu betreiben. Durch die abwechselnde Bewegung des langen Handhebels rechts wird die Bewegung auf den kurzen Hebel übertragen, dessen Ende in unmittelbarem Kontakt mit dem Kranz des Rades steht. Der kurze Hebel hat eine sehr begrenzte Bewegung auf einem Stift, der in einem gusseisernen Block befestigt ist, der mit zwei Backen gefertigt ist, von denen jede einen nach innen ragenden Flansch hat, der die Innenfläche des Radkranzes berührt. Durch die Aufwärtsbewegung des äußeren Endes des kurzen Hebels wird der Kranz des Rades zwischen dem Ende des Hebels und den Flanschen des Blocks eingeklemmt, sodass genug Reibung entsteht, um das Rad durch die weitere Aufwärtsbewegung des Hebels zu drehen. Die Rückwärtsbewegung des Rades wird durch ein gewöhnliches Sperrrad mit Sperrklinken verhindert. Wird der kurze Hebel nach unten gedrückt, gibt er das Rad frei und gleitet frei darüber."
});
