M507.tr(404, {
  title: "Zyklograph mit gebogener Stange",
  lede: "Eine federnde Stange wird von einer Schraube gebogen, bis ihre Kante ein Stück eines echten Kreises ist. Ein Bleistift, der an der Kante entlanggeführt wird, zeichnet dann einen Bogen durch drei gewählte Punkte. Den Mittelpunkt des Kreises, der weit außerhalb des Papiers liegen kann, braucht man nie.",
  alt: "Eine gerade Stange liegt auf einem Blatt Papier, an jedem Ende steht eine aufrechte Platte. Jede Platte hält eine kleine Rolle. Eine gebogene, federnde Stange, in der Mitte dick und an den Enden dünn, läuft unter den Rollen hindurch. Eine Schraube mit Flügelgriff drückt die Mitte der gebogenen Stange nach außen, und ein Bleistift zeichnet an ihrer Außenkante entlang.",
  parts: {
    frame: { name: "Gerade Stange", note: "Die Grundlage des Werkzeugs, mit einer aufrechten Platte an jedem Ende. Jede Platte hält eine kleine Rolle, die ein Ende der federnden Stange an Ort und Stelle hält." },
    bar: { name: "Federnde Stange", note: "In der Mitte dick und an den Enden halb so dick. Diese Form lässt sie sich zu einem echten Kreis biegen, nicht zu einer schärferen oder flacheren Kurve." },
    screw: { name: "Schraube", note: "Wird an ihrem Flügelgriff gedreht. Sie drückt die Mitte der federnden Stange nach außen und biegt sie." },
    pencil: { name: "Bleistift", note: "Läuft an der Außenkante der federnden Stange entlang. Achte darauf, wie er durch die drei dunklen Punkte geht." }
  },
  controls: { t: { label: "Zu zeichnender Bogen", options: { "80": "Flach", "92": "Mittel", "104": "Stark gekrümmt" } } },
  readouts: { n: "Umdrehungen der Schraube", r: "Radius" },
  speed: { label: "Geschwindigkeit", unit: " Bögen/min" },
  how: [
    "Drei Punkte des Bogens sind auf dem Papier markiert. Die Schraube wird gedreht und drückt die Mitte der federnden Stange nach außen. Die Rollen halten ihre Enden zurück, die Stange biegt sich also. Berührt ihre Kante alle drei Punkte, wird der Bleistift an ihr entlanggeführt.",
    "Eine Stange mit gleichmäßiger Dicke würde sich in der Mitte am stärksten und nahe den Enden kaum biegen. Diese Stange ist dick dort, wo der Druck sie am stärksten biegt, und dünn dort, wo der Druck schwach ist. So biegt sich jedes Stück um den gleichen Betrag, und die Kante ist bei jeder Einstellung ein echter Kreis.",
    "Probiere einen flachen Bogen aus, dann einen stark gekrümmten. Zähle die nötigen Umdrehungen der Schraube und sieh, wie der Radius kleiner wird, je stärker sich die Stange biegt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Papier, die drei Punkte und der Bleistift sind hinzugefügt. Die Enden der federnden Stange hinter den Rollen sind gerade gezeichnet, weil sie dort nichts biegt. Die Größen, das Gewinde der Schraube und die Form des Griffs sind erfunden. Das Werkzeug hängt über den Rand des Papiers, damit sich der Griff drehen kann.",
  text: "Ein weiterer Zyklograph. Die elastische gebogene Stange ist an den Enden halb so hoch wie in der Mitte und so geformt, dass ihre Außenkante, wenn sie am stärksten gebogen ist, mit einem echten Kreisbogen zusammenfällt. Sind drei Punkte des verlangten Bogens gegeben, so wird die Stange mittels der Schraube an sie gebogen, wobei jedes Ende mittels einer kleinen Rolle an der geraden Stange festgehalten wird."
});
