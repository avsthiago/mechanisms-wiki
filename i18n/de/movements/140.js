M507.tr(140, {
  title: "Stanze mit Kniehebel",
  lede: "Zwei Glieder, an einem Knie verbunden, werden geschoben, bis sie in einer geraden Linie liegen. Beim Strecken drücken sie einen Stempel mit riesiger Kraft nach unten. So stanzen Maschinen mit nur einem Handhebel Löcher in Metall.",
  alt: "Ein Eisengestell mit einer hohen Rückplatte und einer Säule auf einem Sockel. Zwei gleiche Glieder hängen oben an der Platte, treffen sich links an einem Knie und laufen nach unten zu einem Stempel. Ein flaches Glied verbindet das Knie mit einem kurzen Arm eines langen Hebels rechts. Der Hebel zeigt nach oben und rechts.",
  parts: {
    lever: { name: "Hebel", note: "Ein langer Griff mit einem kurzen Arm. Er dreht sich auf einem Stift im Gestell. Ein langer Griff mit kurzem Arm macht aus einem kleinen Druck einen großen." },
    link: { name: "Flaches Glied", note: "Eine flache Stange vom kurzen Arm des Hebels zum Knie. Sie schiebt das Knie seitwärts, wenn der Hebel nach unten gezogen wird." },
    toggle: { name: "Kniehebelglieder", note: "Zwei gleiche Glieder, die sich am Knie treffen. Das obere ist am Gestell angestiftet und das untere am Stempel. Das Knie ist das Gelenk, auf das du achten sollst." },
    punch: { name: "Stempel", note: "Die Stange, die in ihrer Führung auf und ab gleitet. Achte darauf, wie sie nach unten geht und auf das Metall drückt." },
    die: { name: "Matrize und Metall", note: "Der Block, der sich nicht bewegt, und das flache Metallstück darauf. Der Stempel drückt in das Stück." }
  },
  controls: { swing: { label: "Hebelausschlag", options: { short: "Kurz", full: "Voll" } } },
  readouts: { p: "Stempel", a: "Knie" },
  how: [
    "Zieh den Griff nach unten. Der kurze Arm des Hebels schiebt das flache Glied nach rechts. Das flache Glied drückt das Knie auf die Linie zwischen den beiden Enden des Kniehebels zu, und die zwei Glieder beginnen sich zu strecken.",
    "Zuerst bewegt sich der Stempel für jedes Stück Kniebewegung ein gutes Stück. Gegen Ende liegen die Glieder fast in einer Linie, und der Stempel kriecht nach unten. Eine kleine Griffbewegung gibt jetzt einen riesigen Druck, genau das, was ein Stempel im Moment des Schnitts braucht.",
    "Probiere Kurz aus, dann Voll. Sieh dir die Anzeige für das Knie an. Bei Voll kommen die Glieder nahe an eine gerade Linie, und der Stempel bewegt sich im letzten Teil des Ausschlags am wenigsten."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Gestell, der Sockel, die Führung, die Matrize und das Metall, die Dicke der Glieder und alle Maße sind erfunden. Die Glieder liegen in Schichten, eines vor dem anderen, damit sie aneinander vorbeigehen können. Der Hebel schwingt nach unten und wieder hinauf. Der kurze Ausschlag wurde zum Vergleich ergänzt.",
  text: "Der Kniehebel für eine Stanzmaschine angeordnet. Der Hebel rechts wirkt über das waagerechte Verbindungsglied auf das Gelenk des Kniehebels."
});
