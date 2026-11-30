M507.tr(225, {
  title: "Sperrrad und schwingende Sperrklinke",
  lede: "Ein hoher Pfosten schaukelt auf einem Zapfen an seinem Fuß hin und her. Eine lange Stange hängt an seiner Spitze und liegt auf einem gezahnten Rad. Jedes Mal, wenn der Pfosten zurückschaukelt, zieht die Stange das Rad ein Stück weiter. So wird das Schaukeln zu einer Drehung in nur eine Richtung.",
  alt: "Links ein gezahntes Rad mit schrägen Zähnen. Rechts steht ein aufrechter Pfosten auf einem Zapfen in einem kleinen Block am Boden. Eine lange, leicht gebogene Stange ist an der Spitze des Pfostens angelenkt und reicht nach links über das Rad. Ihr spitzes Ende liegt oben am Rad in einer Lücke zwischen zwei Zähnen.",
  parts: {
    wheel: { name: "Sperrrad", note: "Ein Rad mit schrägen Zähnen, ein Sperrrad. Es wird Schritt für Schritt herumgezogen. Achte auf die rote Markierung auf seiner Fläche." },
    post: { name: "Schaukelpfosten", note: "Ein aufrechter Arm, der sich auf einem Zapfen an seinem Fuß dreht. Er schaukelt hin und her und trägt oben die Stange." },
    pawl: { name: "Sperrklinke", note: "Die lange Stange, oben am Pfosten angelenkt, heißt Sperrklinke. Ihre Spitze hakt in einen Zahn und zieht ihn mit. Achte auf die Spitze." }
  },
  controls: { swing: { label: "Ausschlag des Pfostens", unit: "°", presets: { "3": "Klein", "8": "Mittel", "13": "Groß" } } },
  readouts: { post: "Pfosten", wheel: "Rad", teeth: "Weitergedreht" },
  speed: { label: "Schaukeln", unit: " pro Minute" },
  how: [
    "Der Pfosten dreht sich auf einem Zapfen an seinem Fuß und schaukelt hin und her. Die lange Stange, die Sperrklinke, ist oben an ihm angelenkt. Ihr eigenes Gewicht hält ihre Spitze auf den Zähnen des Rades.",
    "Schaukelt der Pfosten zum Rad hin, gleitet die Spitze die lange Schräge eines Zahns hinauf. Sie geht über die Kuppe und fällt in die nächste Lücke. Schaukelt der Pfosten zurück, hakt die Spitze an der steilen Seite dieses Zahns ein und zieht das Rad mit. So dreht sich das Rad nur in eine Richtung, in Schritten.",
    "Probiere Klein aus. Die Spitze gleitet die Schräge hinauf und zurück in dieselbe Lücke, und das Rad bewegt sich nicht. Probiere dann Mittel und dann Groß, und zähle die Zähne, um die sich das Rad bei jedem Schaukeln weiterbewegt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nicht, was den Pfosten schaukelt, darum schaukelt er hier von selbst. Der Ständer hinter dem Rad, der Boden, die Größen und die Zähnezahl sind erfunden. Ein echtes Rad bräuchte eine zweite Sperrklinke oder etwas Reibung auf seiner Welle, damit es nicht zurückrutschen kann. Hier bleibt es einfach dort stehen, wo die Sperrklinke es lässt.",
  values: { " tooth": " Zahn", " teeth": " Zähne" },
  text: "Aussetzende Drehbewegung des Sperrrads durch die schwingende Bewegung des Arms, der eine Sperrklinke trägt."
});
