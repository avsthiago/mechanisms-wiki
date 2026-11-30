M507.tr(42, {
  title: "Schrägzahnräder auf sich kreuzenden Wellen",
  lede: "Zwei Zahnräder geben die Drehung zwischen Wellen weiter, die sich in einem Winkel kreuzen, eines über dem anderen. Das obere Zahnrad hat schräge Zähne. Die Schräge richtet seine Zähne an den Zähnen des unteren Rades aus, obwohl die beiden Wellen in verschiedene Richtungen zeigen.",
  alt: "Ein Zahnrad mit schrägen Zähnen auf einer waagerechten Welle, von der Seite gesehen, ruht auf einem Zahnrad mit geraden Zähnen. Die Welle des unteren Rades ist ebenfalls waagerecht, zeigt aber schräg weg, sodass man mehr von seiner Seite sieht. Jede Welle wird zwischen zwei Pfosten gehalten. Ein Zahn des oberen Rades ist rot.",
  parts: {
    drive: { name: "Antriebsrad", note: "Das obere Zahnrad. Seine Zähne sind schräg geschnitten, wie ein Stück Schraubengewinde." },
    driven: { name: "Abtriebsrad", note: "Das untere Zahnrad auf einer Welle, die in eine andere Richtung zeigt. Seine Zähne liegen dort in einer Linie mit den schrägen Zähnen, wo sich die beiden treffen." },
    tooth: { name: "Markierter Zahn", note: "Ein schräger Zahn, rot bemalt. Achte darauf, wie er herunterkommt und über die unteren Zähne gleitet." }
  },
  controls: { angle: { label: "Wellen kreuzen sich im Winkel von", options: { half: "Einem halben rechten Winkel", right: "Einem rechten Winkel" } } },
  readouts: { in: "Antrieb", out: "Abtrieb" },
  how: [
    "Das obere Zahnrad dreht sich auf einer waagerechten Welle. Seine Zähne sind schräg geschnitten. Das Zahnrad darunter sitzt auf einer Welle, die in eine andere Richtung zeigt. Wo sich die beiden treffen, liegen die schrägen Zähne in einer Linie mit den unteren Zähnen, also passen sie ineinander.",
    "Während sich das obere Zahnrad dreht, schiebt jeder schräge Zahn einen unteren Zahn weiter und gleitet gleichzeitig über ihn. Die beiden berühren sich nur an einer kleinen Stelle, deshalb passt dieser Antrieb für leichte Lasten. Die Regel ist einfach. Die Schräge der oberen Zähne plus die Schräge der unteren Zähne ergibt den Winkel zwischen den Wellen.",
    "Bei Wellen im Winkel von einem halben rechten Winkel sind die unteren Zähne gerade, also macht die obere Schräge alles. Probiere Einem rechten Winkel aus. Jetzt hat auch das untere Zahnrad schräge Zähne, und die beiden Schrägen ergeben zusammen einen rechten Winkel."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die ein Zahnrad mit schrägen Zähnen über einem Zahnrad mit geraden Zähnen auf einer Welle im Winkel zeigt. Die Pfosten, der Sockel, die Größen, die Winkel und die Zähnezahl sind erfunden. Das Paar im rechten Winkel wurde hinzugefügt, um zu zeigen, wie sich die Schrägen addieren.",
  values: {},
  text: "Verschiedene Arten von Zahnrädern, um Drehbewegung von einer Welle auf eine andere zu übertragen, die schräg dazu angeordnet ist."
});
