M507.tr(52, {
  title: "Stiftkupplung",
  lede: "Zwei Scheiben stehen sich auf zwei Wellen gegenüber. Die eine hat zwei Stifte, die herausragen, die andere hat zwei Löcher. Schiebe sie zusammen, und die Stifte fallen in die Löcher, sodass sich beide Wellen als eine drehen.",
  alt: "Eine Scheibe mit zwei kurzen Stiften auf ihrer Fläche, fest auf einer sich drehenden Welle. Eine zweite Scheibe mit zwei Löchern gleitet auf einer anderen Welle, bewegt von einem gebogenen Hebel darunter. Am fernen Ende sitzt eine Kupplung.",
  parts: {
    drive: { name: "Stiftscheibe", note: "Fest auf der Antriebswelle, die nie anhält. Zwei kurze Stifte, Bolzen genannt, ragen aus ihrer Fläche." },
    clutch: { name: "Gleitende Scheibe", note: "Hat zwei Löcher, die zu den Bolzen passen. Sie gleitet auf einer langen Passfeder auf der Abtriebswelle, deshalb dreht sie sich immer mit dieser Welle." },
    out: { name: "Abtriebswelle", note: "Startet und stoppt mit der gleitenden Scheibe. Ihr Ende dreht sich frei in einem Loch in der Stiftscheibe. Achte auf den dunklen Streifen." },
    lever: { name: "Hebel", note: "Schiebt die gleitende Scheibe gegen die Stiftscheibe oder zieht sie weg. Ein Ring in einer Nut lässt die Scheibe sich drehen, während der Hebel sie hält." }
  },
  controls: { clutch: { label: "Kupplung", options: { in: "Eingekuppelt", out: "Ausgekuppelt" } } },
  readouts: { in: "Antriebswelle", out: "Abtriebswelle" },
  how: [
    "Die Stiftscheibe dreht sich die ganze Zeit. Die gleitende Scheibe ist ein Stück entfernt, deshalb steht die Abtriebswelle still. Nichts berührt sich.",
    "Schiebe die gleitende Scheibe hinein, und sie trifft auf die Spitzen der Bolzen. Sie muss warten, bis ihre Löcher zu den Bolzen herumkommen. Dann rutschen die Bolzen hinein, und die beiden Scheiben sind verriegelt. Die Abtriebswelle springt sofort auf dieselbe Geschwindigkeit.",
    "Probiere Eingekuppelt aus und zähle, wie lange die Scheibe wartet. Bei nur zwei Bolzen kann sie bis zu eine halbe Umdrehung warten. Probiere dann Ausgekuppelt aus und achte darauf, wie die Welle ausläuft."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Größen, die Ständer und der Hebelgriff sind erfunden. Brown zeigt nicht, wo sich die beiden Wellen treffen; hier dreht sich das Ende der Abtriebswelle in einem Loch in der Stiftscheibe. Die Kupplung am rechten Ende der Abtriebswelle ist aus der Zeichnung übernommen; sie würde die Welle mit der nächsten verbinden.",
  values: {},
  text: "Eine andere Art von Klauenkupplung. Die Scheibe rechts hat zwei Löcher, die den in der anderen Scheibe befestigten Bolzen entsprechen; und wenn sie dagegengedrückt wird, treten die Bolzen in die Löcher, und die beiden Scheiben drehen sich zusammen."
});
