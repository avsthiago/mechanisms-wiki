M507.tr(60, {
  title: "Zwei Geschwindigkeiten durch Riemen",
  lede: "Zwei Riemen von zwei Trommeln können eine Welle mit zwei Geschwindigkeiten drehen. Eine gleitende Stange bewegt beide Riemen zugleich. Nur ein Riemen treibt jeweils an, während der andere auf einer Losscheibe läuft.",
  alt: "Eine obere Welle trägt links eine große Trommel und rechts eine kleine. Jede Trommel treibt einen Riemen hinunter zu einem Scheibenpaar auf einer unteren Welle. In jedem Paar ist die äußere Scheibe lose und die innere fest. Eine Stange mit zwei Gabeln hält beide Riemen.",
  parts: {
    drive: { name: "Trommeln", note: "Eine große und eine kleine Trommel, fest auf der oberen Welle, von einer Maschine gedreht. Sie drehen sich immer zusammen mit derselben Geschwindigkeit." },
    out: { name: "Untere Welle", note: "Trägt die beiden inneren Scheiben, die an ihr befestigt sind. Ihre Geschwindigkeit hängt davon ab, welcher Riemen auf ihrer Festscheibe liegt." },
    belt: { name: "Riemen, Gabeln und Losscheiben", note: "Eine Stange mit zwei Gabeln bewegt beide Riemen zugleich. Die beiden äußeren Scheiben sind lose. Ein Riemen auf einer von ihnen dreht sie nur allein." }
  },
  controls: { speed: { label: "Geschwindigkeit", options: { slow: "Langsam", fast: "Schnell" } } },
  readouts: { d: "Trommeln", l: "Untere Welle" },
  how: [
    "Die obere Welle trägt eine große und eine kleine Trommel. Jede Trommel hat ihren eigenen Riemen hinunter zu einem Scheibenpaar. In jedem Paar ist die äußere Scheibe lose und die innere an der unteren Welle befestigt.",
    "Ein Riemen bewegt den Rand seiner Scheibe so schnell wie den Rand seiner Trommel. Die kleine Trommel treibt eine große Scheibe an, deshalb dreht sich die untere Welle langsamer als die Trommeln. Die große Trommel treibt eine gleich große Scheibe an, deshalb hält die untere Welle mit den Trommeln Schritt.",
    "Um die Geschwindigkeit zu ändern, bewegen sich beide Riemen um eine Scheibe nach rechts. Ein Riemen kommt von seiner Festscheibe herunter, während der andere hinaufgeht, deshalb arbeiten sie nie gegeneinander. Probiere Langsam aus, dann Schnell, und achte auf die untere Welle."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Die Größen, die Lager und das Gestell sind erfunden. Brown zeigt nicht, wie die Riemen bewegt werden. Beide bewegen sich beim Geschwindigkeitswechsel in dieselbe Richtung, deshalb bewegt hier eine Stange mit zwei Gabeln sie gemeinsam.",
  values: {},
  text: "Zur Übertragung von zwei Geschwindigkeiten mittels Riemen. Auf der unteren Welle sitzen vier Scheiben, die beiden äußeren lose und die beiden inneren fest. Der linke Riemen ist auf seiner Losscheibe gezeigt, der rechte auf seiner Festscheibe; folglich wird der unteren Welle eine langsame Bewegung übertragen. Wenn der rechte Riemen auf seine Losscheibe und der linke auf seine Festscheibe geschoben wird, wird eine schnellere Bewegung übertragen."
});
