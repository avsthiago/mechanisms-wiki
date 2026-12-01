M507.tr(7, {
  title: "Ein-, Aus- und Umkehrgetriebe",
  lede: "Ein Riemen kann eine senkrechte Welle in die eine Richtung, in die andere oder gar nicht drehen. Du schiebst den Riemen nur seitlich auf eine andere Scheibe. Der Motor oben muss dafür nie anhalten oder die Richtung wechseln.",
  alt: "Eine breite Scheibe oben treibt über einen Riemen drei schmale Scheiben auf einer waagerechten Welle an. Eine dünne Welle läuft in einer hohlen. Zwei Kegelräder darauf stehen sich gegenüber und greifen beide in ein drittes Kegelrad auf einer senkrechten Welle. Eine Gabel hält den Riemen.",
  parts: {
    drive: { name: "Antriebsscheibe", note: "Eine breite Scheibe auf der oberen Welle, von einem Motor gedreht. Sie dreht sich immer in dieselbe Richtung. Sie ist breit genug für den Riemen in jeder Stellung." },
    hollow: { name: "Hohlwelle", note: "Ein Rohr, an dessen einem Ende die linke Scheibe sitzt und am anderen das rechte Kegelrad. Der dunkle Streifen zeigt, wie es sich dreht." },
    out: { name: "Senkrechte Welle", note: "Wird vom oberen Kegelrad gedreht, das zwischen den beiden unteren Rädern sitzt. Achte auf den roten Zeiger, dann siehst du, in welche Richtung sie sich dreht." },
    belt: { name: "Riemen und Gabel", note: "Der Riemen trägt die Drehung nach unten zu einer der drei schmalen Scheiben. Die Gabel schiebt ihn seitlich von einer Scheibe zur nächsten." },
    loose: { name: "Losscheibe", note: "Die mittlere Scheibe. Sie ist nicht fest mit ihrer Welle verbunden. Liegt der Riemen darauf, dreht sie sich nur für sich allein." },
    inner: { name: "Innere Welle", note: "Läuft im Rohr und ragt an beiden Enden heraus. Die rechte Scheibe sitzt fest an einem Ende und das linke Kegelrad am anderen." }
  },
  controls: { belt: { label: "Riemenstellung", options: { fwd: "Vorwärts", loose: "Lose", rev: "Rückwärts" } } },
  readouts: { b: "Hohlwelle", a: "Innen", c: "Senkrecht" },
  how: [
    "Drei schmale Scheiben sitzen nebeneinander unter dem Riemen. Nur die, auf der der Riemen liegt, wird mitgenommen. Die Gabel schiebt den Riemen von einer Scheibe zur nächsten, während sich die obere Scheibe immer weiter in dieselbe Richtung dreht.",
    "Die linke Scheibe sitzt fest an einem Hohlrohr, das ein Kegelrad trägt. Die rechte Scheibe sitzt fest an einer dünnen Welle, die im Rohr läuft und am fernen Ende ein zweites Kegelrad trägt. Diese beiden Räder stehen sich zu beiden Seiten des oberen Rades gegenüber. So dreht das eine die senkrechte Welle in die eine Richtung und das andere in die andere.",
    "Die mittlere Scheibe ist lose, deshalb dreht sie sich allein und nichts anderes bewegt sich. Probiere Vorwärts aus, dann Lose, dann Rückwärts, und achte auf den roten Zeiger. Ein Minuszeichen bedeutet, dass sich eine Welle entgegen dem Riemen dreht. Die innere und die hohle Welle drehen sich immer in entgegengesetzte Richtungen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Die Größen, die Zähnezahlen und der Rahmen sind erfunden. Brown zeigt nicht, wie der Riemen bewegt wird, deshalb wurde die Schiebegabel hinzugefügt. Er sagt nicht, worauf sich die mittlere Scheibe dreht; hier sitzt sie lose auf der Hohlwelle.",
  text: "Eine Methode, die senkrechte Welle links ein-, auszurücken und umzukehren. Der Riemen liegt auf der mittleren der drei Scheiben auf den unteren Wellen, a, b; diese Scheibe ist lose, und deshalb wird den Wellen keine Bewegung mitgeteilt. Wird der Riemen auf die linke Scheibe geschoben, die fest auf der Hohlwelle, b, sitzt, welche das Kegelrad, B, trägt, so wird der senkrechten Welle Bewegung in einer Richtung mitgeteilt; und wird er auf die rechte Scheibe geschoben, so wird die Bewegung durch das Rad, A, übertragen, das fest auf der Welle, a, sitzt, die im Inneren von b läuft, und die Richtung der senkrechten Welle wird umgekehrt."
});
