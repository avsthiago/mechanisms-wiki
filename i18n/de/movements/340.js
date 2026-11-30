M507.tr(340, {
  title: "Geradführung mit wippender Säule",
  lede: "Dieser Balken hat keinen festen Drehpunkt. Er sitzt oben auf einer Säule, die auf einem Bolzen an ihrem Fuß hin und her wippt. Eine kurze Lenkerstange hält den Balken, und das Balkenende geht fast gerade auf und ab, sodass die Kolbenstange gerade daran hängen kann.",
  alt: "Ein langer, spitz zulaufender Balken ruht oben auf einer hohen gelben Säule, die auf einem Bolzen am Boden wippt. Eine kurze orange Lenkerstange verbindet den Balken mit einer Halterung an einer Wand rechts. Eine rote Kolbenstange hängt vom rechten Ende des Balkens in einen durchsichtigen Zylinder, und eine violette Stange hängt vom linken Ende. Eine dunkle Linie zeigt den Weg des oberen Endes der Kolbenstange.",
  parts: {
    beam: { name: "Balken", note: "Ruht oben auf der Säule. Er kippt auf und ab, und die Säule lässt seine Mitte ein wenig zur Seite gleiten." },
    pillar: { name: "Wippende Säule", note: "Steht auf einem Bolzen am Boden und wippt hin und her. Ihr oberes Ende trägt den Balken." },
    radius: { name: "Lenkerstange", note: "Schwingt um einen festen Bolzen an der Wandhalterung. Sie hält den Balken zwischen seiner Mitte und dem Kolbenende." },
    piston: { name: "Kolbenstange", note: "Hängt vom rechten Ende des Balkens in den Zylinder. Achte auf den roten Stift an ihrem oberen Ende: Die dunkle Linie ist sein Weg." },
    crankrod: { name: "Stange zur Kurbel", note: "Hängt vom linken Ende des Balkens. In einer echten Maschine geht sie nach unten zur Kurbel." }
  },
  controls: { amp: { label: "Balkenausschlag", presets: { 14: "Klein", 28: "Wie gezeichnet", 32: "Groß" } } },
  readouts: { off: "Abweichung", y: "Kolben" },
  closed: "Zylinder",
  how: [
    "Der Balken hat keinen festen Drehpunkt. Seine Mitte ruht auf einer Säule, die auf einem Bolzen am Boden wippen kann. Wenn der Balken kippt, zieht die Lenkerstange an ihm, und die Säule neigt sich ein wenig, damit sich die Mitte des Balkens seitwärts bewegen kann.",
    "Hätte der Balken einen festen Drehpunkt, würde sein Ende auf einer Kurve schwingen und die Kolbenstange zur Seite ziehen. Hier verschieben die Lenkerstange und die Säule den ganzen Balken, während das Ende auf oder ab geht, genau um den richtigen Betrag seitwärts. So geht das Kolbenende fast gerade auf und ab, selbst wenn der Balken weit kippt.",
    "Schau, wie sich das obere Ende der Säule zur Seite bewegt, wenn der Balken kippt. Schau dann auf die Anzeige Abweichung. Probiere Klein aus, dann Groß, und sieh, wie wenig sie sich ändert. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Zylinder, die Wand, die Lager, der Boden und alle Maße sind erfunden. Der Balken wird hin und her gewippt, als ob die Kurbel ihn antriebe, die weggelassen ist, deshalb hängt die Stange am linken Ende einfach nur. Die Lenkerstange ist etwas näher an der Säule angelenkt als gezeichnet, was die Linie gerader macht.",
  text: "Eine weitere Geradführung. Balancier D, C mit schwingender Säulenstütze B, F, die von der Mitte F aus schwingt. Die Kolbenstange ist bei C angeschlossen. Die Lenkerstange E, A erzeugt die Geradführung."
});
