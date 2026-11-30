M507.tr(384, {
  title: "Helicograph",
  lede: "Ein kleines Rad läuft um einen Stift, der im Papier steckt, und zeichnet eine Spirale. Das Rad sitzt auf einer Schraube, also kriecht es bei jeder Umdrehung auch an der Schraube entlang. So rückt es langsam weiter vom Stift weg oder näher heran.",
  alt: "Ein Stift mit flachem Kopf steckt in einem Blatt Papier. Eine Gewindestange ist an einer Platte auf dem Stift befestigt und liegt flach über dem Papier. Nahe ihrem fernen Ende ruht ein kleines Rad mit gerändeltem Rand, von einer Mutter gehalten, auf dem Papier.",
  parts: {
    pin: { name: "Mittelstift", note: "Steckt im Papier und bewegt sich nicht. Alles andere dreht sich um ihn." },
    arm: { name: "Gewindestange", note: "Eine Stange mit Schraubengewinde, an einer Platte befestigt, die sich auf dem Stift dreht. Sie dreht sich nicht um ihre eigene Länge." },
    wheel: { name: "Rad und Mutter", note: "Das Rad ist auf die Stange geschraubt. Es rollt auf dem Papier und wandert beim Drehen am Gewinde entlang. Am roten Streifen siehst du, wie es sich dreht." },
    paper: { name: "Papier", note: "Farbiges Durchschlagpapier liegt mit der Farbseite nach unten darauf, sodass das drückende Rad eine Linie hinterlässt." }
  },
  controls: { pitch: { label: "Gewinde der Stange", options: { "3": "Fein", "6": "Grob" } } },
  speed: { label: "Drehtempo" },
  readouts: { n: "Umdrehungen", r: "Abstand vom Stift", g: "Linienabstand" },
  viewLabels: { top: "Papier" },
  how: [
    "Schieb die Stange um den Stift herum, und das Rad rollt auf dem Papier. Das Rad ist wie eine Mutter auf einen Bolzen auf die Stange geschraubt. Während es rollt, wandert es also auch an der Stange entlang. Die Linie, die es hinterlässt, ist kein Kreis, sondern eine Spirale.",
    "Je weiter das Rad vom Stift entfernt ist, desto länger ist sein Weg rundherum, und desto öfter dreht es sich. Mehr Drehungen heißen mehr Gewinde, also rückt es jedes Mal weiter hinaus. Darum werden die Abstände zwischen den Linien nach außen größer. Dreh die Stange in die andere Richtung, und das Rad wandert auf derselben Spirale zurück nach innen.",
    "Das Gewinde bestimmt, wie weit sich das Rad bei jeder Drehung bewegt. Probiere Fein aus, dann Grob, und vergleiche, wie eng die Linien liegen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Größen von Rad, Stange und Gewinde sind erfunden. Die Stange wird für dich herumgedreht, bis zum Ende des Gewindes und dann zurück. Die gezeichnete Linie wird dort gezeigt, wo das Rad berührt. Das Durchschlagpapier selbst ist weggelassen.",
  values: {},
  text: "Helicograph oder Instrument zum Zeichnen von Schraubenlinien. Das kleine Rad beschreibt, indem es sich um den festen Mittelpunkt dreht, eine Volute oder Spirale, indem es sich auf der mit Gewinde versehenen Achse in beiden Richtungen bewegt, und überträgt diese auf das Zeichenpapier, auf das Durchschlagpapier mit der Farbseite nach unten gelegt ist."
});
