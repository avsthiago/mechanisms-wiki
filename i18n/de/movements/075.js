M507.tr(75, {
  title: "Sperrklinke an einem Schwingarm",
  lede: "Eine Stange bewegt sich auf und ab, und ein gezahntes Rad dreht sich schrittweise. Ein Arm auf der Welle des Rades schwingt hin und her, und ein Finger an seinem Ende schiebt die Zähne. Das Rad dreht sich immer nur in eine Richtung.",
  alt: "Ein großes Rad mit vielen schrägen Zähnen. Ein Arm dreht sich um seine Mitte, mit einem langen Arm nach links oben und einem kurzen Arm nach rechts unten. Eine senkrechte Stange hängt am kurzen Arm. Ein Finger am Ende des langen Arms liegt in den Zähnen, und ein zweiter Finger auf einem festen Stift liegt oben rechts in den Zähnen.",
  parts: {
    rod: { name: "Stange und Kurbelscheibe", note: "Eine kleine Kurbel unten bewegt die Stange auf und ab. Die Stange zieht und schiebt den kurzen Arm des Schwingarms." },
    wheel: { name: "Sperrrad", note: "Ein Rad mit schrägen Zähnen, ein Sperrrad. Achte auf den roten Zahn, um zu sehen, wie es Schritt für Schritt weiterwandert." },
    pawl: { name: "Sperrklinke", note: "Ein Finger am Ende des Arms, eine Sperrklinke. Auf dem Weg nach vorn schiebt sie einen Zahn, auf dem Rückweg gleitet sie über die Zähne." },
    bar: { name: "Schwingarm", note: "Dreht sich lose auf der Welle des Rades. Die Stange wippt ihn hin und her." },
    click: { name: "Haltesperrklinke", note: "Ein zweiter Finger auf einem festen Stift, eine Haltesperrklinke. Sie lässt das Rad vorwärts drehen und hindert es am Zurückrutschen." }
  },
  controls: { stroke: { label: "Hub der Stange", options: { short: "Kurz", mid: "Mittel", long: "Lang" } } },
  speed: { label: "Drehzahl der Kurbel", unit: " U/min" },
  readouts: { strokes: "Hübe", teeth: "Rad" },
  how: [
    "Die Kurbel unten bewegt die Stange auf und ab. Die Stange wippt den Arm auf der Welle des Rades. Der lange Arm schwingt über der Oberseite des Rades hin und her.",
    "Wenn der Arm nach vorn schwingt, schiebt die Sperrklinke an seinem Ende einen Zahn, und das Rad dreht sich mit. Wenn der Arm zurückschwingt, gleitet die Sperrklinke an den schrägen Zähnen hinauf und fällt in eine neue Lücke. Die Haltesperrklinke auf dem festen Stift hindert das Rad daran, zurückgezogen zu werden.",
    "Das Rad bewegt sich nur beim Vorwärtsschwung, es dreht sich also in Schritten. Probiere Kurz aus. Die Sperrklinke kommt nie über den nächsten Zahn hinaus, also bleibt das Rad nach einem Schub stehen. Probiere dann Mittel und Lang aus und zähle die Zähne für jeden Hub."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die Stange unterhalb des Rades abgeschnitten, deshalb wurde eine kleine Kurbel hinzugefügt, die sie bewegt. Die Platte, der Sockel, die Stifte, die Größen und die Zähnezahl sind erfunden. Die Sperrklinke und die Haltesperrklinke sind als gerade Finger gezeichnet statt als Browns gebogene.",
  values: { " tooth": " Zahn", " teeth": " Zähne" },
  text: "Die geradlinig hin- und hergehende Bewegung der Stange C überträgt mittels der Sperrklinke B am Ende des schwingenden Arms D eine aussetzende Kreisbewegung auf das Rad A."
});
