M507.tr(335, {
  title: "Geradführung an der Balanciermaschine",
  lede: "Das Ende eines wippenden Balkens bewegt sich auf einer Kurve, aber eine Kolbenstange muss gerade auf und ab gehen. Dieser Satz Laschen verbindet beides. Er macht aus der Kurve eine Linie, die fast gerade ist.",
  alt: "Das Ende eines wippenden Balkens mit zwei kurzen Laschen, die daran hängen, und einem Stab, der ihre unteren Enden verbindet. Eine lange Stange läuft von einem festen Bolzen links zur hinteren Ecke. Die Kolbenstange hängt von der vorderen Ecke in einen durchsichtigen Zylinder.",
  parts: {
    beam: { name: "Balken", note: "Ein schwerer Stab, der auf einem Bolzen nahe seiner Mitte wippt. Sein Ende schwingt auf einer Kurve, nicht auf einer geraden Linie." },
    links: { name: "Parallellaschen", note: "Zwei Laschen hängen am Balken, und ein kurzer Stab verbindet ihre unteren Enden. Mit dem Balken bilden sie ein Viereck, dessen gegenüberliegende Seiten immer parallel bleiben." },
    radius: { name: "Lenkerstange", note: "Eine Stange, die an einem festen Bolzen schwingt. Sie hält die hintere Ecke des Vierecks, damit diese Ecke der Kurve des Balkens nicht folgen kann." },
    rod: { name: "Kolbenstange", note: "An der vorderen Ecke des Vierecks angelenkt und mit dem Kolben verbunden. Achte darauf, wie ihre rote Spur gerade bleibt." }
  },
  controls: { swing: { label: "Balkenausschlag", presets: { 10: "Kurz", 20: "Üblich", 25: "Lang" } } },
  readouts: { beam: "Balken", off: "Abweichung", worst: "Größte" },
  closed: "Zylinder",
  how: [
    "Schau auf das Ende des Balkens. Es schwingt auf einem Stück Kreis auf und ab, und seine graue Spur ist gebogen. Schau nun auf die rote Kolbenstange. Ihre Spur ist eine gerade Linie.",
    "Sieh dir die hintere Lasche an, die näher an der Balkenmitte. Ihr oberes Ende wird auf der Kurve des Balkens mitgeführt, die sich in die eine Richtung biegt. Ihr unteres Ende wird von der Lenkerstange gehalten, deren Kurve sich in die andere Richtung biegt. Ein Punkt auf halber Höhe dieser Lasche bewegt sich fast gerade. Das Viereck aus Laschen gibt die Bewegung dieses Punktes an die Kolbenstange weiter, nur größer.",
    "Kein Satz Stangen kann auf diese Weise eine ganz gerade Linie erzeugen. Die Anzeige Abweichung zeigt in Millimetern, wie weit die Stange zur Seite abweicht. Probiere einen kurzen Ausschlag aus, dann einen langen, und vergleiche den größten Fehler. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur das Ende des Balkens und die Laschen. Die andere Hälfte des Balkens, sein Pfeiler, der Pfosten für den festen Bolzen, der Zylinder und der Boden wurden hinzugefügt, damit alles steht. Die Laschen sind nur auf der Vorderseite des Balkens gezeichnet; echte Maschinen hatten ein Paar, eine auf jeder Seite. Die Längen wurden aus der Zeichnung gemessen, dann wurde die hintere Lasche ein wenig verschoben, damit die Linie so gerade wie möglich wird. Der Balken wird gleichmäßig gewippt, so wie eine Kurbel mit Schwungrad ihn wippen würde.",
  text: "Eine Geradführung, wie sie bei ortsfesten Balanciermaschinen üblich ist."
});
