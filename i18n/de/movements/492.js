M507.tr(492, {
  title: "Bootsauslösehaken",
  lede: "Ein Boot hängt mit einem Haken an Seilen, der sich nicht löst, solange das Boot hochgehalten wird. Ein Zug an einem dünnen Seil dreht einen Hebel, und der Haken lässt sofort los. Das Boot fällt ins Wasser, frei von seinen Seilen.",
  alt: "Ein senkrechter Metallständer mit einem kurzen, gebogenen Arm, der oben angelenkt ist. Ein Haken von einem Flaschenzug darüber hält einen Stift am Ende des Arms. Ein gebogener Hebel dreht sich in der Mitte des Ständers. Sein oberes Ende steht dem Stift im Weg, und am unteren Ende ist ein dünnes Seil festgebunden.",
  parts: {
    standard: { name: "Ständer", note: "Der senkrechte Pfosten, am Boot festgeschraubt. Arm und Hebel sind beide mit Stiften daran befestigt." },
    tongue: { name: "Zunge", note: "Ein gebogener Arm, oben am Ständer angelenkt. Der Flaschenzug zieht sein Ende nach oben. Achte auf den roten Stift." },
    lever: { name: "Hebel und Seil", note: "Er dreht sich in der Mitte des Ständers. Sein oberes Ende steht dem Stift im Weg. Das dünne Seil an seinem unteren Ende wird gezogen, um loszulassen." },
    hook: { name: "Flaschenzughaken", note: "Der Haken der Seile, die das Boot halten. Er bleibt, wo er ist, und das Boot fällt von ihm weg." }
  },
  controls: { pull: { label: "Am Seil ziehen", options: { full: "Ganz", part: "Ein wenig" } } },
  speed: { label: "Geschwindigkeit", unit: " Zyklen pro Minute" },
  readouts: { lever: "Hebel", boat: "Boot" },
  how: [
    "Das Boot hängt mit dem Haken am Stift. Der Stift sitzt am Ende der Zunge, und der Flaschenzug zieht ihn nach oben. Die Zunge will nach oben schwingen, aber das obere Ende des Hebels steht ihr im Weg. Also kann der Stift den Haken nicht verlassen.",
    "Zieh am dünnen Seil, und der Hebel dreht sich in der Mitte des Ständers. Sein oberes Ende schwingt nach unten, weg vom Stift. Nichts hält die Zunge mehr. Der Zug des Flaschenzugs schwenkt sie hoch, und der Stift gleitet aus dem Haken. Das Boot fällt von den Seilen weg.",
    "Probiere aus, nur ein wenig zu ziehen. Der Hebel bewegt sich, aber sein oberes Ende steht noch im Weg, also bleibt das Boot am Haken. Dann zieh ganz durch und sieh, wie weit sich der Hebel drehen muss, bevor das Boot freigegeben wird."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt im Hebel eine Öse, durch die die Zunge geht. Hier ist die Öse als runder Anschlag gezeichnet, der einem Stift an der Zunge im Weg steht, damit man das Auslösen sehen kann. Die Zunge ist etwas länger und ihr Ende tiefer als in der Zeichnung, damit der Stift vom Haken freikommt. Der Haken ist als weiter, offener Becher gezeigt. Die Flaschenzugseile, der Balken darüber, die Form des Hebels und das Seil sind erfunden. Das Boot ist nicht gezeichnet. Es wäre am unteren Ende des Ständers befestigt und fiele also mit ihm.",
  values: { "free": "frei", "letting go": "lässt los", "held": "gehalten" },
  text: "Bootsauslösehaken (von Brown und Level). Der senkrechte Ständer ist am Boot befestigt, und die an seinem oberen Ende angelenkte Zunge greift in eine Öse im Hebel, der auf einem Drehpunkt in der Mitte des Ständers arbeitet. An jedem Ende des Bootes ist eine ähnliche Vorrichtung angebracht. Die Haken der Flaschenzüge hängen in den Zungen ein, die sicher sitzen, bis man das Boot lösen will; dann wird ein am unteren Ende jedes Hebels befestigtes Seil in einer Richtung gezogen, bei der die Öse am oberen Ende des Hebels von der Zunge abrutscht, die dann befreit aus dem Haken des Flaschenzugs gleitet und das Boot löst."
});
