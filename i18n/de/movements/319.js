M507.tr(319, {
  title: "Kompensationsunruh",
  lede: "Das Unruhrad einer guten Uhr hat einen Rand, der in zwei Hälften geschnitten ist. Jede Hälfte besteht aus Messing und Stahl, die fest verbunden sind. Wird es warm, krümmen sich die Hälften nach innen, und die Uhr geht gleich genau.",
  alt: "Ein Unruhrad von vorn gesehen. Ein gerader Balken läuft durch eine runde Nabe auf und ab, mit einer kleinen Schraube an jedem Ende. Vom oberen Ende läuft ein gebogener Streifen um die rechte Seite, vom unteren Ende ein weiterer um die linke Seite. Jeder Streifen trägt etwa auf halbem Weg einen Klotz und hört kurz vor dem Balken auf.",
  parts: {
    bar: { name: "Balken und Nabe", note: "Die Mitte der Unruh. Die Schrauben an seinen Enden dienen zum Einstellen der Uhr. Die Randhälften sind an seinen Enden befestigt." },
    rim: { name: "Randhälften", note: "Jede Hälfte ist außen aus Messing und innen aus Stahl, fest verbunden. Das freie Ende kann sich nach innen oder außen krümmen." },
    weights: { name: "Gewichte", note: "Zwei kleine Gewichte am Rand. Achte darauf, wie sie bei Wärme zur Mitte hin wandern." },
    spring: { name: "Unruhfeder", note: "Eine feine aufgerollte Feder hinter dem Rad. Sie zieht das Rad zur Mitte zurück, darum schwingt es weiter." }
  },
  controls: { temp: { label: "Temperatur" } },
  readouts: { plain: "Einfaches Rad", this: "Dieses Rad" },
  how: [
    "Das Rad schwingt an seiner Feder hin und her. Ändere die Temperatur und achte auf die freien Enden des Rands. Bei Wärme krümmen sie sich nach innen und bringen die Gewichte näher zur Mitte. Bei Kälte öffnen sie sich nach außen.",
    "Wärme verlangsamt eine einfache Uhr. Das Rad wird etwas größer und die Feder etwas schwächer. Ein Rad mit seinem Gewicht weit außen dreht sich träge, eins mit seinem Gewicht nahe der Mitte rasch. Zieht man die Gewichte nach innen, wird das Rad also wieder schneller. Das Messing außen dehnt sich stärker aus als der Stahl innen, und das biegt jede Hälfte nach innen.",
    "Die wirkliche Bewegung ist viel zu klein, um sie zu sehen, und das Modell macht sie viel größer. Probiere 5 °C aus, dann 35 °C, und vergleiche das einfache Rad mit diesem."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Feder, der Klotz, der sie hält, die Rückplatte und die Maße sind erfunden. Das Rad schwingt viel langsamer als ein echtes. Das Krümmen ist weit größer gemacht als das echte, damit man es sieht. Die Anzeigen nehmen an, dass ein einfaches Rad mit Stahlfeder pro Grad Erwärmung 11 Sekunden am Tag verliert, und bemessen die echte Krümmung so, dass sie das bei der heißen Einstellung ausgleicht.",
  values: { " s a day": " s pro Tag" },
  text: "Kompensationsunruh. t, a, t' ist der Hauptbalken der Unruh, mit Regulierschrauben zum Einstellen an den Enden. t und t' sind zwei Verbundstäbe, deren Außenseite aus Messing und deren Innenseite aus Stahl besteht und die Gewichte, b, b', tragen. Bei steigender Wärme werden diese Stäbe durch die stärkere Ausdehnung des Messings nach innen gebogen, und die Gewichte werden so nach innen gezogen, wodurch das Trägheitsmoment der Unruh abnimmt. Nimmt die Wärme ab, entsteht die entgegengesetzte Wirkung. Diese Unruh gleicht sowohl ihre eigene Ausdehnung und Zusammenziehung als auch die der Unruhfeder aus."
});
