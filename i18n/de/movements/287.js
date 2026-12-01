M507.tr(287, {
  title: "Federregler",
  lede: "Zwei Kugeln sind an der Mitte zweier gebogener Stahlfedern befestigt, die sich mit einer Spindel drehen. Steigt die Drehzahl, ziehen die Kugeln die Federn weiter nach außen. Die Federn werden von Ende zu Ende kürzer und heben so eine Muffe, die das Dampfventil der Maschine bedienen kann.",
  alt: "Eine senkrechte Spindel mit einem Bund nahe der Spitze und einer gleitenden Muffe nahe dem Fuß. Zwei flache Federn bauchen sich zwischen Bund und Muffe nach außen, wie die Seiten eines Fasses. Auf der Mitte jeder Feder sitzt eine abgeflachte Kugel. Ein Ring in einer Nut der Muffe bewegt einen Hebel auf einem Pfosten.",
  parts: {
    drive: { name: "Spindel und oberer Bund", note: "Die Maschine dreht die Spindel. Der obere Bund sitzt fest darauf und hält die oberen Enden der Federn." },
    springs: { name: "Federn", note: "Flache Stahlstreifen, nach außen gebogen. Sie biegen sich weiter, wenn die Kugeln ziehen, und federn zurück, wenn der Zug nachlässt." },
    balls: { name: "Kugeln", note: "An der Mitte jeder Feder befestigt. Sieh zu, wie sie bei steigender Drehzahl nach außen und oben schwingen." },
    sleeve: { name: "Gleitende Muffe", note: "Sie gleitet an der Spindel auf und ab und hält die unteren Enden der Federn. Sie dreht sich mit ihnen." },
    lever: { name: "Ring und Hebel", note: "Der Ring sitzt in der Nut der Muffe und dreht sich nicht mit. Er bewegt den Hebel, der zum Dampfventil führen würde." }
  },
  controls: { k: { label: "Federn", options: { soft: "Weich", mid: "Mittel", stiff: "Hart" } } },
  speed: { label: "Drehzahl der Maschine", unit: " U/min" },
  readouts: { out: "Kugeln außen", lift: "Muffe oben" },
  how: [
    "Die Maschine dreht die Spindel. Die Federn und Kugeln drehen sich mit. Drehende Dinge wollen nach außen fliegen, deshalb ziehen die Kugeln die Mitte jeder Feder von der Spindel weg.",
    "Eine Feder kann nicht länger werden. Biegt sich ihre Mitte weiter nach außen, müssen ihre beiden Enden näher zusammenkommen. Das obere Ende sitzt fest, deshalb wird die Muffe unten nach oben gezogen. Wird die Maschine langsamer, strecken sich die Federn und drücken die Muffe wieder nach unten. Ring und Hebel geben diese Auf-und-ab-Bewegung an das Dampfventil weiter.",
    "Schiebe den Regler für die Drehzahl hoch und runter und sieh dir die Kugeln und die Muffe an. Probiere dann weiche Federn aus. Sie lassen die Kugeln schon bei geringerer Drehzahl nach außen fliegen. Harte Federn halten sie drinnen, bis die Maschine schneller läuft."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt zwei Federn, deshalb sind es hier auch zwei. Der Boden, das Lager, der Ring, der Hebel und sein Pfosten sind erfunden. Jede Feder ist als halbe Welle gezeichnet, deren Länge sich nie ändert. Ihre Härte ist so berechnet, als würde sie sich nur biegen, was für kleine Änderungen ihrer Wölbung nah genug dran ist. Die Gewichte von Kugel und Muffe, die Federstärken und die Reibung, die die Bewegung beruhigt, sind so gewählt, dass es richtig aussieht. Anschläge verhindern, dass die Federn gerade werden oder sich zu stark wölben.",
  values: {},
  text: "Pickerings Regler. Die Kugeln sind an Federn befestigt, deren oberes Ende jeweils an einem Bund auf der Spindel befestigt ist und deren unteres Ende an einem Bund auf der gleitenden Muffe. Die Federn geben der Fliehkraft der Kugeln in angemessenem Maß nach und heben die Muffe an. Lässt die Fliehkraft nach, ziehen sie die Kugeln zur Spindel hin und senken die Muffe."
});
