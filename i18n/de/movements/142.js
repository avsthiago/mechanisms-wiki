M507.tr(142, {
  title: "Hub einer Führungsstange ändern",
  lede: "Eine große Scheibe trägt ein Zahnrad um ein kleines festes Zahnrad, Ritzel genannt. Das Rad dreht sich auf seinem Weg, sodass ein Kurbelzapfen daran näher zur Mitte rückt und dann wieder weiter weg. Eine Stange verbindet den Zapfen mit einer Stange, die auf und ab gleitet, und deren Hub wächst und schrumpft. Seidenmaschinen nutzen das, um den Faden gleichmäßig auf eine Spule zu legen.",
  alt: "Eine große runde Scheibe mit einem kleinen Zahnrad fest in ihrer Mitte. Ein größeres Zahnrad sitzt tief auf der Scheibe und greift in das kleine. Eine flache Kurbel mit einem runden Zapfen ist am großen Rad festgeschraubt. Eine Stange läuft vom Zapfen gerade nach unten zu einer Stange, die durch einen Block gleitet.",
  parts: {
    disc: { name: "Scheibe", note: "Die große Scheibe, vom Griff auf ihrer Rückseite gedreht. Sie dreht sich auf einer festen Welle und nimmt das große Rad mit. Der dunkle Streifen zeigt, wie weit sie sich gedreht hat." },
    gear: { name: "Zahnrad", note: "Ein Zahnrad, das sich frei auf einem Bolzen an der Scheibe dreht. Trägt die Scheibe es herum, rollen seine Zähne um das kleine Ritzel und drehen es." },
    pinion: { name: "Festes Ritzel", note: "Ein kleines Zahnrad, Ritzel genannt, das sich nie dreht, weil es an der Welle befestigt ist. Das große Rad muss um es herumrollen." },
    crank: { name: "Kurbel und Zapfen", note: "Eine kurze Platte, am großen Rad festgeschraubt. Ihr Zapfen läuft mit dem Rad um. Achte darauf, wie weit der Zapfen von der Mitte der Scheibe entfernt ist." },
    rod: { name: "Pleuel und Führungsstange", note: "Das Pleuel verbindet den Kurbelzapfen mit der Führungsstange. Die Stange kann nur durch den Block auf und ab gleiten, sie macht also die Auf-und-ab-Bewegung des Zapfens nach." }
  },
  controls: { size: { label: "Radgröße", options: { "12": "Klein", "16": "Mittel", "20": "Groß" } } },
  readouts: { disc: "Scheibe", gear: "Zahnrad", stroke: "Hub" },
  how: [
    "Dreh die Scheibe, dann wird das große Rad um das kleine Ritzel getragen. Das Ritzel kann sich nicht drehen, also rollen die Zähne des großen Rads darum herum. Dadurch dreht sich das große Rad auch auf seinem eigenen Bolzen.",
    "Der Kurbelzapfen sitzt am großen Rad. Bringt die Drehung den Zapfen nahe an die Mitte der Scheibe, bewegt sich die Stange nur ein kurzes Stück auf und ab. Trägt die Drehung den Zapfen weit von der Mitte weg, bewegt sich die Stange weit. Der Hub ändert sich bei jeder Umdrehung der Scheibe ein wenig.",
    "Probiere das kleine Rad aus, dann das große. Achte auf die Anzeige für den Hub. Ein kleines Rad dreht sich auf seinem Weg schneller, der Hub ändert sich also schneller."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt kein Gestell. Die Rückplatte, der Sockel, die Welle, der Griff, der Führungsblock, die Längen von Pleuel und Stange, der Bolzen und die Schraubenköpfe, die Maße und die Zähnezahlen sind erfunden. Der gestrichelte Ring auf der Scheibe in der Zeichnung ist weggelassen. Die Wahl der Radgröße wurde ergänzt, um zu zeigen, was sie verändert.",
  text: "Bewegung zum Ändern der Länge der Führungsstange, die in Seidenmaschinen den Faden auf Spulen oder Rollen führt. Das Stirnrad, das sich frei auf seiner Mitte dreht, wird von der größeren kreisförmigen Scheibe herumgetragen, die sich auf einem festen Mittelbolzen dreht, an dessen Ende ein Ritzel fest sitzt. Auf dem Stirnrad ist eine kleine Kurbel festgeschraubt, an die ein Pleuel gelenkig angeschlossen ist, das an der Führungsstange angreift. Beim Drehen der Scheibe wird das Stirnrad durch das feste Ritzel teilweise um seine Mitte gedreht und bringt dadurch die Kurbel näher an die Mitte der Scheibe. Würde man die Drehung der Scheibe fortsetzen, machte das Stirnrad eine ganze Umdrehung. Während einer halben Umdrehung wäre der Hub bei jeder Umdrehung der Scheibe um einen bestimmten Betrag verkürzt worden, je nach Größe des Stirnrads, und während der anderen Hälfte hätte er sich allmählich im selben Verhältnis verlängert."
});
