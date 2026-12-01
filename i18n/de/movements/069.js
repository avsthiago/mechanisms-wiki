M507.tr(69, {
  title: "Einzahn-Antrieb",
  lede: "Ein kleines Rad mit einem Zahn dreht ein großes Zahnrad jeweils um einen Zahn weiter. Zwischen den Stößen sitzt der runde Rand des kleinen Rades zwischen zwei Zähnen und hält das große Rad fest. So lässt sich auf einfache Weise ein Rad in Schritten sehr langsam drehen.",
  alt: "Ein großes Rad mit vielen spitzen Zähnen rundherum und ein kleines rundes Rad oben rechts davon, beide auf kurzen Wellen in einer aufrechten Platte. Das kleine Rad hat einen kurzen roten Zahn zwischen zwei Ausschnitten.",
  parts: {
    drive: { name: "Antriebsrad", note: "Ein kleines rundes Rad mit einem einzelnen Zahn zwischen zwei Ausschnitten. Es dreht sich gleichmäßig. Achte darauf, wie der rote Zahn das große Rad schiebt." },
    driven: { name: "Getriebenes Rad", note: "Ein großes Rad mit spitzen Zähnen rundherum. Der dunkle Streifen zeigt, wie weit es sich gedreht hat." }
  },
  readouts: { in: "Antriebsrad", out: "Getriebenes Rad" },
  how: [
    "Das kleine Rad dreht sich gleichmäßig. Einmal pro Umdrehung fasst sein Zahn einen Zahn des großen Rades. Er schiebt das große Rad um einen Zahn weiter und lässt dann los.",
    "In der übrigen Zeit liegt der runde Rand des kleinen Rades zwischen zwei Zähnen und berührt beide Spitzen. Das große Rad kann sich also in keine Richtung drehen. Die Ausschnitte neben dem Zahn lassen die Spitzen vorbeischwingen, während sich das große Rad bewegt.",
    "Das große Rad bewegt sich bei jeder Umdrehung des kleinen Rades um einen Zahn, es dreht sich also sehr langsam. Zähle die Umdrehungen und die bewegten Zähne. Verlangsame dann die Drehzahl ganz, um zu sehen, wie der Zahn vom runden Rand übernimmt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Platte und die Größen sind erfunden, und die Ausschnitte sind so berechnet, dass nichts reibt. Brown zeichnet den Zahn weit über den runden Rand hinausragend. Ein so langer Zahn würde das große Rad um mehr als einen Zahn schieben, und der runde Rand würde dann gegen eine Spitze stoßen. Hier reicht der Zahn deshalb nur knapp über den Rand hinaus. Er gibt dem großen Rad zu Beginn des Schiebens einen kleinen Stoß.",
  values: { " turns": " Umdrehungen", " tooth": " Zahn", " teeth": " Zähne" },
  text: "B, ein kleines Rad mit einem Zahn, ist der Treiber, und der Umfang, der zwischen die Zähne des Rades A tritt, dient als Sperre oder Anschlag, solange der Zahn des kleinen Rades außer Tätigkeit ist."
});
