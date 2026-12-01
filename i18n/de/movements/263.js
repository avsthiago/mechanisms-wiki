M507.tr(263, {
  title: "Exzentrischer Kegel und Rolle, Seitenansicht",
  lede: "Eine Schraube trägt einen außermittig befestigten Kegel und windet sich langsam durch eine Mutter. Eine kleine Rolle, die auf den Kegel gedrückt wird, wird von ihm gedreht. Ihre Drehzahl steigt und fällt bei jeder Umdrehung und sinkt langsam, während der Kegel unter ihr weiterwandert.",
  alt: "Von der Seite gesehen: ein liegender Kegel mit dem großen Ende links auf einer langen Schraube. Die Schraube läuft nach rechts durch eine Mutter auf einem Sockel. Eine kleine Rolle auf einer gefederten Gabel ruht oben auf dem Kegel nahe seinem großen Ende.",
  parts: {
    screw: { name: "Schraubenwelle", note: "Dreht sich mit gleichmäßiger Drehzahl. Ihr Gewinde läuft durch eine feste Mutter, sodass jede Umdrehung sie auch ein Stück weiterbewegt." },
    cone: { name: "Kegel", note: "Auf der Schraube befestigt, aber außermittig, sodass er beim Drehen taumelt. Die dunkle Linie ist der Weg, den die Rolle auf ihm schon gelaufen ist." },
    roller: { name: "Rolle", note: "Auf den Kegel gedrückt und von ihm gedreht. Achte auf den dunklen Streifen auf ihrer Fläche, um zu sehen, wann sie schneller und langsamer wird." },
    holder: { name: "Rollenhalter und Feder", note: "Eine Gabel, die die Achse der Rolle trägt. Ihre Stange gleitet in einer Führung auf und ab, und die Feder drückt sie nach unten." },
    nut: { name: "Mutter", note: "Bleibt in Ruhe. Die Schraube windet sich durch sie, wodurch sich Welle und Kegel weiterbewegen." }
  },
  controls: { e: { label: "Kegel außermittig um", presets: { 0: "Zentriert", 9: "Wie gezeichnet", 14: "Mehr" } } },
  readouts: { roll: "Rolle", h: "Höhe", mv: "Kegel bewegt" },
  viewLabels: { "3d": "Seite", front: "Stirn", side: "3D" },
  how: [
    "Von der Seite siehst du Schraube, Kegel und Mutter in einer Reihe. Die Schraube dreht sich mit gleichmäßiger Drehzahl. Ihr Gewinde läuft durch die Mutter, die in Ruhe bleibt, also wandern Schraube und Kegel bei jeder Umdrehung ein Stück nach links.",
    "Die Rolle bleibt an einer Stelle über dem Kegel. Wandert der Kegel nach links, berührt die Rolle bei jeder Umdrehung einen dünneren Teil von ihm. Ein dünnerer Teil bewegt sich langsamer, also dreht sich die Rolle langsamer. Ihr Weg auf dem Kegel ist eine Spirale, von der dunklen Linie gezeigt, mit demselben Abstand wie das Gewinde der Schraube.",
    "Der Kegel ist auch außermittig befestigt, also taumelt er. Bei jeder Umdrehung steigt und fällt die Rolle, und ihre Drehzahl geht auf und ab. Achte darauf, wie sich die Anzeige Rolle bei jeder Umdrehung ändert, während sie langsam sinkt. Probiere Zentriert, um das Taumeln zu stoppen, dann Mehr, um es zu vergrößern."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Gabel, die Stange, die Feder und der Pfosten und Arm, die sie halten, sind erfunden; Brown sagt nur, dass eine Feder oder ein Gewicht die Rolle nach unten drückt. Brown sagt, die Rolle ändere auch die Richtung. Ist der Kegel nur wenig außermittig, wie er ihn zeichnet, dreht sich die Rolle nie rückwärts; was hin und her geht, ist die Rolle selbst, die steigt und fällt, wobei jedes Fallen länger ist als jedes Steigen. Nähert sich die Rolle dem kleinen Ende, beginnt das Modell den Lauf von vorn.",
  values: {},
  text: "Die erste dieser Figuren ist eine Stirnansicht und die zweite eine Seitenansicht einer Anordnung von Getriebeteilen, um eine Reihe von Änderungen der Geschwindigkeit und der Richtung zu erhalten. D ist eine Schraube, auf der der Kegel B außermittig sitzt, und C ist eine Reibrolle, die durch eine Feder oder ein Gewicht gegen den Kegel gedrückt wird. Die stetige Drehbewegung der Schraube D, die den außermittigen Kegel trägt, mit gleichförmiger Geschwindigkeit gibt der Rolle C eine Reihe von Änderungen der Geschwindigkeit und der Richtung. Man versteht, dass die Rolle bei jeder Umdrehung des Kegels gegen eine andere Stelle des Kegels drücken und auf ihm eine Spirale von derselben Steigung wie die Schraube D beschreiben würde. Die Rolle C erhielte eine Hin-und-her-Bewegung, wobei die Bewegung in der einen Richtung kürzer wäre als in der anderen."
});
