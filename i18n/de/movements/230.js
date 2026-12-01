M507.tr(230, {
  title: "Zwei Kurbeln im rechten Winkel",
  lede: "Zwei Wellen drehen sich gemeinsam, weil lange Laschen ihre Kurbeln verbinden. Es gibt zwei Laschenpaare, um eine Vierteldrehung versetzt. Wenn das eine Paar nicht mehr zieht, zieht das andere mit voller Kraft, sodass die Wellen nie hängen bleiben.",
  alt: "Zwei parallele Wellen, eine über der anderen. Jede hat am fernen Ende eine Kurbel und am nahen Ende eine Scheibe. Eine lange Lasche verbindet die beiden Kurbeln, und eine zweite Lasche verbindet die beiden Scheiben.",
  parts: {
    drive: { name: "Antriebswelle", note: "Die obere Welle. Sie trägt am fernen Ende eine Kurbel und am nahen Ende eine Scheibe." },
    driven: { name: "Angetriebene Welle", note: "Die untere Welle. Sie wird von den Laschen gedreht und bleibt immer im Takt mit der oberen." },
    link: { name: "Laschen", note: "Ein Stab verbindet die beiden fernen Kurbeln, einer die beiden Scheiben. Jeder Stab bleibt aufrecht und gleitet im Kreis herum." },
    pin: { name: "Kurbelzapfen", note: "Sie verbinden die Laschen mit den Kurbeln und Scheiben. Sieh zu, wie sie um eine Vierteldrehung versetzt herumgehen." }
  },
  controls: { ang: { label: "Winkel zwischen den beiden Paaren", unit: "°", presets: { "0": "Gleicher Winkel", "45": "Halb", "90": "Rechter Winkel" } } },
  readouts: { far: "Ferne Lasche zieht", near: "Nahe Lasche zieht" },
  how: [
    "Achte auf die beiden langen Laschen. Die Kurbeln sind gleich lang, und die Laschen sind so lang wie der Abstand zwischen den Wellen. So bleibt jede Lasche aufrecht, wenn sie herumgeht, und die untere Welle dreht sich genau mit der oberen.",
    "Eine Lasche kann eine Kurbel nicht drehen, wenn die Kurbel genau in ihre Richtung zeigt. Das ist ein Totpunkt. Die ferne Kurbel und die nahe Scheibe sind um eine Vierteldrehung versetzt. Ist eine Lasche an einem Totpunkt, zieht die andere mit voller Kraft. Die Anzeigen zeigen, wie stark jede Lasche ziehen kann.",
    "Probiere den Winkelregler aus. Bei einem rechten Winkel wechseln sich die beiden Anzeigen ab, und eine ist immer stark. Stell den Winkel auf Gleicher Winkel, dann fallen beide zusammen auf null. Darum braucht Brown kein schweres Rad, um die Wellen über den Totpunkt zu tragen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet die Wellen frei in der Luft, darum sind keine Lager gezeichnet. Die beiden langen Laschen sind als flache Stäbe vor den Kurbeln und den Scheiben gezeigt. Alle Größen sind erfunden. Die Anzeigen des Zugs zeigen, wie viel von jeder Kurbel quer zu ihrer Lasche steht, als Anteil ihres Bestwerts. Brown zeigt nur rechte Winkel, und der Regler ist hinzugefügt.",
  values: {},
  text: "Drehbewegung in ebensolche. Die Pleuelstangen sind so angeordnet, dass, wenn ein Paar verbundener Laschen über den Totpunkt hinaus ist oder am Ende seines Hubes steht, das andere im rechten Winkel dazu steht. So ist eine ununterbrochene Bewegung ohne Schwungrad gesichert."
});
