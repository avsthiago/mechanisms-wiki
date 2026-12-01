M507.tr(420, {
  title: "Glockenhammer",
  lede: "Ein Ruck an einem Draht schwingt einen Hammer gegen eine Glocke. Eine Feder unter dem Hammer hebt ihn dann weg. Ist der Hammer vom Metall weg, kann die Glocke weiterklingen.",
  alt: "Ein Hammer an einem kurzen Arm schwenkt an einer aufrechten Platte, die an einem Holzsockel befestigt ist. Ein Draht läuft von einer kurzen Kurbel unter dem Drehpunkt nach links hinaus. Eine gebogene Blattfeder steigt vom Sockel unter dem Hammerarm auf. Eine Glocke hängt rechts an einem Balken.",
  parts: {
    hammer: { name: "Hammer", note: "Schwingt auf einem Stift. Sein Kopf schlägt nahe dem Rand an die Seite der Glocke. Achte auf die rote Fläche, die die Glocke trifft." },
    spring: { name: "Feder", note: "Ein gebogener Streifen aus federndem Stahl unter dem Hammerarm. Sie drückt den Hammer nach oben und von der Glocke weg." },
    wire: { name: "Zugdraht", note: "An eine kurze Kurbel unter dem Stift gebunden. Ein scharfer Ruck schleudert den Hammer gegen die Glocke." },
    bell: { name: "Glocke", note: "Hängt an einem Balken. Sie klingt lange, wenn nichts sie berührt." }
  },
  controls: { k: { label: "Federstärke", presets: { "1.5": "Zu schwach", "8": "Wie gezeichnet", "20": "Zu steif" } } },
  readouts: { gap: "Abstand zur Glocke", ring: "Glocke klingt" },
  how: [
    "Alle paar Sekunden bekommt der Draht einen scharfen Ruck. Der Hammer fliegt gegen die Glocke und schlägt sie an. Dann prallt er zurück, und die Feder fängt ihn auf und hält ihn ein Stück entfernt.",
    "Eine Glocke klingt, weil ihr Metall nach dem Schlag zittert. Alles, was auf ihr aufliegt, stoppt das Zittern, so wie eine Hand auf einem klingenden Glas es stoppt. Der Hammer ist schwer, und sein Gewicht zieht ihn zur Glocke hin. Die Feder hält ihn oben, der Kopf liegt also nicht am Metall an.",
    "Probiere eine schwache Feder aus. Der Hammer sinkt auf die Glocke, und der Klang erstirbt sofort. Probiere eine steife Feder aus. Der Ruck reicht nicht mehr, um die Glocke zu erreichen. Die Feder wie gezeichnet lässt den Hammer zuschlagen und wieder wegkommen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown sagt nicht, wie der Draht gezogen wird, hier bekommt er alle drei Sekunden einen scharfen Ruck. Der Balken, an dem die Glocke hängt, der Anschlag über dem Hammer, die Gewichte und die Stärke des Rucks sind erfunden. Der Klang wird durch Wellen gezeigt, die verblassen, wenn die Glocke leise wird.",
  text: "Anordnung eines Hammers zum Anschlagen von Glocken. Eine Feder unter dem Hammer hebt ihn nach dem Schlag außer Berührung mit der Glocke und verhindert so, dass er die Schwingung des Metalls der Glocke stört."
});
