M507.tr(39, {
  title: "Sonne und Planet",
  lede: "Eine Stange, die ein Motor auf und ab schiebt, dreht eine Welle immer weiter herum, ohne Kurbel. Ein Zahnrad am Ende der Stange rollt um ein Zahnrad auf der Welle. Die Welle dreht sich zweimal bei jedem Weg des Stangenrades um sie herum.",
  alt: "Zwei gleiche Zahnräder im Eingriff. Das linke, das Sonnenrad, sitzt fest auf einer Welle, dahinter ein Schwungrad mit Speichen. Das rechte, das Planetenrad, sitzt fest am unteren Ende einer langen aufrechten Stange. Ein Arm verbindet die Mittelpunkte der beiden Räder. Das obere Ende der Stange gleitet in einer aufrechten Führung.",
  parts: {
    planet: { name: "Stange und Planetenrad", note: "Das Zahnrad sitzt fest am unteren Ende der Stange, deshalb dreht es sich nie von selbst. Es kippt nur ein wenig, wenn sich die Stange neigt. Das obere Ende der Stange gleitet in einer Führung auf und ab." },
    sun: { name: "Sonnenrad", note: "Fest auf der Schwungradwelle. Das Planetenrad rollt um es herum und treibt es an. Achte auf den roten Streifen, um seine Umdrehungen zu zählen." },
    arm: { name: "Arm", note: "Verbindet die Mittelpunkte der beiden Zahnräder. Er dreht sich frei auf der Welle und hält das Planetenrad im Eingriff, während es herumwandert." },
    fly: { name: "Schwungrad", note: "Ein schweres Rad auf derselben Welle wie das Sonnenrad. Es hält die Welle zwischen den Stößen der Stange in ruhigem Lauf." }
  },
  controls: { size: { label: "Planetenrad", options: { same: "Wie die Sonne", small: "Halb so groß" } } },
  readouts: { arm: "Arm", sun: "Sonnenrad" },
  how: [
    "Die Stange geht auf und ab, und ihr Zahnrad wird um das Sonnenrad herumgetragen. Der Arm hält die beiden Mittelpunkte zusammen. Die Stange neigt sich ein wenig, aber ihr Zahnrad dreht sich nie ganz herum.",
    "Stell dir vor, das Planetenrad steht still, während es herumgetragen wird. Seine Zähne rollen an den Zähnen der Sonne entlang wie ein Rad auf einer gebogenen Straße. Ein Weg herum nimmt das Sonnenrad einmal mit. Das Abrollen der Zähne fügt noch eine Umdrehung hinzu. Also dreht sich das Sonnenrad bei jedem Weg zweimal.",
    "Achte auf die Anzeigen. Bei gleich großen Zahnrädern macht die Sonne zwei Umdrehungen bei jeder Umdrehung des Arms. Probiere Halb so groß aus und vergleiche. Die zusätzliche Umdrehung vom Abrollen ist dann nur noch eine halbe."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die beiden Zahnräder, den Arm und das untere Ende der Stange. Der Schlitzring um das Sonnenrad ist hier als Schwungrad hinter den Zahnrädern gezeichnet. Die Führung am oberen Ende der Stange, die Platte und der Sockel, die Größen und die Zähnezahl sind erfunden. In einer echten Maschine hängt die Stange statt in einer geraden Führung am Ende eines Schwingbalkens. Die Wahl der Planetengröße wurde hinzugefügt, um zu zeigen, woher die zweite Umdrehung kommt.",
  values: { " turns": " Umdrehungen" },
  text: "Sonnen-und-Planeten-Bewegung. Das rechte Stirnrad, Planetenrad genannt, ist durch einen Arm, der einen gleichbleibenden Abstand zwischen ihren Mittelpunkten wahrt, mit dem Mittelpunkt des anderen, des Sonnenrades, verbunden. Dies wurde von James Watt als Ersatz für die Kurbel in einer Dampfmaschine verwendet, nachdem die Verwendung der Kurbel von anderer Seite patentiert worden war. Jede Umdrehung des Planetenrades, das fest mit der Pleuelstange verbunden ist, gibt dem Sonnenrad zwei, das auf der Schwungradwelle aufgekeilt ist.",
  keep: ["Arm"]
});
