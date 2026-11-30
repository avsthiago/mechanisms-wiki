M507.tr(365, {
  title: "Stange zwischen windschiefen Walzen",
  lede: "Eine runde Stange wird zwischen zwei Walzen gehalten, die sich schräg kreuzen. Drehen sich die Walzen, gleitet die Stange vorwärts und dreht sich gleichzeitig. So bekommt eine Stange eine gleichmäßige schraubenartige Bewegung, ohne dass ein Gewinde geschnitten wird.",
  alt: "Eine senkrechte runde Stange, eingeklemmt zwischen zwei langen Walzen, einer vorn und einer hinten. Die Walzen sind in entgegengesetzte Richtungen geneigt, sodass sie sich wie ein schmales X kreuzen. Eine rote Markierung auf der Stange zeigt, wie sie gleitet und sich dreht.",
  parts: {
    front: { name: "Vordere Walze", note: "Eine lange Walze, die von vorn an die Stange gedrückt wird. Sie ist geneigt, daher reibt ihre Oberfläche schräg an der Stange." },
    back: { name: "Hintere Walze", note: "Drückt von hinten an die Stange und ist in die andere Richtung geneigt. Sie dreht sich entgegengesetzt zur vorderen Walze, wie bei einem Quetschwalzenpaar." },
    rod: { name: "Stange", note: "Sie wird nur von den beiden Walzen gehalten. Achte auf die rote Markierung: Sie wandert hinauf oder hinunter und zugleich herum." }
  },
  controls: { d: { label: "Neigung der Walzen", presets: { "0": "Gerade", "15": "Wie gezeichnet", "45": "Steil" } } },
  readouts: { v: "Stange gleitet", w: "Stange dreht sich" },
  how: [
    "Beide Walzen drehen sich in entgegengesetzte Richtungen. Wo jede die Stange berührt, bewegt sich ihre Oberfläche im rechten Winkel zu ihrer eigenen Achse. Weil die Achsen geneigt sind, geht diese Bewegung schräg über die Stange.",
    "Ein schräger Schub hat zwei Teile. Der Teil nach oben oder unten schiebt die Stange entlang. Der seitliche Teil rollt die Stange herum. Die vordere Walze schiebt die Vorderseite der Stange in eine Richtung, die hintere Walze die Rückseite in die andere, also drehen beide zusammen. Die Stange rutscht auf keiner Walze. Ihre Oberfläche bewegt sich also genau wie die Oberflächen der Walzen, und die rote Markierung läuft auf einer schraubenförmigen Bahn.",
    "Im Modell kehren die Walzen um, sobald die Stange das Ende ihres Wegs erreicht. Probiere Gerade aus, dabei gleitet die Stange nur. Probiere dann Steil aus, dabei dreht sie sich schnell und gleitet langsam."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur die Walzen und die Stange. Die kippbaren Halterungen, die Pfosten und die Füße sind erfunden, um sie zu halten, und die Größen sind ebenfalls erfunden. Echte Walzen bräuchten Federn, die die Stange quetschen, und einen Antrieb, der sie dreht. Hier kehren die Walzen am Ende des Wegs der Stange einfach um, damit sie nie ausläuft.",
  values: {},
  text: "Zylindrische Stange, angeordnet zwischen zwei Walzen, deren Achsen schief zueinander stehen. Die Drehung der Walzen erzeugt in der Stange sowohl eine Längsbewegung als auch eine Drehbewegung."
});
