M507.tr(334, {
  title: "Geradführung mit Zahnstange und Segment",
  lede: "Eine gerade Reihe von Zähnen, Zahnstange genannt, ist an der Kolbenstange befestigt. Sie greift in eine gebogene Reihe von Zähnen am wippenden Balken. Wenn der Balken wippt, rollt er die Zahnstange gerade auf und ab, ganz ohne seitliches Ausschwingen.",
  alt: "Ein schräger Balken auf einem Bolzen rechts, mit einer großen, gebogenen Zahnreihe an seinem linken Ende. Die Zähne greifen in eine senkrechte Zahnstange, die auf ihrem Rücken eine andrückende Rolle hat. Eine Kette auf einem gebogenen Bogen in der Balkenmitte hält eine Pumpenstange. Das untere Ende der Zahnstange geht in einen durchsichtigen Zylinder.",
  parts: {
    beam: { name: "Balken", note: "Wippt auf einem Bolzen nahe seinem rechten Ende. Er trägt das Zahnsegment und den gebogenen Bogen." },
    segment: { name: "Zahnsegment", note: "Eine gebogene Zahnreihe, Teil eines großen Zahnrads um den Bolzen des Balkens. Sie rollt die Zahnstange auf und ab." },
    rack: { name: "Zahnstange und Kolbenstange", note: "Eine gerade Zahnreihe oben auf der Kolbenstange. Achte auf ihre rote Spur: eine gerade Linie." },
    roller: { name: "Rolle", note: "Dreht sich auf einem festen Bolzen hinter der Zahnstange. Sie hält die Zahnstange gegen die Zähne des Segments." },
    chain: { name: "Kette und Pumpenstange", note: "Eine Kette liegt auf dem gebogenen Bogen und hält die Pumpenstange. Sie wickelt sich beim Wippen des Balkens vom Bogen ab, sodass die Stange gerade hängt." }
  },
  controls: { swing: { label: "Balkenausschlag", presets: { 10: "Kurz", 20: "Üblich", 25: "Lang" } } },
  readouts: { beam: "Balken", rack: "Zahnstange", pump: "Pumpenstange" },
  closed: "Zylinder",
  how: [
    "Schau auf die gebogene Zahnreihe am Balken. Sie rollt an der geraden Zahnstange entlang wie ein Rad auf einer Schiene. Die Zahnstange und die Kolbenstange darunter bewegen sich gerade auf und ab. Ihre rote Spur ist eine vollkommen gerade Linie.",
    "Die Zähne drücken die Zahnstange auch seitwärts, nicht nur entlang. Eine Rolle drückt auf den Rücken der Zahnstange und fängt diesen Druck auf, sodass die Zahnstange im Eingriff bleibt. Der gebogene Bogen in der Balkenmitte erfüllt dieselbe Aufgabe für die Pumpenstange, mit einer Kette, die sich auf- und abwickelt.",
    "Die Pumpenstange hängt näher am Bolzen des Balkens als die Zahnstange, deshalb legt sie einen kürzeren Weg zurück. Probiere einen kurzen Ausschlag aus und einen langen, und vergleiche, wie weit sich jede Stange bewegt. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown markiert den Bogen, sagt aber nicht, was daran hängt; hier hält er eine Pumpenstange an einer Kette. Der Zylinder, der Boden, die Beine unter dem Querbalken, der Pfosten unter dem Bolzen des Balkens und die Halterung für die Rolle wurden hinzugefügt. Die Zahngröße wurde passend zur Zeichnung gewählt. Die Zeichnung zeigt den Balken am oberen Ende seines Ausschlags. Er wird gleichmäßig gewippt, so wie die Maschine ihn wippen würde.",
  text: "Zeigt eine Geradführung, wie sie bei einigen alten einfachwirkenden Balanciermaschinen verwendet wurde. Die Kolbenstange ist als gerade Zahnstange ausgebildet, die in ein Zahnsegment am Balancier greift. Der Rücken der Zahnstange läuft gegen eine Rolle A."
});
