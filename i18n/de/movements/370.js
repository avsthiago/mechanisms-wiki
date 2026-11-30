M507.tr(370, {
  title: "Bewegung zum Polieren von Spiegeln",
  lede: "Eine Maschine, die einen Spiegel in immer neuem Muster über ein Polierbett reibt. Eine Kurbel schwenkt eine lange Stange, und der Spiegel sitzt auf der Stange. Eine Sperrklinke, ein kleiner Haken, der einen Zahn schiebt, dreht den Spiegel bei jeder Umdrehung ein Stück, sodass kein Strich gleich reibt wie der andere.",
  alt: "Von oben gesehen: Eine Kurbel unter einer festen oberen Schiene schwenkt das obere Ende einer langen Stange, deren unteres Ende zwischen zwei Stiften auf einer unteren Schiene gleitet. Unter der Stange trägt ein Sperrrad mit Zähnen einen quadratischen Spiegel, der auf einem hellen Polierbett liegt. Ein Hebel und eine Sperrklinke neben dem Rad werden von einer Stange von einer Scheibe auf der Kurbelwelle bewegt. Eine dunkle Linie auf dem Bett zeigt die Bahn eines roten Punkts auf dem Spiegel.",
  parts: {
    crank: { name: "Kurbel und Griff", note: "Wird vom Griff oben gedreht. Darunter treibt ein Arm die Stange an, und eine versetzte Scheibe, ein Exzenter, bewegt die Sperrklinke." },
    bar: { name: "Lange Stange", note: "Ihr oberes Ende ist an der Kurbel angelenkt. Ihr unteres Ende gleitet zwischen zwei Stiften, daher gleitet und schwingt die Stange zugleich." },
    ratchet: { name: "Sperrrad", note: "Ein Rad mit Sägezähnen auf einem Bolzen unter der Stange. Der Spiegel ist daran befestigt." },
    click: { name: "Sperrklinke und Hebel", note: "Ein Hebel mit einer Sperrklinke, bewegt von einer Stange vom Exzenter. Einmal je Umdrehung schiebt die Klinke das Rad um einen Zahn weiter." },
    mirror: { name: "Spiegel", note: "Liegt mit der Fläche nach unten auf dem Polierbett. Achte auf den roten Punkt: Seine Bahn wird auf das Bett gezeichnet." },
    bed: { name: "Polierbett", note: "Ein flaches Bett, mit Tuch und Polierpulver bedeckt. Es bleibt still, während der Spiegel darüber reibt." }
  },
  controls: { teeth: { label: "Zähne am Rad" } },
  readouts: { n: "Striche", turn: "Spiegel gedreht" },
  viewLabels: { front: "Von oben, wie gezeichnet" },
  how: [
    "Dreh den Griff, und das obere Ende der Stange läuft im Kreis. Das untere Ende kann nur zwischen den beiden Stiften gleiten. So gleitet die Stange vor und zurück und schwingt zugleich von Seite zu Seite, und der Spiegel schrubbt in einer langen Schleife über das Bett.",
    "Wäre das alles, folgte der Spiegel für immer derselben Schleife. Aber der Exzenter zieht den Sperrhebel einmal je Umdrehung hin und her. Bei jedem Schub bewegt die Klinke das Sperrrad um einen Zahn weiter. Der Spiegel dreht sich mit, also reibt die nächste Schleife in einem neuen Winkel.",
    "Schau, wie sich die Linie auf dem Bett um die Mitte füllt. Probiere 12 Zähne aus, dann 20. Weniger Zähne heißen eine größere Drehung je Strich, also kommt das Muster früher herum."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Pfosten unter den Schienen, das Polierbett, die Größen und die Zahl der Zähne sind erfunden. Der Exzenter ist groß gezeichnet, sein Mittelpunkt nahe am Kurbelzapfen, sodass die Klinke knapp über einen Zahn schwingt. Die Stifte lassen der Stange etwas Spiel, und die Stange ist mittig zwischen ihnen gezeigt. Nichts hält das Rad zwischen den Schüben außer der Reibung des Spiegels auf dem Bett.",
  values: {},
  text: "Bewegung zum Polieren von Spiegeln, bei der das Reiben so abwechslungsreich wie möglich sein soll. Der Griff dreht die Kurbel, mit der die lange Stange und das daran befestigte Sperrrad verbunden sind. Der Spiegel ist fest am Sperrrad angebracht. Die lange Stange, die durch Stifte in der unteren Schiene geführt wird, hat sowohl eine Längs- als auch eine Schwingbewegung, und das Sperrrad wird durch eine Klinke, die von einem Exzenter auf der Kurbelwelle bewegt wird, absatzweise gedreht, und somit hat der Spiegel eine zusammengesetzte Bewegung."
});
