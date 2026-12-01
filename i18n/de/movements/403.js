M507.tr(403, {
  title: "Zyklograph aus drei Linealen",
  lede: "Drei flache Lineale, die zusammengefügt sind, zeichnen einen Kreisbogen, ohne seinen Mittelpunkt zu benutzen. Das hilft, wenn der Mittelpunkt weit außerhalb des Papiers läge. Zwei Stifte und ein Bleistift genügen.",
  alt: "Zwei lange Lineale kreuzen sich oben und bilden ein breites umgekehrtes V, ein drittes Lineal ist weiter unten quer über sie befestigt. Zwei kurze Stifte stecken im Papier, einer innerhalb jedes schrägen Lineals. Ein Bleistift sitzt in der Ecke, wo sich die Lineale kreuzen, und zeichnet einen Bogen, während der Rahmen an den Stiften entlanggleitet.",
  parts: {
    rules: { name: "Schräge Lineale", note: "Zwei Lineale, die sich oben kreuzen. Ihre Innenkanten bilden eine feste Ecke, und der Bleistift sitzt in dieser Ecke." },
    brace: { name: "Strebe", note: "Ein drittes Lineal, quer über die anderen zwei befestigt. Es verhindert, dass sich die Ecke öffnet oder schließt." },
    pins: { name: "Stifte", note: "Zwei kurze Stifte im Papier an den Enden des Bogens. Die Lineale werden ständig gegen sie gedrückt." },
    pencil: { name: "Bleistift", note: "In der Ecke der Lineale gehalten. Achte auf die Linie, die er hinterlässt." }
  },
  controls: { h: { label: "Höhe des Bogens", presets: { "45": "Flach", "75": "Mittel", "105": "Hoch" } } },
  readouts: { a: "Ecke", r: "Radius" },
  speed: { label: "Geschwindigkeit", unit: " Züge/min" },
  how: [
    "Markiere die zwei Enden des Bogens und seinen höchsten Punkt. Lege die Lineale von den Enden zum höchsten Punkt und befestige sie, mit der Strebe quer darüber. Stecke an jedes Ende einen Stift. Schiebe nun den Rahmen so, dass beide Lineale immer ihre Stifte berühren. Der Bleistift in der Ecke zeichnet den Bogen.",
    "Der Winkel der Ecke zwischen den Linealen ändert sich nie. Ein Satz der alten Geometrie sagt: Jeder Punkt, der die zwei Stifte unter demselben Winkel sieht, liegt auf einem Kreis. Die Ecke kann sich also nur auf diesem Kreis bewegen, und der Bleistift zeichnet einen Teil davon.",
    "Probiere einen flachen Bogen aus, dann einen hohen. Ein höherer Bogen ergibt eine spitzere Ecke und einen kleineren Kreis."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Papier, die Größe der Lineale und die dünnen Hilfslinien sind hinzugefügt. Die Lineale sind länger gezeichnet als bei Brown, damit die Stifte den größten Teil des Bogens über auf ihnen bleiben. Das letzte Stück nahe jedem Stift ist nicht gezeichnet. Der Bleistift sitzt ein wenig innerhalb der Ecke, damit er die Lineale nicht berührt. Die Stifte berühren die Lineale im selben kleinen Abstand, was die gezeichnete Linie zu einem echten Kreis hält.",
  text: "Zyklograph zum Zeichnen von Kreisbögen in Zeichnungen, bei denen der Mittelpunkt unzugänglich ist. Er besteht aus drei geraden Linealen. Sind Sehne und Pfeilhöhe aufgetragen, so ziehe gerade schräge Linien von den Enden der ersteren zur Spitze der letzteren und lege an diese Linien zwei der Lineale, die sich an der Spitze kreuzen. Befestige diese Lineale aneinander, und ein weiteres Lineal quer über sie als Strebe, und stecke an jedem Ende der Sehne einen Stift oder eine Spitze ein, um die Vorrichtung zu führen, die beim Bewegen gegen diese Punkte den Bogen mittels des Bleistifts im Winkel der sich kreuzenden Kanten der schrägen Lineale beschreibt."
});
