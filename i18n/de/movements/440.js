M507.tr(440, {
  title: "Kipptrog",
  lede: "Ein in zwei Hälften geteilter Trog wippt auf einem Stift wie eine Wippe. Ein gleichmäßiger Wasserstrom füllt eine Hälfte, bis ihr Gewicht den Trog umkippt. Das Wasser gießt aus, und die andere Hälfte rückt unter den Strom. Der Trog wippt von allein weiter, und man kann damit Wasser zählen.",
  alt: "Ein langer Trog, in der Mitte geteilt, im Gleichgewicht auf einem Stift zwischen zwei senkrechten Pfosten auf einem Sockel. Wasser fällt aus einer Rinne auf die hohe Hälfte, während die tiefe Hälfte ihr Wasser ausgießt.",
  parts: {
    frame: { name: "Gestell", note: "Der Sockel und zwei Pfosten, die den Stift halten, auf dem sich der Trog dreht. Es bewegt sich nicht." },
    trough: { name: "Trog", note: "Zwei offene Kästen, Ende an Ende verbunden. Er kippt erst in die eine Richtung, dann in die andere, und jede Hälfte kippt ihr Wasser aus, wenn sie tief steht." },
    ridge: { name: "Kamm", note: "Die obere Kante der Wand zwischen den Hälften. Achte darauf, wie er schwingt: Das Wasser fällt auf die eine oder die andere Seite davon." }
  },
  controls: { flow: { label: "Eingegossenes Wasser", presets: { 1: "Ein Rinnsal", 2: "Gleichmäßig", 4: "Viel" } } },
  readouts: { t: "Neigung", n: "Kippungen", o: "Wasser draußen" },
  how: [
    "Wasser fällt aus der Rinne auf die hohe Hälfte des Trogs. Die Hälfte hat nahe dem Stift ein geschlossenes Ende, also sammelt sich das Wasser dort. Während sie sich füllt, zieht ihr Gewicht diese Seite nach unten.",
    "Gewinnt das Gewicht, kippt der Trog um und stoppt an einem Block. Die volle Hälfte steht nun tief, und ihr Wasser läuft am offenen Ende aus. Im selben Moment schwingt der Kamm hinüber, sodass der Strom in die andere Hälfte fällt, die jetzt hoch steht.",
    "Diese Hälfte füllt sich und kippt ihrerseits, und so weiter. Jede Kippung liefert etwa gleich viel Wasser, also misst das Zählen der Kippungen das Wasser. Probiere ein Rinnsal aus, dann viel, und vergleiche, wie oft er kippt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Sockel, die Pfosten, die Blöcke, die den Trog stoppen, und die Rinne sind erfunden, damit er steht. Die Vorderwand des Trogs ist durchsichtig gemacht, damit du das Wasser sehen kannst. Das Gewicht des Trogs und die Wassermenge, die zum Kippen nötig ist, sind so gewählt, dass das Wippen funktioniert. Der Wasserstand ist daraus berechnet, wie sich das Wasser in den geneigten Hälften setzt.",
  text: "Stellt einen Trog dar, der quer in gleiche Teile geteilt und auf einer Achse von einem Gestell darunter getragen wird. Fällt Wasser in die eine Seite der Teilung, schwingt der Trog auf seiner Achse, und im selben Augenblick, in dem er das Wasser abgibt, wird die gegenüberliegende Seite unter den Strom gebracht und gefüllt, was ebenso den Trog zurückschwingen lässt. Dies ist als Wassermesser verwendet worden."
});
