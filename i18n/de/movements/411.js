M507.tr(411, {
  title: "Selbstschreibende Nivellierlehre",
  lede: "Ein Vermesser schiebt diesen Wagen über das Gelände, und er zeichnet jede Steigung auf einer Papierrolle auf. Ein hängendes Pendel bleibt aufrecht, während der Wagen kippt, und der Bleistift daran wandert über das Papier.",
  alt: "Ein Wagen mit einem Speichenrad an jedem Ende und einem hohen gewölbten Rahmen dazwischen, der auf hügeligem Boden steht. Eine liniierte Papiertrommel liegt quer in der Mitte und wird über eine Schraube und ein Zahnrad vom linken Rad gedreht. Ein Pendel hängt oben am Bogen und drückt mit einem Bleistift auf die Trommel.",
  parts: {
    frame: { name: "Wagen", note: "Der gewölbte Rahmen und der Griff. Die zwei Räder sitzen an den Ecken eines Dreiecks, der Wagen kippt also genau so stark wie der Boden zwischen ihnen." },
    wheels: { name: "Räder", note: "Ein Rad an jedem Ende. Jedes Rad dreht sich auf der Strecke zwischen den beiden Rädern einmal herum." },
    gear: { name: "Schraube und Zahnrad", note: "Eine Schraube auf der linken Achse dreht ein Zahnrad auf der Trommelwelle. Bei jeder Umdrehung des Rads rückt das Zahnrad um einen Zahn weiter, die Trommel dreht sich also langsam." },
    drum: { name: "Papiertrommel", note: "Trägt liniiertes Papier. Sie dreht sich, während sich der Wagen bewegt, das Papier bewegt sich also unter dem Bleistift." },
    pend: { name: "Pendel", note: "Hängt oben am Bogen und zeigt immer gerade nach unten. Achte auf die rote Bleistiftspitze daran." }
  },
  controls: { g: { label: "Boden", options: { level: "Eben", gentle: "Sanft", hilly: "Hügelig" } } },
  readouts: { s: "Neigung", t: "Abgerollt" },
  speed: { label: "Raddrehzahl" },
  how: [
    "Der Wagen rollt über den Boden und kippt mit ihm auf und ab. Das Pendel hängt oben am Bogen und zeigt weiter gerade nach unten. Kippt der Wagen, gleitet der Bleistift am Pendel also über die Trommel, bergauf nach links und bergab nach rechts.",
    "Die Trommel wird vom linken Rad gedreht, das Papier bewegt sich also mit dem Wagen weiter. Die Bleistiftlinie geht so weit über die Trommel, wie der Boden steil ist. Der Länge nach hält sie Schritt mit der zurückgelegten Strecke. Die Linie auf dem Papier ist eine Aufzeichnung der Neigung an jedem Punkt des Weges.",
    "Probiere Eben aus, dann Sanft, dann Hügelig. Auf ebenem Boden bleibt der Bleistift auf der Mittellinie. Auf hügeligem Boden schwingt die Linie an den steilen Stellen weiter hinaus."
  ],
  note: "Dieses Modell ist nach Browns Beschreibung und Zeichnung nachgebaut. Die Schraube und das Zahnrad, die die Trommel drehen, die Halter, die sie tragen, die Größen und die Form des Bodens sind erfunden. Das Pendel ist ruhig hängend gezeigt, ein echtes würde nach jedem Stoß ein wenig nachschwingen. Browns Trommel lässt sich auch seitlich verschieben, um einen frischen Papierstreifen zu beginnen. Hier wird die alte Linie nach jeder Umdrehung der Trommel einfach gelöscht.",
  values: { " turns": " Umdrehungen" },
  text: "Selbstschreibende Nivellierlehre für Vermesser. Sie besteht aus einem Wagen, dessen Form von einem gleichschenkligen Dreieck mit waagerechter Grundlinie bestimmt wird. Der Umfang jedes Rades ist gleich der Grundlinie des Dreiecks. Ein Pendel halbiert die Grundlinie, wenn das Gerät auf ebenem Boden steht, und fällt auf einer Neigung entsprechend nach rechts oder links von der Mitte ab. Eine Trommel, die durch ein Zahnradgetriebe von einem der Wagenräder gedreht wird, trägt abschnittsweise liniiertes Papier, auf dem der Bleistift am Pendel ein Profil aufzeichnet, das dem des befahrenen Bodens entspricht. Die Trommel kann senkrecht verschoben werden, um jedem gegebenen Maßstab zu entsprechen, und waagerecht, um das Entfernen von vollem Papier zu vermeiden."
});
