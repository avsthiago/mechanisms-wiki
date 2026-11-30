M507.tr(478, {
  title: "Dehnungs-Kondenstopf",
  lede: "Ein Topf, der Wasser aus einem Dampfrohr lässt, aber den Dampf zurückhält. Er funktioniert, weil sich ein Metallrohr bei Hitze ein wenig verlängert. Dampf lässt das Rohr sein Ende gegen ein Ventil drücken und es schließen.",
  alt: "Ein langes Rohr, an seinem linken Ende auf einem Block gehalten, läuft in eine hohle Kugel, die in der Mitte aufgeschnitten ist. In der Kugel steht das Rohrende einem Tauchkolben gegenüber, der von rechts hereinkommt. Ein belasteter Winkelhebel drückt den Tauchkolben zum Rohr hin. Ein Rohr geht vom Boden der Kugel nach unten.",
  parts: {
    pipe: { name: "Langes Rohr", note: "Es bringt Wasser und Dampf herein. Es ist links eingespannt, wenn es sich also verlängert, kann es nur nach rechts wachsen. Achte auf das rote Band nahe seinem Ende." },
    ball: { name: "Hohle Kugel", note: "Aufgeschnitten, damit du hineinsiehst. Das Rohr gleitet links durch einen engen Ring, und das Wasser verlässt sie durch das Rohr unten." },
    plunger: { name: "Tauchkolben", note: "Das Ventil. Er gleitet rechts durch einen engen Ring, und sein flaches Ende kann das Ende des langen Rohrs verschließen." },
    lever: { name: "Belasteter Hebel", note: "Ein Winkelhebel mit einem Gewicht an einem Arm. Das Gewicht schwenkt den anderen Arm zur Kugel hin und drückt den Tauchkolben zum Rohr." },
    screw: { name: "Anschlagschraube", note: "Sie geht durch den Hebel und stößt an einen Pfosten. Sie bestimmt, wie nahe der Tauchkolben ans Rohr kommen kann." }
  },
  controls: { screw: { label: "Anschlagschraube", options: { out: "Heraus", mid: "Mitte", in: "Hinein" } } },
  readouts: { d: "Rohr wächst", g: "Spalt" },
  closed: "Kugel",
  how: [
    "Wasser sammelt sich am Ende des langen Rohrs. Steht der Tauchkolben ein Stück vom Rohrende entfernt, läuft das Wasser durch den Spalt in die Kugel und durch das Rohr unten ab. Dann folgt der Dampf.",
    "Dampf ist heißer als Wasser, so erwärmt sich das Rohr und wird länger. Es ist links eingespannt, sein rechtes Ende kriecht also zum Tauchkolben hin, bis es sich an ihm schließt. Der Dampf ist nun eingesperrt. Sammelt sich mehr Wasser im Rohr, kühlt das Rohr ab, schrumpft, und der Spalt öffnet sich wieder. Der belastete Hebel lässt den Tauchkolben nachgeben, wenn das Rohr noch weiter wächst.",
    "Drehe die Anschlagschraube hinein oder heraus. Hineingedreht bleibt der Tauchkolben weiter entfernt, das Rohr öffnet also schon nach wenig Abkühlung. Herausgedreht muss das Rohr viel stärker abkühlen und mehr Wasser zurückhalten. Wähle Geschlossen, um den Topf so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die vordere Hälfte der Kugel und des Rohrs ist weggeschnitten, damit man hineinsieht. Ein echtes Rohr wächst nur um etwa einen Millimeter, zu wenig, um es zu sehen, deshalb ist das Wachstum um ein Vielfaches vergrößert; die Anzeigen geben glaubhafte echte Größen. Die Zeiten und Größen sind erfunden. Die Punkte zeigen das Wasser und den Dampf.",
  values: { " mm": " mm" },
  text: "Ein weiterer Kondenstopf (Rays Patent). Das Ventil a schließt und öffnet sich durch die Längsausdehnung und Zusammenziehung des Abflussrohrs A, das in der Mitte einer angebrachten hohlen Kugel C endet. Ein Teil des Rohrs ist fest an einer unbeweglichen Stütze B befestigt. Das Ventil besteht aus einem Tauchkolben, der in einer Stopfbuchse in der Kugel gegenüber dem Rohrende arbeitet und von einem belasteten Kniehebel D so weit zum Rohrende gedrückt wird, wie es eine Anschlagschraube b und ein Anschlag c erlauben. Ist das Rohr mit Wasser gefüllt, ist seine Länge so verringert, dass das Ventil offen bleibt; ist es aber mit Dampf gefüllt, ist es so ausgedehnt, dass das Ventil es schließt. Die Schraube b dient dazu, die Wirkung des Ventils einzustellen."
});
