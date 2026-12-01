M507.tr(358, {
  title: "Wagen mit Schnecke",
  lede: "Eine Kurbel dreht einen Kegel mit einer spiralförmigen Rille, Schnecke genannt. Ein Band, das in der Rille aufgewickelt ist, zieht einen Wagen an einer Bahn entlang. Wo der Kegel breit ist, fährt der Wagen schnell, und wo er dünn ist, kriecht der Wagen, obwohl sich die Kurbel gleichmäßig dreht.",
  alt: "Eine Kurbel dreht eine waagerechte Welle, die in zwei Lagern gehalten wird, mit einem Kegel an ihrem Ende. Ein Band, das in der spiralförmigen Rille des Kegels aufgewickelt ist, läuft zurück zu einem Arm an einem kleinen vierrädrigen Wagen auf zwei Schienen. Am fernen Ende der Schienen hält eine Trommel auf einem senkrechten Stift eine Schnur, die an der Rückseite des Wagens festgebunden ist.",
  parts: {
    crank: { name: "Kurbel und Welle", note: "Von Hand mit gleichmäßigem Tempo gedreht. Der Kegel sitzt fest am Ende ihrer Welle." },
    fusee: { name: "Schnecke", note: "Ein Kegel mit einer spiralförmigen Rille rundherum, breit am Kurbelende und dünn an der Spitze." },
    band: { name: "Band", note: "Am breiten Ende der Schnecke festgebunden und entlang ihrer Rille aufgewickelt. Sein anderes Ende ist am Arm des Wagens festgebunden." },
    carriage: { name: "Wagen", note: "Läuft auf zwei Schienen. Das Band zieht ihn zur Schnecke hin. Achte darauf, wie sich sein Tempo ändert." },
    drum: { name: "Federtrommel", note: "Eine Trommel mit einer Feder darin. Ihre Schnur zieht den Wagen zurück, sobald das Band nachgelassen wird." }
  },
  controls: { body: { label: "Das Band wickelt sich auf", options: { fusee: "Schnecke", drum: "Glatte Trommel" } } },
  readouts: { v: "Wagen", r: "Bandradius" },
  how: [
    "Die Kurbel dreht sich mit gleichmäßigem Tempo. Jede Umdrehung wickelt eine Schlinge Band auf die Schnecke und zieht den Wagen näher. Das Band steigt beim Aufwickeln die Rille hinauf, vom breiten Ende zur dünnen Spitze hin.",
    "Eine Umdrehung zieht so viel Band ein, wie die Strecke rund um die Rille an dieser Stelle lang ist. Um das breite Ende ist das weit, also fährt der Wagen schnell. Um die dünne Spitze ist es kurz, also fährt der Wagen langsam. Das Tempo des Wagens folgt der Größe des Kegels dort, wo das Band liegt. Wenn das Band wieder nachgelassen wird, zieht die Federtrommel den Wagen zurück.",
    "Achte darauf, wie die beiden Anzeigen zusammen steigen und fallen. Probiere dann die glatte Trommel aus. Nun wickelt sich das Band immer in derselben Größe auf, sodass sich der Wagen fast mit einem gleichmäßigen Tempo bewegt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nicht, was den Wagen zurückholt, deshalb wurden die Federtrommel und ihre Schnur hinzugefügt. Die Schienen, der Arm am Wagen, die Maße und die Zahl der Windungen in der Rille sind erfunden. Browns Wagen hat ein Rad an jeder Achse; dieser hat zwei, damit er auf zwei Schienen stehen kann. Die glatte Trommel ist eine Zugabe zum Vergleich.",
  text: "Verschiebung eines Wagens, durch die Schnecke veränderlich gemacht je nach der Änderung des Durchmessers an der Stelle, wo das Band wirkt."
});
