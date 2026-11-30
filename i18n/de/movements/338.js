M507.tr(338, {
  title: "Geradführung mit der Lenkerstange oben",
  lede: "Das Ende eines wippenden Balkens bewegt sich auf einer Kurve, aber eine Kolbenstange muss gerade auf und ab gehen. Hier ist eine kurze Stange am Balkenende angelenkt, und eine Lenkerstange über dem Balken hält ihr oberes Ende. Das untere Ende der kurzen Stange geht dann fast gerade auf und ab.",
  alt: "Ein langer, spitz zulaufender Balken, links gelagert, sein rechtes Ende ist nach unten geneigt. Eine kurze gelbe Stange ist durch das Balkenende gesteckt. Ihr oberes Ende wird von einer orangen Lenkerstange gehalten, die schräg nach oben zu einem festen Bolzen über dem Balken führt. Eine rote Kolbenstange hängt vom unteren Ende der kurzen Stange in einen durchsichtigen Zylinder, und eine dunkle Linie zeigt den Weg ihres oberen Endes.",
  parts: {
    beam: { name: "Balken", note: "Wippt auf und ab um seinen Drehpunkt links. Sein Ende bewegt sich auf einer Kurve, die sich nach links biegt." },
    link: { name: "Kurze Stange", note: "Durch das Ende des Balkens gesteckt. Ihr oberes Ende wird von der Lenkerstange gehalten, und die Kolbenstange hängt an ihrem unteren Ende." },
    radius: { name: "Lenkerstange", note: "Schwingt um einen festen Bolzen über dem Balken. Sie hält das obere Ende der kurzen Stange zurück, sodass sich die Stange beim Wippen des Balkens neigt." },
    piston: { name: "Kolbenstange", note: "Hängt am unteren Ende der kurzen Stange und geht nach unten in den Zylinder. Achte auf ihr oberes Ende: Die dunkle Linie ist sein Weg." }
  },
  controls: { amp: { label: "Balkenausschlag", presets: { 8: "Klein", 16: "Wie gezeichnet", 20: "Groß" } } },
  readouts: { off: "Abweichung", y: "Kolben" },
  closed: "Zylinder",
  how: [
    "Das Ende des Balkens schwingt auf einer Kurve. Am oberen und unteren Ende seines Ausschlags bewegt es sich nach links, zum Drehpunkt hin. Die kurze Stange geht mit, aber die Lenkerstange hält ihr oberes Ende auf einer eigenen Kurve.",
    "Die Lenkerstange ist kürzer als der Balken, deshalb ist ihre Kurve enger. Das neigt die kurze Stange. Am oberen und unteren Ende des Ausschlags schwingt das untere Ende der Stange nach rechts aus. Das gleicht genau aus, dass sich das Balkenende nach links bewegt. So geht das untere Ende der Stange fast gerade auf und ab, und dort hängt die Kolbenstange.",
    "Die Linie ist nur fast gerade. Schau auf die Anzeige Abweichung. Probiere Klein aus, dann Groß, und sieh, wie sich der dunkle Weg zu einer dünnen Acht öffnet. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Zylinder, der Kolben, die Pfosten und Lager, der Boden und alle Maße sind erfunden. Der Balken wird hin und her gewippt, als ob eine Kurbel an seinem fernen Ende ihn antriebe, die weggelassen ist. Die Lenkerstange liegt hinter dem Balken, damit ihr fester Bolzen frei vom Balken ist. Das untere Ende der kurzen Stange wurde dorthin gesetzt, wo die Linie für diese Längen am geradesten wird.",
  text: "Eine weitere Abwandlung, bei der die Lenkerstange über dem Balancier angeordnet ist."
});
