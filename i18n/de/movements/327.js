M507.tr(327, {
  title: "Rollenführung für eine Kolbenstange",
  lede: "Zwei kleine Räder am Kreuzkopf rollen an geraden Stangen entlang, statt zu gleiten. Sie halten die Kolbenstange auf geradem Weg und reiben viel weniger als ein Gleitblock. Man verwendete sie bei kleinen Maschinen in Frankreich.",
  alt: "Ein langes Pleuel läuft von einer Kurbel hinunter zu einem Querbalken mit einem Rad an jedem Ende. Die Räder rollen zwischen zwei senkrechten Stangen. Vom Querbalken geht eine Kolbenstange nach unten. Dahinter steht ein großes Schwungrad.",
  parts: {
    crank: { name: "Schwungrad und Kurbel", note: "Ein schweres Rad auf einer Welle, mit einem kurzen Arm und einem Zapfen an seinem vorderen Ende. Das Gewicht des Rads hält die Kurbel gleichmäßig in Gang." },
    rod: { name: "Pleuel", note: "Eine lange Stange vom Kurbelzapfen hinunter zum Kreuzkopf. Es neigt sich ein wenig von Seite zu Seite." },
    head: { name: "Kreuzkopf", note: "Ein Querbalken an der Kolbenstange, mit einem Rad an jedem Ende. Er kann nur auf und ab gehen." },
    rollers: { name: "Rollen", note: "Zwei Räder, die an den Führungsstangen entlangrollen. Der dunkle Streifen auf jedem zeigt, wie es sich dreht. Sie drehen sich in entgegengesetzte Richtungen." },
    wrist: { name: "Kreuzkopfzapfen", note: "Er hält das Pleuel am Kreuzkopf fest. Achte darauf, wie er geradlinig auf und ab geht." },
    piston: { name: "Kolbenstange und Kolben", note: "Sie geht vom Kreuzkopf durch den Sockel hinunter in den Zylinder." }
  },
  controls: { r: { label: "Kurbelradius", presets: { "14": "Kurz", "24": "Mittel", "34": "Lang" } } },
  readouts: { p: "Kreuzkopf", n: "Rollen gedreht", t: "Pleuel neigt sich" },
  closed: "Zylinder",
  how: [
    "Der Kreuzkopf hat an jedem Ende ein Rad. Die beiden Räder laufen zwischen zwei geraden Stangen. Während das Pleuel den Kreuzkopf auf und ab schiebt, rollen die Räder an den Stangen entlang.",
    "Ein rollendes Rad reibt nicht. Das linke Rad rollt auf seiner linken Seite und das rechte Rad auf seiner rechten Seite, darum drehen sie sich in entgegengesetzte Richtungen. Das Pleuel neigt sich ein wenig, und die Stangen nehmen seinen seitlichen Druck auf.",
    "Die Räder drehen sich einmal, wenn der Kreuzkopf so weit wandert, wie der Weg um den Rand lang ist. Probiere einen kurzen Kurbelradius aus, dann einen langen. Achte auf die Streifen und die Zahl der Umdrehungen. Wähle Geschlossen, dann siehst du den Zylinder, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt das Pleuel, den Kreuzkopf mit seinen Rollen und die Stangen. Das Schwungrad ist dahinter gezeichnet. Das Gestell, der Querbalken, das Lager, der Kurbelarm, der Zylinder mit seinem Deckel und alle Maße sind erfunden. Der Zylinder ist durchsichtig, damit man den Kolben sieht. Die Rollen drehen sich genau so schnell, wie es zum Rollen ohne Rutschen nötig ist.",
  values: { " turns": " Umdrehungen" },
  text: "Unterscheidet sich von 326 dadurch, dass am Kreuzkopf Rollen an die Stelle der Gleitstücke treten; diese Rollen laufen an geraden Führungsstangen, A, A, die am Gestell befestigt sind. Das wird bei kleinen Maschinen in Frankreich verwendet."
});
