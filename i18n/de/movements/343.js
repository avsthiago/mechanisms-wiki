M507.tr(343, {
  title: "Geradführung für eine stehende Maschine",
  lede: "Bei dieser stehenden Maschine sitzt die Kurbel oben auf dem Gestell, genau über dem Zylinder. Das obere Ende der Kolbenstange wird von einem kleinen Wippstück mit zwei Lenkerstangen gehalten, eine zu jeder Seite des Gestells. Sie halten die Kolbenstange fast gerade auf und ab.",
  alt: "Ein hohes, durchsichtiges Gestell mit zwei Säulen und einer Plattform oben. Eine Kurbel auf der Plattform treibt ein langes Pleuel nach unten zu einem kleinen gelben Wippstück. Zwei orange Lenkerstangen verbinden die Enden des Wippstücks mit Halterungen an der linken und rechten Säule. Eine rote Kolbenstange hängt von der Mitte des Wippstücks in einen Zylinder, und ein großes Schwungrad dreht sich hinter dem Gestell. Eine dunkle Linie zeigt den Weg des oberen Endes der Kolbenstange.",
  parts: {
    crank: { name: "Kurbel und Pleuel", note: "Die Kurbel und das Schwungrad drehen sich oben auf dem Gestell. Das Pleuel verbindet die Kurbel mit der Mitte des Wippstücks." },
    link: { name: "Wippstück", note: "Ein kurzer Stab oben auf der Kolbenstange. Er kippt hin und her, während der Kolben auf und ab geht." },
    radius: { name: "Lenkerstangen", note: "Zwei gleich lange Stangen, eine von jeder Säule. Die eine hält das obere Ende des Wippstücks, die andere sein unteres." },
    piston: { name: "Kolbenstange", note: "Hängt von der Mitte des Wippstücks in den Zylinder. Achte auf den roten Stift an ihrem oberen Ende: Die dunkle Linie ist sein Weg." }
  },
  controls: { rc: { label: "Hub", presets: { 12: "Kurz", 22: "Wie gezeichnet", 28: "Lang" } } },
  readouts: { off: "Seitwärts", y: "Kolben" },
  closed: "Zylinder",
  how: [
    "Die linke Lenkerstange hält das obere Ende des Wippstücks. Die rechte hält sein unteres Ende. Jede Stange schwingt auf einer Kurve, sodass sich ihr Ende am oberen und unteren Punkt des Hubs zu seiner eigenen Säule hin bewegt.",
    "Ein Ende des Wippstücks wird nach links gezogen und das andere nach rechts, um gleich viel. Die Mitte bleibt seitlich, wo sie ist. Dort hängt die Kolbenstange, deshalb geht sie fast gerade auf und ab. Das Stück kippt nur.",
    "Die Linie ist nur fast gerade, und weniger, je weiter die Stangen schwingen. Schau auf die Anzeige Seitwärts. Probiere Kurz aus, dann Lang, und achte auf den dunklen Weg. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Kurbel ist kürzer gezeichnet als in Browns Abbildung, weil die Lenkerstangen einem so langen Hub nicht folgen könnten. Die beiden Lenkerstangen sind gleich lang gemacht, die Halterungen, der Boden, der Zylinder und alle Maße sind erfunden, und das Schwungrad steht hinter dem Gestell. Die anderen Hübe wurden zum Vergleich hinzugefügt.",
  text: "Geradführung für eine stehende Maschine. A, A sind Lenkerstangen, die an einem Ende mit dem Gestell und am anderen mit einem schwingenden Stück oben auf der Kolbenstange verbunden sind."
});
