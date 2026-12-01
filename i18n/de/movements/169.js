M507.tr(169, {
  title: "Kurbel, Lasche und Pleuel",
  lede: "Eine sich drehende Kurbel bewegt eine lange, flache Stange, das Pleuel. Die Stange schiebt einen Hebel hin und her. Eine kurze Lasche verbindet das ferne Ende der Stange mit einer zweiten Kurbel. Die zweite Kurbel wird von nichts als der Lasche angetrieben, und doch dreht sie sich immer weiter.",
  alt: "Eine lange, flache Stange steigt von einem Hebel unten links zu einer kurzen Lasche oben rechts an. Eine kleine Kurbel auf einer Welle in der Mitte hält die Stange an ihrem Stift. Die Lasche endet am Arm einer zweiten Kurbel rechts.",
  parts: {
    crank: { name: "Antriebskurbel", note: "Die Kurbel auf der Antriebswelle. Das ist das Teil, das du drehst. Ihr Stift läuft im Kreis, was die Striche zeigen." },
    pitman: { name: "Pleuel", note: "Die lange, flache Stange. Der Stift der Antriebskurbel hält sie nahe der Mitte. Ein Ende lässt den Hebel schwingen, und das andere Ende schwenkt die Lasche." },
    link: { name: "Kurze Lasche", note: "Eine kurze Stange, die das Ende des Pleuels mit der zweiten Kurbel verbindet. Achte auf sie. Dank ihr kann die zweite Kurbel ohne Schlitz herumgeschoben werden." },
    second: { name: "Zweite Kurbel", note: "Eine Kurbel mit fester Länge auf ihrer eigenen Welle. Die Lasche dreht sie, und sie läuft von selbst herum." },
    lever: { name: "Hebel", note: "Der Arm links, der die Arbeit trägt. Das Pleuel lässt ihn von Seite zu Seite schwingen." }
  },
  controls: { l: { label: "Länge der Lasche", options: { 90: "Wie gezeichnet", 120: "Länger" } } },
  readouts: { s: "Zweite Kurbel", t: "Neigung der Stange", x: "Hebelende" },
  how: [
    "Der Stift der Antriebskurbel läuft im Kreis. Er hält die lange Stange nahe ihrer Mitte, also gleitet und neigt sich die Stange, wenn sich der Stift bewegt. Das linke Ende lässt den Hebel schwingen. Das rechte Ende schwenkt die kurze Lasche, und die Lasche dreht die zweite Kurbel.",
    "Die zweite Kurbel dreht sich nicht gleichmäßig. Sie wird schneller und langsamer, während sich die Antriebskurbel gleichmäßig dreht. Das liegt daran, dass die Lasche die zweite Kurbel aus einem schrägen Winkel schiebt, der sich ständig ändert.",
    "Probiere die längere Lasche aus und achte auf die zweite Kurbel. Ihre Drehzahl ändert sich auf andere Weise, und die Stange neigt sich genauso."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Rückplatte, die Wellen, die Stifte, die Dicke jeder Stange und die Länge des Hebels sind erfunden. Der Drehpunkt des Hebels liegt unterhalb des Bildes, und seine Länge wurde so gewählt, dass sich das Modell ganz herumdreht, ohne zu klemmen. Die längere Lasche wurde zum Vergleich ergänzt.",
  values: {},
  text: "Eine Abwandlung von 168, bei der eine Lasche das Pleuel mit der Hauptkurbel verbindet, wodurch der Schlitz in dieser Kurbel entfällt."
});
