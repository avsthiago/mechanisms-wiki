M507.tr(232, {
  title: "Abgehobene Sperrklinke und Zahnrad",
  lede: "Ein langer Griff schaukelt auf und ab. Hebt man ihn, hebt er zuerst einen kleinen Haken, die Sperrklinke, aus den Zähnen. Senkt man ihn, fällt der Haken in eine Lücke und zieht das Rad herum. So dreht das Schaukeln des Griffs das Rad in Schritten.",
  alt: "Ein großes Zahnrad mit eckigen Zähnen. Eine hohe flache Platte steht aufrecht über der Mitte des Rades. Ein langer waagerechter Griff reicht von der Platte nach rechts. Eine dünne Stange steigt vom Griff zu einem gebogenen Haken oben rechts am Rad auf. Die Spitze des Hakens sitzt zwischen zwei Zähnen.",
  parts: {
    wheel: { name: "Sperrrad", note: "Ein Rad mit eckigen Zähnen, ein Sperrrad. Es bewegt sich nur, wenn der Haken einen Zahn schiebt. Der dunkle Streifen zeigt, wie weit es sich gedreht hat." },
    arm: { name: "Griff", note: "Der lange Griff, den du schaukelst. Er ist mit einem Stift an der Platte befestigt und kann sich ein wenig neigen, bevor er die Platte bewegt." },
    plate: { name: "Platte und Stange", note: "Die hohe Platte dreht sich auf der eigenen Welle des Rades. Die Stange verbindet den Griff mit dem Haken, sodass das Neigen des Griffs den Haken hebt oder fallen lässt." },
    pawl: { name: "Sperrklinke", note: "Der gebogene Haken, oben an der Platte angelenkt. Achte auf den Zahn an seinem Ende: Er hebt sich aus einer Lücke, geht über die Zähne, fällt in eine Lücke und zieht." }
  },
  controls: { swing: { label: "Ausschlag des Griffs", unit: "°", presets: { "20": "Zu kurz", "30": "Genau richtig", "50": "Weit" } } },
  readouts: { arm: "Griff", wheel: "Rad" },
  speed: { label: "Schwingungen", unit: " pro Minute" },
  how: [
    "Schaukle den Griff auf und ab. Er ist an einer hohen Platte befestigt, die sich auf derselben Welle dreht wie das Rad. Oben an der Platte ruht ein gebogener Haken, die Sperrklinke, mit der Spitze zwischen zwei Zähnen.",
    "Hebst du den Griff, neigt er sich zuerst ein wenig auf seinem Stift. Die Stange hebt dann die Spitze aus der Lücke. Hebst du weiter, schwingt die ganze Platte zurück, und der Haken geht über die Zähne. Senkst du den Griff, neigt er sich zuerst zurück, und die Spitze fällt in eine Lücke. Senkst du weiter, ziehen die Platte und das Rad nach vorn.",
    "Probiere einen kurzen Ausschlag. Der Griff neigt sich und der Haken hebt sich, aber die Platte schwingt nie weit genug, um die nächste Lücke zu erreichen, darum bewegt sich das Rad nicht. Probiere den mittleren Ausschlag, dann einen weiten, und sieh, wie das Rad bei jedem Ausschlag mehr Zähne weiterkommt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Stifte, die Anschläge, die begrenzen, wie weit sich der Griff neigt, das Brett, der Sockel, die Größen und die Zähnezahl sind erfunden. Auch der eckige Zahn am Ende des Hakens ist erfunden. Sie sind so gewählt, dass sich der Zahn wirklich frei von den Zähnen hebt, zurückgeht und in eine Lücke fällt. Die Zeichnung zeigt zwei Stangen. Hier gibt es eine. Das Rad wird zwischen den Stößen festgehalten, wie es in einer echten Maschine ein wenig Reibung täte.",
  values: { " teeth": " Zähne", " tooth": " Zahn" },
  text: "Dem Zahnrad wird eine aussetzende Drehbewegung mitgeteilt, indem der Arm B schwingt. Wird der Arm B gehoben, so wird die Sperrklinke C aus den Zähnen des Rades gehoben. Sie wandert über den Umfang rückwärts und fällt beim Senken des Arms wieder zwischen zwei Zähne und zieht das Rad mit sich."
});
