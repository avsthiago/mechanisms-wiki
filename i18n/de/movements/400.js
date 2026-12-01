M507.tr(400, {
  title: "Vierbewegungs-Transport",
  lede: "Er schiebt den Stoff unter der Nadel einer Nähmaschine Stich für Stich weiter. Ein kleiner gezahnter Transporteur hebt sich, schiebt nach vorn, senkt sich und gleitet zurück. Sein Weg hat die Form eines Rechtecks und wird beim Lauf rot nachgezeichnet.",
  alt: "Eine lange gegabelte Stange liegt waagerecht über einer drehenden Welle mit einer Kurvenscheibe. Eine zweite Stange sitzt in der Gabel, ist an ihrem linken Ende drehbar gelagert und ragt rechts mit kleinen Zähnen oben heraus. Eine Schraubenfeder sitzt am linken Ende der gegabelten Stange. Über den Zähnen liegt ein Stoffstreifen auf einem durchsichtigen Tisch.",
  parts: {
    cam: { name: "Kurvenscheibe", note: "Dreht sich mit der Welle. Ein erhöhter Teil ihres Rands hebt die Transportstange. Die schräge Fläche auf ihrer rechten Seite schiebt die gegabelte Stange nach vorn." },
    fork: { name: "Gegabelte Stange", note: "Gleitet in zwei Führungen nach links und rechts. Die Kurvenscheibe schiebt sie nach rechts, die Feder schiebt sie zurück." },
    feed: { name: "Transportstange", note: "In der Gabel drehbar gelagert, sie gleitet also mit ihr und kann sich auch aufkippen. Sie trägt den gezahnten Transporteur. Achte auf den roten Zahn." },
    spring: { name: "Feder", note: "Wird zusammengedrückt, wenn die gegabelte Stange nach vorn geht. Sie schiebt die Stange zurück." },
    cloth: { name: "Stoff", note: "Liegt auf dem Tisch. Die Zähne des Transporteurs fassen ihn von unten, solange sie sich nach vorn bewegen." }
  },
  controls: { st: { label: "Stichlänge", options: { long: "Lang", short: "Kurz" } } },
  readouts: { fed: "Stoff transportiert", st: "Stichlänge" },
  speed: { label: "Drehzahl der Welle" },
  how: [
    "Achte auf den roten Zahn. Er geht nach oben, nach vorn, nach unten und zurück, dann wartet er. Das sind die vier Bewegungen. Die rote Linie zeigt seinen rechteckigen Weg.",
    "Die Welle dreht die Kurvenscheibe. Zuerst hebt ein erhöhter Teil des Kurvenrands die Transportstange, die Zähne kommen durch den Tisch herauf und fassen den Stoff. Dann schiebt die schräge Fläche an der Seite der Kurvenscheibe die gegabelte Stange nach vorn. Die Transportstange geht mit und trägt den Stoff einen Stich weiter. Danach geht der erhöhte Teil vorbei, und die Transportstange fällt durch ihr eigenes Gewicht ab. Zuletzt schiebt die Feder die gegabelte Stange zurück, während die Zähne unter dem Stoff sind.",
    "Eine Mutter auf der Stange an der Feder hält die gegabelte Stange auf dem Rückweg an. Probiere Lang aus, dann Kurz. Bei Kurz hält die Stange früher an, die Kurvenscheibe trifft sie später, und jeder Stich wird kürzer."
  ],
  note: "Dieses Modell ist nach Browns Beschreibung und Zeichnung nachgebaut. Die zwei Führungen für die gegabelte Stange, die Lager, der Sockel, der Tisch und der Stoff, die Anschlagmutter sowie alle Größen und Zeiten sind erfunden. Browns Zeichnung zeigt die Kurvenscheibe nur von vorn, ihre genaue Form ist also unsere Vermutung: ein erhöhter Teil am Rand zum Heben und eine schräge Fläche an der Seite zum Schieben.",
  text: "Vierbewegungs-Transport (A. B. Wilsons Patent), verwendet an den Maschinen von Wheeler & Wilson, Sloat und anderen Nähmaschinen. Die Stange A ist gegabelt und hat in dieser Gabel eine zweite Stange B (die den Transporteur trägt) drehbar gelagert. Die Stange B wird von einem radialen Vorsprung an der Kurvenscheibe C gehoben, zugleich mit dem Vorwärtsführen der beiden Stangen. Eine Feder erzeugt den Rückhub, und die Stange B fällt durch ihre eigene Schwere ab."
});
