M507.tr(48, {
  title: "Klauenkupplung mit Losrad",
  lede: "Ein Zahnrad dreht sich die ganze Zeit, aber die Welle, auf der es sitzt, bleibt stehen. Schiebe eine gleitende Kupplung gegen das Zahnrad, und die Welle beginnt, sich mit ihm zu drehen. Der Motor muss nie anhalten.",
  alt: "Ein kleines Zahnrad oben treibt ein großes an, das lose auf einer Welle sitzt. Eine gezahnte Hälfte einer Kupplung ist am großen Zahnrad befestigt. Eine zweite gezahnte Hälfte gleitet auf der Welle, bewegt von einem gebogenen Hebel darunter.",
  parts: {
    drive: { name: "Ritzel", note: "Das kleine Antriebsrad oben. Es hört nie auf, sich zu drehen." },
    loose: { name: "Losrad", note: "Wird vom Ritzel gedreht. Es ist nicht an der Welle befestigt, deshalb dreht es sich für sich. Eine Hälfte der Kupplung, mit eckigen Zähnen, den Klauen, ist an seiner Seite befestigt." },
    clutch: { name: "Gleitende Kupplung", note: "Die andere Hälfte der Kupplung. Sie gleitet auf einer langen Passfeder auf der Welle, deshalb dreht sie sich immer mit der Welle." },
    out: { name: "Welle", note: "Die Welle, die angetrieben wird. Achte auf den dunklen Streifen nahe ihrem rechten Ende." },
    lever: { name: "Hebel", note: "Schiebt die gleitende Kupplung hinein oder zieht sie heraus. Ein Ring in einer Nut lässt die Kupplung sich drehen, während der Hebel sie hält." }
  },
  controls: { clutch: { label: "Kupplung", options: { in: "Eingekuppelt", out: "Ausgekuppelt" } } },
  readouts: { in: "Antriebswelle", out: "Abtriebswelle" },
  how: [
    "Ein kleines Zahnrad, Ritzel genannt, dreht das große Zahnrad die ganze Zeit. Das Zahnrad sitzt lose auf der Welle, deshalb bleibt die Welle stehen. Eine Hälfte einer Kupplung ist an der Seite des Zahnrads befestigt und dreht sich mit ihm.",
    "Die andere Hälfte gleitet auf einer langen Passfeder auf der Welle. Sie kann sich auf der Welle nicht drehen, nur gleiten. Schiebe sie hinein, und ihre Klauen passen zwischen die Klauen der drehenden Hälfte. Jetzt drehen sich das Zahnrad, die Kupplung und die Welle zusammen. Das große Zahnrad dreht sich in die andere Richtung als das Ritzel, deshalb hat seine Geschwindigkeit ein Minuszeichen.",
    "Probiere Eingekuppelt aus und achte auf die Klauen. Sie warten Spitze an Spitze, bis die Lücken herumkommen, fallen dann hinein, und die Welle springt sofort auf volle Geschwindigkeit. Probiere Ausgekuppelt aus, und die Welle läuft langsam aus."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnete abgerundete Zähne an der Kupplung; hier werden eckige Klauen verwendet. In der Zeichnung scheint das Ritzel innerhalb des Randes des großen Zahnrads zu sitzen, deshalb greift es hier an der oberen Vorderseite des Zahnrads ein, was von vorn genauso aussieht. Die Größen, die Zähnezahlen, der Ständer und der Griff sind erfunden.",
  values: {},
  text: "Klauenkupplung. Das Ritzel oben gibt dem Zahnrad darunter eine fortlaufende Drehbewegung; an diesem ist die halbe Kupplung befestigt, und beide drehen sich lose auf der Welle. Wenn man der Welle Bewegung geben will, wird der andere Teil der Kupplung, der auf einer in der Welle befestigten Passfeder gleitet, durch den Hebel in Eingriff gebracht."
});
