M507.tr(49, {
  title: "Gesperre, die eine Schwingwelle in eine Richtung drehen",
  lede: "Eine waagerechte Welle schwingt hin und her, wie ein Pumpenhebel. Zwei Gesperre machen aus diesem Schwingen eine gleichmäßige Drehung einer aufrechten Welle. Die aufrechte Welle dreht sich immer in dieselbe Richtung, egal in welche Richtung der Griff schwingt.",
  alt: "Zwei Kegelräder stehen sich auf einer waagerechten Welle gegenüber und greifen beide in ein Kegelrad auf einer aufrechten Welle über ihnen. Außen an jedem Seitenrad sitzt ein Sperrrad, und ein Arm auf der Welle trägt eine Sperrklinke, die darauf ruht. Ein Griff hängt von der Mitte der waagerechten Welle.",
  parts: {
    shaft: { name: "Schwingwelle", note: "Der Griff schwingt diese Welle in die eine Richtung, dann in die andere. Die beiden Arme sind an ihr befestigt und schwingen mit." },
    gears: { name: "Seitenräder und Sperrräder", note: "Zwei Zahnräder, die lose auf der Schwingwelle sitzen. An jedem ist ein Rad mit schrägen Zähnen befestigt, ein Sperrrad genannt." },
    pawl: { name: "Sperrklinken", note: "Eine Sperrklinke ist ein Finger, der auf den Zähnen des Sperrrads ruht. Sie schiebt in eine Richtung und rutscht in die andere. Achte auf die, die rot wird: Sie schiebt." },
    top: { name: "Abtriebswelle", note: "Die aufrechte Welle, die abwechselnd von beiden Seitenrädern gedreht wird. Der dunkle Zeiger zeigt, dass sie immer in dieselbe Richtung geht." }
  },
  controls: { swing: { label: "Ausschlag des Griffs", presets: { 15: "Winzig", 40: "Klein", 90: "Weit" } } },
  speed: { label: "Schwinggeschwindigkeit", unit: " pro Minute" },
  readouts: { in: "Griff", out: "Aufrecht" },
  how: [
    "Der Griff schwingt die waagerechte Welle in die eine Richtung, dann in die andere. Zwei schräge Zahnräder sitzen lose auf dieser Welle und stehen sich gegenüber. Beide greifen in ein drittes Zahnrad auf der aufrechten Welle. An jedem losen Zahnrad ist ein Rad mit schrägen Zähnen befestigt, ein Sperrrad genannt.",
    "Ein Arm an jedem Ende der Schwingwelle trägt einen Finger, Sperrklinke genannt. Wenn die Welle in die eine Richtung schwingt, fasst eine Sperrklinke einen Zahn des Sperrrads und schiebt ihr Zahnrad herum. Die andere Sperrklinke gleitet die schrägen Zähne hinauf und klickt über sie hinweg. Wenn die Welle zurückschwingt, tauschen die Sperrklinken ihre Aufgaben. Die beiden Zahnräder sitzen auf gegenüberliegenden Seiten des aufrechten Zahnrads, deshalb drehen beide Schübe es in dieselbe Richtung.",
    "Die Sperrklinke, die gerade schiebt, wird rot. Nach jedem Richtungswechsel gibt es eine kurze Wartezeit, während die Sperrklinke auf einen Zahn zurückfällt. Probiere den winzigen Ausschlag. Die Sperrklinken erreichen den nächsten Zahn nicht mehr, deshalb bleibt die aufrechte Welle stehen. Probiere dann Weit und vergleiche."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt keinen Griff, deshalb wurde einer hinzugefügt, um die Welle zu schwingen. Das Gestell, die Stange, die das obere Ende der aufrechten Welle hält, die Scheibe mit dem dunklen Zeiger, die Größen und die Zähnezahlen sind erfunden. Eine echte aufrechte Welle würde zwischen den Schüben ein wenig weiterlaufen. Hier bleibt sie sofort stehen.",
  values: { " turns": " Umdrehungen" },
  text: "Die abwechselnde Kreisbewegung der waagerechten Welle erzeugt eine fortlaufende Drehbewegung der senkrechten Welle, mittels der an den Kegelrädern befestigten Sperrräder, wobei die Sperrzähne der beiden Räder in entgegengesetzter Richtung stehen und die Sperrklinken in entgegengesetzten Richtungen wirken. Die Kegelräder und Sperrräder sitzen lose auf der Welle, und die Sperrklinken sind an Armen befestigt, die fest auf der Welle sitzen."
});
