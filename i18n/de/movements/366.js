M507.tr(366, {
  title: "Bohrmaschine",
  lede: "Eine Kurbel dreht ein großes Kegelrad, das ein kleines Zahnrad, das Ritzel, auf einer senkrechten Bohrerwelle dreht, sodass sich der Bohrer schnell dreht. Die Bohrerwelle kann durch das kleine Rad gleiten, und ein Fußtritt drückt sie in das Werkstück, während sie sich dreht.",
  alt: "Ein Gestell hält ein großes Kegelrad auf einer waagerechten Welle mit Kurbel, das in ein kleines Kegelrad auf einer senkrechten Bohrerwelle greift. Der Bohrer hängt unter dem Gestell. Ein langer Trethebel unten ist durch eine Stange und einen Winkelhebel mit dem oberen Ende der Bohrerwelle verbunden.",
  parts: {
    big: { name: "Kurbel und Antriebsrad", note: "Du drehst die Kurbel. Das Antriebsrad auf derselben Welle hat doppelt so viele Zähne wie das kleine." },
    small: { name: "Ritzel", note: "Dreht sich zweimal bei jeder Umdrehung des Antriebsrads. Es dreht die Bohrerwelle, lässt sie aber auf und ab gleiten." },
    drill: { name: "Bohrerwelle", note: "Dreht sich mit dem kleinen Rad und gleitet durch es nach unten. Eine Nut entlang der Welle hält eine Feder im Rad. Schau, wie sie hinuntergeht." },
    levers: { name: "Tretschemel und Hebel", note: "Tritt auf das Ende des Tretschemels, dann hebt sich die Stange, und der Winkelhebel oben drückt den Bohrer nach unten." }
  },
  controls: { p: { label: "Tretschemel gedrückt", presets: { "0": "Oben", "50": "Halb", "100": "Unten" } } },
  speed: { label: "Kurbeltempo" },
  readouts: { c: "Kurbel", d: "Bohrer", p: "Bohrer unten" },
  how: [
    "Dreh die Kurbel. Das Antriebsrad dreht sich mit, und seine Zähne schieben die Zähne des kleinen Rads. Das kleine Rad hat halb so viele Zähne, also dreht es sich doppelt so schnell. Es sitzt auf der senkrechten Bohrerwelle, also dreht sich der Bohrer doppelt so schnell wie die Kurbel.",
    "Die Bohrerwelle geht durch das kleine Rad. Eine Nut entlang der Welle sorgt dafür, dass Rad und Welle sich zusammen drehen, aber die Welle kann gleiten. Tritt auf den Tretschemel, dann drücken die Hebel die Welle nach unten, während die Räder sie weiter drehen.",
    "Probiere aus, den Tretschemel halb zu drücken und dann ganz nach unten, und schau, wie der Bohrer nach unten geht, während er sich dreht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Gestell, der Boden und der Ständer für den Tretschemel wurden hinzugefügt, damit es steht. Die Zahl der Zähne, die Größen und wie weit der Bohrer nach unten kann, sind erfunden. Nut und Feder im kleinen Rad sind verdeckt, daher zeigt nur ein Streifen auf der Welle die Nut.",
  values: {},
  text: "Bohrmaschine. Durch das große Kegelrad wird die senkrechte Bohrerwelle in Drehung versetzt, die durch das kleine Kegelrad gleitet, aber durch eine Feder und Nut gezwungen wird, sich mit ihm zu drehen, und durch einen Tritt, der mit dem oberen Hebel verbunden ist, niedergedrückt wird."
});
