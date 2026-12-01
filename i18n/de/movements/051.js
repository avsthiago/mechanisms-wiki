M507.tr(51, {
  title: "Kardangelenk",
  lede: "Ein Kardangelenk lässt eine Welle eine andere drehen, die in einem Winkel auf sie trifft. Jede Welle endet in einer Gabel aus schwerem flachem Band, auf der fernen Seite offen. Ein Kreuz, das zwischen den beiden Gabeln eingesteckt ist, verbindet sie, sodass die Drehung um den Knick herumgeht.",
  alt: "Zwei Wellen fallen nach links und rechts ab wie ein flaches Dach. Jede wird zu einer Gabel aus breitem flachem Band, die sich wie ein Oval herumbiegt, aber am fernen Ende offen bleibt. Die beiden Gabeln reichen aneinander vorbei, und ein schweres flaches Kreuz mit vier breiten Enden ist zwischen ihnen an den Spitzen der Gabeln eingesteckt. Jede Welle endet in einem kleinen Lager auf einem Pfosten und trägt einen roten Zeiger.",
  parts: {
    drive: { name: "Antriebswelle", note: "Dreht sich mit gleichmäßiger Geschwindigkeit. Ihre Gabel ist an zwei Enden des Kreuzes festgesteckt. Achte auf ihren roten Zeiger." },
    driven: { name: "Abtriebswelle", note: "Ihre Gabel ist an den anderen zwei Enden des Kreuzes festgesteckt. Achte darauf, wie ihr roter Zeiger vorauseilt und zurückfällt, wenn das Gelenk geknickt ist." },
    cross: { name: "Kreuz", note: "Ein flaches Stück mit vier Armen, in der Mitte schmal und an den Enden breit. In jeder Gabel stecken zwei Enden, sodass sich die Gabeln gegeneinander neigen und trotzdem zusammen drehen können." }
  },
  controls: { bend: { label: "Knick zwischen den Wellen", presets: { 0: "Gerade", 20: "Etwas geknickt", 40: "Wie gezeichnet" } } },
  readouts: { in: "Antrieb", out: "Abtrieb" },
  how: [
    "Die linke Welle dreht sich, und ihre Gabel nimmt zwei Enden des Kreuzes mit herum. Die anderen zwei Enden sind in der Gabel der rechten Welle festgesteckt, also muss sich auch diese Welle drehen. Jede Gabel kann auf ihrem eigenen Stiftpaar schwenken. Die offene Seite jeder Gabel lässt der anderen Gabel Platz, an ihr vorbeizuschwingen. Das macht es möglich, dass sich die beiden Wellen in einem Winkel treffen.",
    "Wenn die Wellen in einer geraden Linie liegen, drehen sich beide gleich schnell. Wenn sie geknickt sind, macht die Abtriebswelle trotzdem eine Umdrehung für jede Umdrehung der Antriebswelle, aber nicht gleichmäßig. Zweimal in jeder Umdrehung läuft sie schneller als die Antriebswelle, und zweimal läuft sie langsamer. Das Kreuz muss beim Herumgehen wackeln, und das Wackeln schiebt die Abtriebswelle voraus und lässt sie dann zurückfallen.",
    "Probiere Gerade aus, dann Etwas geknickt, dann Wie gezeichnet. Achte auf die Anzeige Abtrieb und die beiden roten Zeiger. Je stärker das Gelenk geknickt ist, desto stärker schwankt die Geschwindigkeit."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur die beiden Wellenenden, ihre Gabeln und das Kreuz. Die Lager, Pfosten und der Sockel, die roten Zeiger und alle Größen sind erfunden. Der Knickregler wurde hinzugefügt, um zu zeigen, was der Winkel ändert.",
  values: {},
  text: "Zwei Arten von Kardangelenken."
});
