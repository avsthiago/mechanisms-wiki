M507.tr(389, {
  title: "Hebebock mit Exzenter",
  lede: "Ein Wagenheber, der schwere Dinge Stück für Stück hebt. Jeder Schwung des Griffs schiebt eine Zahnstange um einen Zahn nach oben. Ein zweiter Haken, die Haltesperrklinke, hält die Stange oben, während der Griff zurückschwingt.",
  alt: "Ein hoher Ständer, im Schnitt gezeichnet, mit einer senkrechten Stange, die in einem Schlitz in seiner Mitte gleitet. Die Stange hat rechts Sägezähne und oben eine Schale. Rechts davon trägt eine runde Scheibe auf einer Welle einen gebogenen Arm, dessen Spitze unter einem Zahn sitzt. Darüber liegt eine kleine gebogene Haltesperrklinke ebenfalls an den Zähnen.",
  parts: {
    stand: { name: "Griff und Scheibe", note: "Der Griff dreht eine Welle. Die runde Scheibe sitzt außermittig auf der Welle, daher wackelt sie auf und ab. Diese außermittige Scheibe heißt Exzenter." },
    bar: { name: "Zahnstange", note: "Gleitet im Schlitz des Ständers nach oben und trägt die Last in ihrer Schale. Achte auf den roten Zahn, wie er hinaufklettert." },
    pawl: { name: "Sperrklinke", note: "Ein Ring um die Scheibe mit einem gebogenen Arm. Seine Spitze schiebt immer unter einen Zahn nach oben. Ein Haken, der so schiebt, heißt Sperrklinke." },
    stop: { name: "Haltesperrklinke", note: "Dreht sich auf einem festen Stift. Sie rutscht beim Hinaufgehen über die Zähne und fällt unter einen, sodass die Stange nicht zurücksinken kann." }
  },
  controls: { swing: { label: "Griffausschlag", options: { "35": "Kurz", "75": "Lang" } } },
  speed: { label: "Grifftempo", unit: " pro Minute" },
  readouts: { n: "Hübe", y: "Gehoben" },
  how: [
    "Schwingst du den Griff nach oben, hebt die Scheibe ihren Ring und den gebogenen Arm. Die Spitze des Arms sitzt unter einem Zahn, also steigen die Stange und ihre Last mit. Nahe dem oberen Punkt rutscht die Haltesperrklinke über einen Zahn.",
    "Schwingst du den Griff nach unten, sinkt der Arm. Nun würde auch die Stange sinken, doch die Haltesperrklinke sitzt unter einem Zahn, also ruht die Stange darauf. Die Spitze des Arms gleitet über die Zähne hinunter und fällt unter den nächsten. Dann ist der Griff bereit, wieder zu heben.",
    "Die Scheibe sitzt nahe an der Welle, also bewegt ein langer Ausschlag des Griffs den Arm nur ein wenig. Das macht den Schub stark. Probiere Kurz aus, dann Lang: Ein kurzer Ausschlag hebt um einen Zahn, ein langer um zwei."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die den Ständer im Schnitt zeigt. Der Griff, die Rückplatte, die die Wellen trägt, die Zahl der Zähne und alle Größen sind erfunden. Die Schwerkraft oder eine kleine Feder hält die Spitzen beider Klinken an den Zähnen. Nähert sich die Stange dem oberen Ende, werden beide Klinken abgehoben, und die Stange wird abgesenkt, damit das Heben von vorn beginnen kann.",
  values: {},
  text: "Hebebock, durch einen Exzenter, eine Sperrklinke und ein Sperrrad betätigt. Die obere Sperrklinke ist eine Haltesperre."
});
