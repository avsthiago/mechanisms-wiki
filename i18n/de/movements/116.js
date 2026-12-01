M507.tr(116, {
  title: "Doppelzahnstange statt Kurbel",
  lede: "Ein Rahmen gleitet wie eine Schublade in gerader Linie hin und her. Zwei Zahnstangen am Rahmen drehen eine Welle, und die Welle dreht sich immer in dieselbe Richtung. Sie macht aus geradem Schieben und Ziehen eine gleichmäßige Drehung, die Aufgabe einer Kurbel.",
  alt: "Ein rechteckiger Rahmen liegt auf einem Bett. Eine Zahnstange läuft an seiner Vorderkante unter einer Welle, und eine weitere Zahnstange läuft an seiner Hinterkante über der Welle. Zwei Zahnräder auf der Welle greifen in die Stangen. Außen an jedem Zahnrad ist ein Rad mit schrägen Zähnen auf der Welle befestigt, und ein Finger am Zahnrad ruht darauf.",
  parts: {
    frame: { name: "Gleitender Rahmen und Zahnstangen", note: "Ein Rahmen mit einer Zahnstange an jeder Längsseite. Eine Stange liegt unter der Welle und die andere darüber, und sie sitzen in der Tiefe nebeneinander. Achte auf den roten Block am Rahmen." },
    pinion: { name: "Lose Zahnräder", note: "Zwei Zahnräder, die lose auf der Welle sitzen, eines für jede Zahnstange. Sie drehen sich in die eine Richtung, wenn der Rahmen nach rechts geht, und in die andere, wenn er nach links geht." },
    pawl: { name: "Sperrklinken", note: "Eine Sperrklinke ist ein Finger an einem Zahnrad, der auf den schrägen Zähnen des Sperrrads daneben ruht. Sie schiebt in die eine Richtung und rutscht in der anderen. Die, die rot wird, schiebt gerade." },
    shaft: { name: "Welle und Sperrräder", note: "Die Welle hat an jedem Ende des Paares ein Sperrrad, das auf ihr befestigt ist. Jedes hat schräge Zähne. Die rote Markierung am Wellenende dreht sich immer in dieselbe Richtung." }
  },
  controls: { stroke: { label: "Länge des Hubs", presets: { "50": "Kurz", "100": "Mittel", "160": "Lang" } } },
  speed: { label: "Hübe", unit: " pro Minute" },
  readouts: { x: "Rahmen", t: "Welle" },
  viewLabels: { "3d": "3D", front: "Vorne", top: "Oben" },
  how: [
    "Der Rahmen gleitet nach links und rechts. Seine beiden Zahnstangen drehen zwei Zahnräder auf der Welle. Weil eine Stange unter der Welle liegt und die andere darüber, drehen sich die Zahnräder immer in entgegengesetzte Richtungen. Jedes Zahnrad hat einen Finger, die Sperrklinke, der auf einem Sperrrad ruht, einem Rad mit schrägen Zähnen. Das Sperrrad sitzt fest auf der Welle.",
    "Wenn der Rahmen nach rechts geht, dreht sich das vordere Zahnrad in die eine Richtung. Seine Sperrklinke fasst einen Zahn und schiebt die Welle herum. Das hintere Zahnrad dreht sich in die andere Richtung, deshalb rutscht seine Sperrklinke über die Zähne und klickt. Wenn der Rahmen nach links geht, tauschen die Aufgaben. Jetzt schiebt das hintere Zahnrad die Welle in dieselbe Richtung wie zuvor. Die Welle dreht sich also nie zurück.",
    "Achte auf die Sperrklinke, die rot wird. Nach jedem Richtungswechsel gibt es eine kurze Wartezeit, bevor die andere Sperrklinke einen Zahn fasst. Probiere den kurzen Hub aus, dann den langen, und vergleiche, wie weit sich die rote Markierung an der Welle bei jedem Hub dreht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt den ovalen Rahmen mit einer Stange an jedem Ende. Das Bett, die Rückplatte, der rote Block, die Skalen an den Wellenenden, die Maße und die Zähnezahlen sind erfunden. Die Zahnräder sitzen auf gegenüberliegenden Seiten der Welle, damit sie sich in entgegengesetzte Richtungen drehen, wodurch beide Sperrräder die Welle in dieselbe Richtung drehen. Eine echte Welle würde zwischen den Stößen ein wenig weiterlaufen. Hier bleibt sie sofort stehen.",
  values: { " turns": " Umdrehungen" },
  text: "Ein Ersatz für die Kurbel. Die hin- und hergehende geradlinige Bewegung des Rahmens, der die Doppelzahnstange trägt, erzeugt eine gleichförmige Drehbewegung der Ritzelwelle. Für jede Zahnstange wird ein eigenes Ritzel verwendet, wobei die beiden Zahnstangen in verschiedenen Ebenen liegen. Beide Ritzel sitzen lose auf der Welle. Außerhalb jedes Ritzels ist ein Sperrrad auf der Welle befestigt, und an dem Ritzel ist eine Sperrklinke angebracht, die darin eingreift; bei einem Sperrrad sind die Zähne in die eine Richtung gestellt und beim anderen in die entgegengesetzte Richtung. Wenn sich die Zahnstangen in die eine Richtung bewegen, dreht ein Ritzel die Welle mittels seiner Sperrklinke und seines Sperrrads; und wenn sich die Zahnstangen in die entgegengesetzte Richtung bewegen, wirkt das andere Ritzel auf dieselbe Weise, wobei sich immer ein Ritzel lose auf der Welle dreht."
});
