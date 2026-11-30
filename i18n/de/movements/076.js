M507.tr(76, {
  title: "Mitnehmer als Umdrehungszähler",
  lede: "Ein Stift auf einem großen Rad gibt einem Hebel bei jeder Umdrehung einen Stoß. Der Hebel hebt einen Gelenkfinger an, der ein gezahntes Rad um einen Zahn weiterbewegt. So zählt das gezahnte Rad die Umdrehungen des großen Rades.",
  alt: "Ein gezahntes Rad links. Rechts davon dreht sich ein waagerechter Hebel auf einem festen Stift, mit einem Gelenkfinger an seinem linken Ende, der unter die Zähne greift. Dahinter trägt ein Teil eines großen Rades einen Stift, der auf das rechte Ende des Hebels herabkommt. Ein zweiter Finger oben links liegt in den Zähnen.",
  parts: {
    big: { name: "Großes Rad", note: "Das Rad, dessen Umdrehungen gezählt werden. Der Stift auf seiner Fläche stößt den Hebel einmal pro Umdrehung." },
    wheel: { name: "Sperrrad", note: "Ein Rad mit schrägen Zähnen, ein Sperrrad. Es rückt bei jeder Umdrehung des großen Rades um einen Zahn weiter. Achte auf den roten Zahn." },
    finger: { name: "Gelenkklinke", note: "Ein Finger, eine Sperrklinke, am Ende des Hebels angelenkt. Nach oben hebt sie einen Zahn an. Nach unten klappt sie zurück und gleitet über die Zähne." },
    lever: { name: "Hebel", note: "Dreht sich auf einem festen Stift, ein Mitnehmer genannt. Der Stift drückt sein rechtes Ende nach unten, sodass sein linkes Ende nach oben geht." },
    click: { name: "Haltesperrklinke", note: "Ein Finger auf einem festen Stift, eine Haltesperrklinke. Sie lässt das Zählrad vorwärts drehen und hindert es am Zurückrutschen." }
  },
  controls: { studs: { label: "Stifte auf dem großen Rad", options: { "1": "1 Stift", "2": "2 Stifte" } } },
  speed: { label: "Großes Rad", unit: " U/min" },
  readouts: { turns: "Großes Rad", teeth: "Sperrrad" },
  how: [
    "Das große Rad dreht sich langsam. Einmal pro Umdrehung kommt sein Stift auf das rechte Ende des Hebels herab und drückt es nach unten. Der Hebel dreht sich auf seinem Stift, sodass sein linkes Ende nach oben geht.",
    "Der Finger, der am linken Ende angelenkt ist, hakt sich unter einen Zahn und hebt ihn an, sodass sich das Zählrad ein Stück dreht. Dann gleitet der Stift vom Ende des Hebels ab. Das schwerere linke Ende fällt durch sein eigenes Gewicht zurück. Auf dem Weg nach unten klappt der Finger über den nächsten Zahn zurück und fällt unter ihn. Die Haltesperrklinke hält das Zählrad währenddessen fest.",
    "Zähle die Umdrehungen des großen Rades und die Zähne des Zählrades. Sie bleiben gleich. Probiere 2 Stifte aus. Jetzt rückt das Rad bei jeder Umdrehung um zwei Zähne weiter."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Hebel ist als eine gerade Stange gezeichnet statt als Browns geformter, und das große Rad ist ganz, aber kleiner gezeigt. Die Platten, der Pfosten, der Anschlagstift unter dem Hebel, die Größen und die Zähnezahl sind erfunden. Der Hebel fällt frei und ohne Prellen.",
  values: { " turn": " Umdrehung", " turns": " Umdrehungen", " tooth": " Zahn", " teeth": " Zähne" },
  text: "Ist eine weitere Vorrichtung zum Registrieren oder Zählen von Umdrehungen. Ein Mitnehmer B, auf dem festen Drehpunkt C gelagert, wird bei jeder Umdrehung des großen Rades (teilweise dargestellt) von einem Stift D getroffen, der an diesem Rad befestigt ist. Dadurch wird das dem Sperrrad A zugewandte Ende des Mitnehmers angehoben und dreht das Rad um den Abstand eines Zahnes. Der Mitnehmer kehrt, nachdem der Stift D vorbeigegangen ist, durch sein eigenes Gewicht in seine ursprüngliche Lage zurück, wobei das Ende gelenkig ist, damit es über die Zähne des Sperrrades hinweggehen kann."
});
