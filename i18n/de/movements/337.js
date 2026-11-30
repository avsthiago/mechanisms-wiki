M507.tr(337, {
  title: "Geradführung mit kurzer Stange",
  lede: "Das Ende eines wippenden Balkens bewegt sich auf einer Kurve, aber eine Kolbenstange muss gerade auf und ab gehen. Eine kurze hängende Stange und eine seitliche Lenkerstange ziehen die Kurve fast gerade. Die Kolbenstange hängt nahe der Mitte der kurzen Stange.",
  alt: "Ein langer, spitz zulaufender Balken, rechts gelagert, sein linkes Ende wippt auf und ab. Eine kurze gelbe Stange hängt am Balkenende. Ihr unteres Ende wird von einer langen orangen Stange gehalten, die auf einem Pfosten links gelagert ist. Eine rote Kolbenstange hängt von der Mitte der kurzen Stange in einen durchsichtigen Zylinder, und eine dunkle Linie zeigt den Weg ihres oberen Endes.",
  parts: {
    beam: { name: "Balken", note: "Wippt auf und ab um seinen Drehpunkt rechts. Sein Ende bewegt sich auf einer Kurve, die sich nach rechts biegt." },
    link: { name: "Kurze Stange", note: "Hängt am Ende des Balkens. Sie neigt sich beim Wippen des Balkens ein wenig hin und her." },
    radius: { name: "Lenkerstange", note: "Schwingt um einen festen Bolzen links. Sie hält das untere Ende der kurzen Stange, und ihr Ende bewegt sich auf einer Kurve, die sich nach links biegt." },
    piston: { name: "Kolbenstange", note: "Hängt an der Mitte der kurzen Stange und geht nach unten in den Zylinder. Achte auf ihr oberes Ende: Die dunkle Linie ist sein Weg." }
  },
  controls: { amp: { label: "Balkenausschlag", presets: { 8: "Klein", 14: "Üblich", 20: "Groß" } } },
  readouts: { off: "Abweichung", y: "Kolben" },
  closed: "Zylinder",
  how: [
    "Das Ende des Balkens schwingt auf einer Kurve. Am oberen und unteren Ende seines Ausschlags bewegt es sich nach rechts. Auch die Lenkerstange schwingt auf einer Kurve. An den Enden ihres Ausschlags bewegt sie sich nach links.",
    "Die kurze Stange verbindet die beiden Enden. Ihr oberes Ende wird nach rechts gezogen und ihr unteres nach links, ungefähr gleich weit. Ein Punkt nahe ihrer Mitte bewegt sich also kaum seitwärts. Dort hängt die Kolbenstange, und sie geht auf einer fast geraden Linie auf und ab.",
    "Die Linie ist nur fast gerade. Schau auf die Anzeige Abweichung. Probiere Klein aus, dann Groß, und sieh, wie sich der dunkle Weg zu einer dünnen Acht öffnet. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur das Balkenende und die Stangen. Der Zylinder, der Kolben, die Pfosten und Lager, der Boden und alle Maße sind erfunden. Der Balken wird hin und her gewippt, als ob eine Kurbel an seinem fernen Ende ihn antriebe, die weggelassen ist. Die Kolbenstange sitzt ein wenig über der Mitte der kurzen Stange, an dem Punkt, der für diese Stangenlängen die geradeste Linie ergibt.",
  text: "Geradführung, bei der die Lenkerstange mit dem unteren Ende einer kurzen schwingenden Stange verbunden ist, deren oberes Ende mit dem Balancier verbunden ist und in deren Mitte die Kolbenstange angeschlossen ist."
});
