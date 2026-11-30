M507.tr(368, {
  title: "Eine Spirale auf einen Zylinder zeichnen",
  lede: "Eine Kurbel dreht einen Zylinder und schiebt zugleich eine Zeichenspitze daneben nach unten. Die Spitze zieht eine Linie, die sich wie das Gewinde einer Schraube um den Zylinder windet. Weil eine Kurbel beides antreibt, bleiben Drehen und Gleiten immer im Gleichschritt.",
  alt: "Auf einem Tisch dreht eine Kurbel eine waagerechte Welle mit einem Stirnrad und einem Kegelrad. Das Kegelrad dreht ein flaches Kegelrad mit senkrechter Welle, die durch den Tisch hinunter zu einem hellen Zylinder darunter führt. Das Stirnrad treibt eine senkrechte Zahnstange an, die durch den Tisch nach unten gleitet und einen Arm mit einer roten Spitze trägt. Die Spitze berührt den Zylinder und zeichnet eine dunkle schräge Linie.",
  parts: {
    drive: { name: "Kurbel und Stirnrad", note: "Drehst du die Kurbel, dreht sich die waagerechte Welle, das Stirnrad darauf und das senkrechte Kegelrad an ihrem Ende." },
    bevel: { name: "Kegelräder", note: "Zwei Zahnräder mit schrägen Zähnen, die die Bewegung um die Ecke leiten. Das flache dreht die senkrechte Welle des Zylinders." },
    cyl: { name: "Zylinder", note: "Hängt unter dem Tisch an der senkrechten Welle und dreht sich mit dem flachen Kegelrad." },
    rack: { name: "Zahnstange", note: "Eine senkrechte Stange mit Zähnen. Die Zähne des Stirnrads schieben sie durch den Tisch nach unten und nehmen den Arm mit." },
    point: { name: "Zeichenspitze", note: "Sitzt auf dem Arm und drückt auf den Zylinder. Schau, wie sie die Linie zeichnet." }
  },
  controls: { ratio: { label: "Drehung des Zylinders", options: { "1": "Wie die Kurbel", "2": "Doppelt so schnell" } } },
  readouts: { turns: "Zylinder", down: "Spitze bewegt" },
  how: [
    "Dreh die Kurbel, und zwei Dinge geschehen zugleich. Die Kegelräder drehen den Zylinder. Das Stirnrad schiebt die Zahnstange nach unten, und die Zeichenspitze gleitet an der Seite des Zylinders hinab.",
    "Beide Bewegungen kommen von derselben Kurbel, also bleiben sie im Gleichschritt. Bei jeder Umdrehung des Zylinders sinkt die Spitze um denselben Betrag. So entsteht eine gleichmäßige Spirale, eine Schraubenlinie, wie das Gewinde einer Schraube. Erreicht die Spitze den Boden, dreht sich die Kurbel zurück, und die Spitze läuft auf derselben Linie wieder hinauf.",
    "Die Kegelräder bestimmen, wie weit sich der Zylinder dreht, während die Spitze hinabgeht. Probiere Wie die Kurbel aus, dann Doppelt so schnell. Dreht sich der Zylinder schneller, windet sich die Linie öfter herum und liegt flacher."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Beine, das Bodenlager unter dem Zylinder, der Pfosten hinter der Zahnstange, die Größen und die Zahl der Zähne sind erfunden. Das zweite, kleinere Kegelrad ist ein Extra zum Vergleichen. Die Kurbel dreht sich an jedem Ende von selbst zurück, damit das Modell weiterläuft.",
  values: { " turns": " Umdrehungen" },
  text: "Zeichnen einer Spirallinie auf einem Zylinder. Das Stirnrad, das die Kegelräder antreibt und so dem Zylinder die Drehbewegung gibt, greift auch in die Zahnstange und lässt dadurch die Zeichenspitze von einem Ende des Zylinders zum anderen wandern."
});
