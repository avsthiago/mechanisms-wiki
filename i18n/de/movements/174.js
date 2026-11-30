M507.tr(174, {
  title: "Werkbankklemme",
  lede: "Zwei gebogene Backen drehen sich auf Schrauben, die an einer Werkbank befestigt sind. Wird ein Brett zwischen sie geschoben, drehen sich die Backen und schließen sich an seinen Seiten. Je fester das Brett geschoben wird, desto fester wird es gehalten.",
  alt: "Eine flache Platte mit zwei gebogenen Backen, eine über der anderen, jede auf einer Schraube drehbar. Ihre linken Enden kreuzen sich wie die Spitzen einer Zange. Jede Backe hat rechts einen runden Wulst. Ein langes Brett kommt von rechts zwischen den Wülsten herein und endet dort, wo die Backen es einklemmen.",
  parts: {
    board: { name: "Brett", note: "Das Brett wird von rechts hineingeschoben. Es ist das Einzige, was du bewegst. Es dreht die Backen, während es hineingeht." },
    jaw: { name: "Backen", note: "Zwei gebogene Arme, jeder auf seiner eigenen Schraube drehbar. Der runde Wulst rechts wird vom Brett aufgedrückt. Das linke Ende schließt sich dann am Brett." },
    screw: { name: "Schrauben", note: "Sie halten jede Backe an der Platte und lassen sie sich drehen. Sie bewegen sich nicht." },
    mark: { name: "Roter Streifen", note: "Ein Streifen auf dem Brett. Achte auf ihn, um zu sehen, wie weit das Brett hineingegangen ist." }
  },
  controls: { t: { label: "Dicke des Bretts", presets: { 50: "Dünn", 70: "Mittel", 80: "Dick" } } },
  readouts: { x: "Brett drin", a: "Backenwinkel" },
  how: [
    "Schieb das Brett von rechts hinein. Sein Ende trifft auf den runden Wulst jeder Backe und drückt die Wülste auseinander. Jede Backe dreht sich auf ihrer Schraube, also schwingt ihr linkes Ende zum Brett hin.",
    "Die Backen drehen sich nur, solange das Ende des Bretts über die Wülste läuft. Danach gleitet das Brett unter ihnen hindurch. Bald erreicht das Brett die gebogenen linken Enden der Backen und kann nicht weiter. Jetzt ist es festgehalten, und fester Schieben hält es fester. Zieh das Brett heraus, und die Backen schwingen zurück.",
    "Probiere „Dünn“ aus, dann „Dick“. Achte auf den Backenwinkel und darauf, wie weit das Brett hineingeht, bevor es festgehalten wird."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die zwei Backen, die zwei Schrauben und das Brett. Die genaue Form der Backen, die Rückplatte, der Sockel, die Anschläge, die die Backen offen halten, und die Auswahl der Brettdicke sind erfunden. Die Backen liegen dort, wo sich ihre Spitzen kreuzen, hintereinander, also berühren sie sich nicht. Eine echte Klemme bräuchte eine leichte Feder, um die Backen wieder zu öffnen, und die Reibung ist weggelassen.",
  values: {},
  text: "Schreiner-Werkbankklemme. Wird die Klemme zwischen die Backen geschoben, so werden diese veranlasst, sich auf den Schrauben zu drehen und die Seiten zu klemmen"
});
