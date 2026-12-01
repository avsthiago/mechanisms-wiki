M507.tr(333, {
  title: "Besondere Geradführung",
  lede: "Ein Balken ruht auf zwei schwingenden Stützen statt auf einem festen Bolzen. Wenn er wippt, gleitet sein fernes Ende auf einer fast geraden Linie. Dieses Ende kann eine Kolbenstange ohne jede andere Führung antreiben.",
  alt: "Ein langer, schräger Balken. Eine Lasche von einem festen Bolzen links hält ihn in der Mitte, und ein kurzer, wippender Pfosten rechts hält sein unteres Ende. Eine Kolbenstange hängt vom oberen Ende des Balkens in einen schrägen, durchsichtigen Zylinder. Darunter hängt eine Stange von der Balkenmitte zu einem Hebel, der sich auf demselben Bolzen dreht wie der Pfosten.",
  parts: {
    beam: { name: "Balken", note: "Er hat keinen eigenen festen Bolzen. Er hängt zwischen der Lenkerlasche und dem wippenden Pfosten, deshalb bewegen sich beide Enden." },
    radius: { name: "Lenkerlasche", note: "Schwingt an einem festen Bolzen links und führt die Mitte des Balkens auf einer Kurve." },
    post: { name: "Wippender Pfosten", note: "Ein kurzer Pfosten auf einem festen Bolzen. Sein oberes Ende hält das untere Ende des Balkens und lässt es fast gerade seitwärts gleiten." },
    drive: { name: "Unterer Hebel und Stange", note: "Eine Stange von der Balkenmitte zu einem Hebel auf dem Bolzen des Pfostens. Sie folgen dem Balken und könnten seinen Ausschlag an eine Pumpe oder Kurbel weitergeben." },
    rod: { name: "Kolbenstange", note: "Hängt am oberen Ende des Balkens. Achte darauf, wie ihre rote Spur gerade bleibt." }
  },
  controls: { swing: { label: "Laschenausschlag", presets: { 6: "Kurz", 15: "Üblich", 18: "Lang" } } },
  readouts: { beam: "Balken", off: "Abweichung", worst: "Größte" },
  closed: "Zylinder",
  how: [
    "Schau auf das obere Ende des Balkens. Seine rote Spur ist eine gerade, schräge Linie, obwohl keine Führung es hält. Das untere Ende des Balkens gleitet oben auf dem wippenden Pfosten fast gerade seitwärts.",
    "Die Mitte des Balkens ist ungefähr so weit vom festen Bolzen entfernt wie von jedem Ende des Balkens. So bleiben die beiden Enden und der feste Bolzen nahe an einem Kreis um die Mitte. Wenn ein Ende auf einer Linie durch diesen Kreis gleitet, muss das andere Ende auf der Linie im rechten Winkel dazu durch den festen Bolzen laufen. Das obere Ende des Pfostens schwingt auf einer Kurve, nicht auf einer Linie, deshalb ist der Weg nur fast gerade.",
    "Die Anzeige Abweichung zeigt in Millimetern, wie weit die Stange von ihrer Linie abweicht. Probiere einen kurzen Ausschlag aus, dann einen langen, und vergleiche den größten Fehler. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown sagt nur, dass sie in besonderen Fällen verwendet wird, und nicht, was sie antreibt oder was die untere Stange und der Hebel tun. Hier wird die Lenkerlasche gleichmäßig gewippt, und die untere Stange und der Hebel folgen einfach. Der kleine Knopf auf halber Höhe dieser Stange ist als Manschette gezeichnet. Der Bolzen des wippenden Pfostens wurde ein wenig verschoben und das obere Ende des Balkens etwas länger gemacht, damit die Linie so gerade wie möglich wird. Der Zylinder, der Boden und die Lager für die festen Bolzen wurden hinzugefügt. Die Zeichnung zeigt den Balken am oberen Ende seines Ausschlags.",
  text: "Eine Geradführung, die nur in besonderen Fällen verwendet wird."
});
