M507.tr(152, {
  title: "Ellipsograph",
  lede: "Eine flache Stange hat zwei Stifte, die in zwei Nuten gleiten, die im rechten Winkel zueinander liegen, und einen Zeichenstift, der an der Stange befestigt ist. Wenn du die Stange drehst, zeichnet der Stift ein Oval, eine Ellipse. Zeichner benutzten dieses Werkzeug für Ovale, die ein Zirkel nicht zeichnen kann.",
  alt: "Eine flache, plusförmige Platte mit einer geraden Nut in jedem Arm, die auf einem Brett liegt. Darauf ruht eine lange, schräge Stange. Zwei Stifte an der Stange gleiten in den Nuten, und ein roter Zeichenstift nahe dem oberen linken Ende der Stange zeichnet ein dunkles Oval um die Platte.",
  parts: {
    frame: { name: "Kreuzstück", note: "Eine plusförmige Platte, die sich nicht bewegt. Jeder ihrer beiden Arme hat eine gerade Nut, und die Nuten kreuzen sich in der Mitte." },
    bar: { name: "Querstange", note: "Eine flache Stange, die du drehst. Sie liegt auf dem Kreuzstück, und ihre Stifte werden in den Nuten geführt." },
    stud: { name: "Stifte", note: "Zwei Stifte unter der Stange. Einer gleitet in der waagerechten Nut und der andere in der senkrechten, also kann sich jeder nur geradeaus bewegen." },
    pin: { name: "Zeichenstift", note: "Der rote Zeichenstift ist an der Stange befestigt, hinter einem der Stifte. Achte auf ihn. Er hinterlässt eine dunkle Linie, während er herumwandert." }
  },
  controls: { e: { label: "Abstand des Zeichenstifts vom Stift", presets: { 30: "Nah", 60: "Mittel", 105: "Weit" } } },
  readouts: { w: "Breite", h: "Höhe", a: "Stangendrehung" },
  how: [
    "Die beiden Stifte sitzen in zwei Nuten, die sich im rechten Winkel kreuzen. Die Stange hat zwischen ihnen eine feste Länge. Wenn also ein Stift zur Mitte hin gleitet, muss der andere von der Mitte weg gleiten.",
    "Der Zeichenstift ist an der Stange befestigt, hinter einem Stift. Während sich die Stange dreht, gleiten die Stifte geradlinig hin und her, und der Zeichenstift läuft in einem Oval herum. Es ist breit in Richtung der waagerechten Nut und niedriger in Richtung der senkrechten.",
    "Probiere „Nah“ aus, dann „Weit“. Je näher der Zeichenstift am Stift sitzt, desto flacher wird das Oval."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt zwei Nuten in jedem Arm. Das Modell hat in jedem nur eine, und das reicht den Stiften. Das Brett unter dem Kreuzstück, die Dicke von Platte und Stange und alle Maße sind erfunden. Die Linie wird etwas über dem Brett gezeichnet, damit man sie sieht. Die anderen Stellungen des Zeichenstifts wurden zum Vergleich hinzugefügt.",
  values: {},
  text: "Ein Ellipsograph. Die Querstange (in schräger Stellung gezeigt) trägt zwei Stifte, die in den Nuten des Kreuzstücks gleiten. Wird die Querstange gedreht, so beschreibt ein daran befestigter Zeichenstift durch die geradlinige Bewegung der Stifte in den Nuten eine Ellipse."
});
