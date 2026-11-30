M507.tr(233, {
  title: "Sperren für ein Laternenrad",
  lede: "Ein Laternenrad hat runde Stifte statt Zähne. Hier liegen zwei verschiedene Sperren auf den Stiften. Die eine ist eine feste Klinke, die das Rad in einer Richtung hält. Die andere stützt es nur.",
  alt: "Eine aufrechte Scheibe mit einem Ring runder Stifte, die aus ihrer Fläche ragen, dreht sich auf einer Welle. Links trägt ein weit außen angelenkter Hebel eine kleine Rolle, die zwischen zwei Stiften sitzt. Rechts liegt ein flacher Stab, an seinem fernen Ende angelenkt, auf den Stiften, und sein abgeschnittenes Ende drückt gegen einen Stift.",
  parts: {
    wheel: { name: "Laternenrad", note: "Eine Scheibe mit einem Ring runder Stifte, blass gezeichnet. Die Stifte übernehmen die Arbeit der Zähne." },
    roller: { name: "Rollenhebel", note: "Ein schwerer Hebel mit einem kleinen Rad an seinem Ende. Das Rad setzt sich in die Mulde zwischen zwei Stiften. Es sperrt das Rad nie, darum wird es nie rot." },
    hook: { name: "Hakenstab", note: "Ein flacher Stab, dessen Ende schräg abgeschnitten ist. Ein Stift, der auf das abgeschnittene Ende läuft, wird sofort gestoppt. Er wird rot, solange er hält." }
  },
  controls: { use: { label: "Sperren auf dem Rad", options: { both: "Beide", roller: "Rollenhebel", hook: "Hakenstab" } } },
  readouts: { hand: "Hand versucht", gear: "Rad dreht sich" },
  how: [
    "Das Rad wird gegen den Uhrzeigersinn gedreht, wie von einer Hand. Die Stifte oben gleiten unter den flachen Stab und heben ihn an, dann fällt er mit einem Klick zurück. Die Rolle fährt über jeden Stift und setzt sich in die nächste Mulde. Dann versucht die Hand, das Rad zurückzudrehen, im Uhrzeigersinn. Die Anzeigen zeigen ein Minuszeichen für den Uhrzeigersinn.",
    "Beim Zurückdrehen läuft ein Stift gegen das schräge Ende des flachen Stabs. Der Druck zielt zurück entlang des Stabs und ein wenig nach unten, darum wird der Stab fester auf die Stifte gedrückt. Er kann sich nicht heben, und das Rad bleibt stehen. Die Rolle ist anders. Ein Stift trifft sie auf ihrer runden Seite, darum rollt sie bei einem Druck von jeder Seite einfach hinauf und hinüber.",
    "Die Rolle sperrt das Rad also nicht. Ihr Gewicht hält das Rad nur davon ab, zu wandern, wenn nichts es schiebt, und gibt jedem festen Druck in beide Richtungen nach. Probiere den Rollenhebel allein aus und sieh, wie das Rad ebenso leicht zurück wie vorwärts geht. Probiere dann den Hakenstab allein aus."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur einen Teil des Rades und die beiden Sperren. Die aufrechte Platte, die Gelenkstifte und die Zahl der Stifte sind erfunden. Brown zeichnet den Rollenhebel über einen Stift hinweg. Hier läuft der Hebel dicht vor den Stiften, und nur seine Rolle reicht zwischen sie hinab. Eine abgeschaltete Sperre wird einfach weggenommen.",
  values: {},
  text: "Zeigt zwei verschiedene Arten von Sperren für ein Laternenrad."
});
