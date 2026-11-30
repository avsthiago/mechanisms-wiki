M507.tr(341, {
  title: "Grasshopper-Balanciermaschine",
  lede: "Ein langer Balken wippt über einem Dampfzylinder, aber er hat keinen festen Drehpunkt. Ein Ende ruht auf einem schwingenden Pfosten, und eine Stange von der Wand steuert ihn. Zusammen sorgen sie dafür, dass das andere Ende des Balkens genau über dem Kolben gerade auf und ab geht.",
  alt: "Ein langer, bauchiger Balken liegt oben quer. Sein linkes Ende ist an eine Kolbenstange angelenkt, die in einen senkrechten Zylinder führt. Sein rechtes Ende ruht auf einem hohen Pfosten, der auf einem Lager am Boden wippt. Eine Stange von einer Halterung an der Wand hält die Mitte des Balkens. Ein Pleuel hängt vom Balken nahe dem Zylinder zu einer Kurbel am Boden.",
  parts: {
    beam: { name: "Balken", note: "Ein langer Balken, der wippt und ein wenig gleitet. Er hat keinen eigenen festen Drehpunkt." },
    crank: { name: "Kurbel", note: "Ein Arm auf einer Welle nahe dem Boden. Das Pleuel dreht sie bei jedem Hub auf und ab einmal herum." },
    pillar: { name: "Wippender Pfosten", note: "Ein hoher Pfosten, der auf einem Lager am Boden wippt. Er trägt das ferne Ende des Balkens und lässt es sich ein wenig seitwärts bewegen." },
    links: { name: "Lenkstange und Pleuel", note: "Die kurze Stange von der Wand hält die Mitte des Balkens auf einem Bogen. Das Pleuel verbindet den Balken mit der Kurbel." },
    piston: { name: "Kolbenstange und Kolben", note: "Am Ende des Balkens angelenkt. Achte darauf, wie sie gerade auf und ab geht, ohne seitlichen Druck auf den Zylinder." }
  },
  readouts: { p: "Kolben", b: "Balkenneigung" },
  closed: "Zylinder",
  how: [
    "Schau auf den Balken. Sein linkes Ende geht gerade auf und ab über dem Zylinder. Sein rechtes Ende sitzt auf dem wippenden Pfosten und rutscht nur ein wenig zur Seite. Die Kurbel nahe dem Boden dreht sich bei jedem Hub einmal herum.",
    "Die Lenkstange von der Wand ist genau halb so lang wie der Balken, und sie hält die Mitte des Balkens. Wenn der Balken kippt, schwingt die Stange und zieht seine Mitte auf einem Bogen mit. Sein rechtes Ende kann auf dem Pfosten nur seitwärts rutschen. Diese beiden Bewegungen zusammen halten das linke Ende auf einer geraden, senkrechten Linie, sodass die Kolbenstange keine Gleitbahn zur Führung braucht.",
    "Wähle die Kolbenstange und sieh, wie sie gerade durch den Deckel gleitet. Vergleiche dann die beiden Anzeigen. Der Kolben bewegt sich weit auf und ab, während der Balken nur ein wenig kippt. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet die Lenkstange kurz, nahe dem Pleuel angelenkt. Diese Form kann die Kolbenstange nicht gerade halten, deshalb ist die Stange hier halb so lang wie der Balken und hält seine Mitte, wodurch der Weg bis auf Haaresbreite gerade wird. Die Wandhalterung, die Lager, der Zylinderdeckel, der Boden und alle Maße sind erfunden. Der Zylinder ist durchsichtig gezeichnet, damit man den Kolben sieht.",
  text: "\"Grasshopper\"-Balanciermaschine. Der Balancier ist an einem Ende mit einer Wippsäule A verbunden, und die Welle ist so nah am Zylinder angeordnet, wie die Kurbel arbeiten kann. B ist die Lenkerstange der Geradführung."
});
