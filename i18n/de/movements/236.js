M507.tr(236, {
  title: "Hebel mit zwei Sperrklinken, fast stetig",
  lede: "Ein langer Hebel schaukelt um einen Zapfen. Zwei Sperrklinken, kleine Haken, hängen zu beiden Seiten des Zapfens an ihm. Geht ein Ende des Hebels nach unten, geht das andere nach oben, sodass immer eine Sperrklinke bereit ist, das Rad herumzuschieben. Das Rad dreht sich fast ohne Pause.",
  alt: "Ein gezahntes Rad mit großen Sägezähnen. Ein langer Hebel mit einem Griffende schaukelt um einen Zapfen oben rechts vom Rad. Zwei lange Haken hängen am Hebel, einer auf jeder Seite des Zapfens, und liegen oben links auf dem Rad. Eine Kurbel mit Stange darüber schaukelt den Hebel.",
  parts: {
    crank: { name: "Kurbel und Pleuel", note: "Eine große Kurbel und eine Stange, die den Hebel an seinem Griff schaukeln. Sie vertreten eine Hand oder eine Maschine." },
    lever: { name: "Schwingarm", note: "Ein Hebel, ein Stab, der um einen festen Zapfen schaukelt. Geht eine Seite nach unten, geht die andere nach oben." },
    pawls: { name: "Zwei Sperrklinken", note: "Zwei Haken, die am Hebel hängen, einer auf jeder Seite des Zapfens. Achte auf sie: Eine schiebt einen Zahn, während die andere zurückrutscht, dann tauschen sie." },
    wheel: { name: "Sperrrad", note: "Das Rad, das gedreht wird. Jeder Zahn hat eine lange Schräge und eine kurze steile Fläche. Die rote Markierung zeigt, wie weit es sich gedreht hat." }
  },
  controls: { swing: { label: "Ausschlag des Hebels", options: { "26": "Klein", "36": "Mittel", "48": "Groß" } } },
  readouts: { turns: "Rad", lever: "Hebel" },
  speed: { label: "Kurbeldrehzahl", unit: " rpm" },
  how: [
    "Eine Kurbel schaukelt den langen Hebel um seinen festen Zapfen hin und her. Eine Sperrklinke hängt auf der einen Seite des Zapfens am Hebel, die andere auf der anderen Seite. Ihre Spitzen liegen auf den Zähnen des Rades.",
    "Die beiden Seiten des Hebels bewegen sich in entgegengesetzte Richtungen. Wird eine Sperrklinke nach vorn getragen, schiebt sie einen Zahn und dreht das Rad. Zugleich rutscht die andere Sperrklinke über die Zähne zurück und fällt in eine Lücke. Dann kehrt der Hebel um, und die beiden tauschen ihre Aufgaben. Das Rad hält nur einen Augenblick an, während sie wechseln.",
    "Probiere die drei Hebelausschläge aus. Bei einem kleinen Ausschlag bewegt sich das Rad jedes Mal nur ein kurzes Stück und wartet zwischen den Stößen länger. Bei einem großen Ausschlag trägt es das Rad um mehrere Zähne weiter, fast ohne Warten."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt das Griffende des Hebels frei, darum wurden eine Kurbel und eine Stange hinzugefügt, die ihn schaukeln. Die Rückplatte, der Sockel, die Stifte, die Zähnezahl und die Größen sind erfunden. Die Zähne und die Spitzen der Sperrklinken sind etwas anders geformt als in der Zeichnung, damit sie funktionieren.",
  values: { " turns": " Umdrehungen" },
  text: "Eine fast stetige Drehbewegung wird dem Sperrrad mitgeteilt, indem man den Hebel a schwingt, an dem die beiden Sperrklinken b und c befestigt sind."
});
