M507.tr(272, {
  title: "Abgeschrägte Kurvenscheibe",
  lede: "Eine dicke Scheibe dreht sich auf einer Welle. Eine Seite der Scheibe ist wellig, und ihr Rand ist schräg. Eine Stange liegt entlang der Schräge, mit dem Ende an der welligen Fläche. Dreht sich die Scheibe, wird die Stange zurückgeschoben und rutscht dann wieder herunter. So wird eine gleichmäßige Drehung zu einem Hin und Her.",
  alt: "Eine dicke Scheibe auf einer waagerechten Welle, die von zwei Ständern gehalten wird. Ihre rechte Seite ist flach und hat eine Nabe. Ihre linke Seite ist wellig, und ihr Rand ist schräg wie die Seite eines Kegels. Eine gerade Stange in zwei Führungen kommt von links oben herab, liegt am schrägen Rand und berührt mit ihrem Ende die wellige Fläche.",
  parts: {
    cam: { name: "Abgeschrägte Scheibe", note: "Eine dicke Scheibe, fest auf der Welle. Ihr Rand ist abgeschrägt, also schräg geschnitten, und ihre linke Seite hebt und senkt sich in Wellen. Die rote Linie am Rand zeigt, dass sie sich dreht." },
    shaft: { name: "Welle", note: "Die waagerechte Welle, die die Scheibe trägt und sich dreht. Sie läuft in zwei Ständern." },
    rod: { name: "Stange", note: "Ein Stab in zwei Führungen. Er kann nur in seiner Längsrichtung gleiten. Er liegt auf dem schrägen Rand, mit dem Ende an der welligen Fläche. Achte darauf, wie das rote Band am fernen Ende hin und her geht." }
  },
  controls: { wave: { label: "Tiefe der Wellen", options: { small: "Flach", mid: "Wie gezeichnet", large: "Tief" } } },
  readouts: { x: "Stange ausgeschoben" },
  how: [
    "Sieh dir die linke Seite der Scheibe an. Sie ist nicht flach. An zwei Stellen wölbt sie sich vor, an zwei Stellen ist sie eingedellt. Der Rand zwischen den beiden Seiten ist schräg wie die Seite eines Kegels.",
    "Die Stange liegt oben auf dem schrägen Rand, und ihr Ende ruht an der welligen Fläche. Kommt eine Wölbung nach oben, schiebt sie die Stange in ihren Führungen zurück nach oben. Kommt eine Delle, rutscht die Stange durch ihr eigenes Gewicht wieder hinab. Eine Umdrehung der Scheibe ergibt zwei Stöße.",
    "Probiere flache Wellen aus, dann tiefe. Je tiefer die Wellen, desto weiter wird die Stange geschoben. Achte auf das rote Band am Ende der Stange."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die wellige Fläche nur von der Seite, daher ist die Form der Wellen, zwei pro Umdrehung, erfunden. Der Sockel, die beiden Ständer, die Pfosten für die Führungen und die Größen sind ebenfalls erfunden. Die Stange wird durch ihr eigenes Gewicht an der Scheibe gehalten, weil sie schräg zu ihr hin abfällt.",
  values: {},
  text: "Die Drehbewegung der abgeschrägten Kurvenscheibe erzeugt eine geradlinige Hin- und Herbewegung der Stange, die an ihrem Umfang anliegt."
});
