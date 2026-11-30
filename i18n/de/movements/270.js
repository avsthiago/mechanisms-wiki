M507.tr(270, {
  title: "Reibungsarmes Scheibenlager",
  lede: "Ein Seil zieht eine Seilscheibe herum, und die Scheibe muss sich auf ihrer Welle drehen. Metall, das auf Metall reibt, verschwendet Kraft und nutzt sich ab. Hier läuft die Scheibe auf einem Kranz kleiner Rollen, sodass die Flächen aufeinander abrollen und nicht reiben.",
  alt: "Zwei gleiche Seilscheiben nebeneinander, über jede hängt ein Seil. Links sieht man die Scheibe von außen, mit einer runden Platte und Schrauben rund um die Mitte. Rechts ist sie aufgeschnitten: Sechs kleine Rollen sitzen in einem Kranz um die Welle.",
  parts: {
    pulley: { name: "Seilscheibe", note: "Das große Rad, über das das Seil läuft. Rechts ist ihre Nabe aufgeschnitten, damit du hineinsehen kannst. Das Seil dreht sie." },
    rollers: { name: "Rollen", note: "Sechs kleine Zylinder zwischen der Welle und der Scheibe. Jeder dreht sich um seine eigene Achse und wandert auch um die Welle. Achte auf den roten Streifen auf einer Rolle." },
    shaft: { name: "Welle", note: "Der dicke Zapfen in der Mitte, der die Scheibe trägt. Er ist an der Rückplatte befestigt." },
    rope: { name: "Seil", note: "Läuft über die Oberseite jeder Scheibe und hängt auf beiden Seiten herunter. Die roten Markierungen zeigen, wie schnell es sich bewegt." }
  },
  controls: { shaft: { label: "Welle", options: { "0": "Festgehalten", "0.5": "Dreht gleichsinnig", "-0.5": "Dreht gegensinnig" } } },
  readouts: { p: "Scheibe", o: "Rollen umlaufend", s: "Rollen drehend" },
  how: [
    "Links siehst du die Scheibe von außen: eine runde Platte mit Schrauben und das Ende der Welle in der Mitte. Rechts ist dieselbe Scheibe aufgeschnitten. Zwischen der Welle und dem Rad liegen sechs kleine Rollen.",
    "Das Seil dreht das Rad. Das Loch des Rads rollt auf den Rollen, und die Rollen rollen auf der Welle. Nichts gleitet. Eine Rolle wandert langsamer um die Welle, als sich das Rad dreht, und dreht sich um ihre eigene Achse schneller als das Rad.",
    "Probiere die drei Einstellungen für die Welle. Festgehalten kreisen die Rollen um sie. Dreht sich die Welle auch, kreisen die Rollen schneller oder langsamer, aber sie gleiten nie."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt eine Seilscheibe von außen und dieselbe Scheibe aufgeschnitten, mit je einem Seil darüber. Die Rückplatte und der Sockel, die Wellenenden, die Schrauben, die Zahl und Größe der Rollen und die Drehzahlen sind erfunden. Die Rollen haben hier keinen Käfig, der sie auseinanderhält. Brown zeichnet die Seilenden herunterhängend; hier laufen sie außer Sicht weiter.",
  values: {},
  text: "Reibungsarmes Lager für eine Scheibe."
});
