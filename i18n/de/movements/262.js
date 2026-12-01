M507.tr(262, {
  title: "Exzentrischer Kegel und Rolle, Stirnansicht",
  lede: "Ein Kegel sitzt außermittig auf einer Schraube, und eine kleine Rolle wird gegen ihn gedrückt. Dreht sich die Schraube, wird die Rolle bei jeder Umdrehung einmal schneller und langsamer. Die Schraube kriecht außerdem weiter, sodass die Rolle am Kegel hinunterwandert und immer langsamer dreht.",
  alt: "Von der Stirnseite gesehen: eine große runde Kegelfläche mit einer kleineren runden Nabe weit unten darauf, wo die Schraube durchgeht. Eine kleine Rolle sitzt oben auf dem Kegel, gehalten von einer Gabel an einer gefederten Stange von einem festen Arm. Dahinter die Mutter auf ihrem Sockel.",
  parts: {
    screw: { name: "Schraubenwelle", note: "Dreht sich mit gleichmäßiger Drehzahl. Ihr Gewinde läuft durch eine feste Mutter, sodass jede Umdrehung sie auch ein Stück weiterbewegt." },
    cone: { name: "Kegel", note: "Auf der Schraube befestigt, aber außermittig, sodass er beim Drehen taumelt. Die dunkle Linie ist der Weg, den die Rolle auf ihm schon gelaufen ist." },
    roller: { name: "Rolle", note: "Auf den Kegel gedrückt und von ihm gedreht. Achte auf den dunklen Streifen auf ihrer Fläche, um zu sehen, wann sie schneller und langsamer wird." },
    holder: { name: "Rollenhalter und Feder", note: "Eine Gabel, die die Achse der Rolle trägt. Ihre Stange gleitet in einer Führung auf und ab, und die Feder drückt sie nach unten." },
    nut: { name: "Mutter", note: "Bleibt in Ruhe. Die Schraube windet sich durch sie, wodurch sich Welle und Kegel weiterbewegen." }
  },
  controls: { e: { label: "Kegel außermittig um", presets: { 0: "Zentriert", 9: "Wie gezeichnet", 14: "Mehr" } } },
  readouts: { roll: "Rolle", h: "Höhe", mv: "Kegel bewegt" },
  viewLabels: { "3d": "Stirn", front: "Seite", side: "3D" },
  how: [
    "Von der Stirnseite gesehen wirkt der Kegel wie ein großer Kreis, und die Schraube geht unterhalb der Mitte hindurch. Beim Drehen schwingt die Seite unter der Rolle weiter hinaus und kommt dann wieder herein. Die Rolle steigt und fällt mit ihr.",
    "Die Rolle wird von der Fläche gedreht, die sie berührt. Liegt die ferne Seite des Kegels unter ihr, ist diese Fläche weit von der Schraube entfernt und bewegt sich schnell, also dreht sich die Rolle schnell. Eine halbe Umdrehung später liegt die nahe Seite unter ihr, und die Rolle dreht langsam. Das Gewinde der Schraube läuft durch eine feste Mutter, also wandert der Kegel bei jeder Umdrehung auch ein Stück weiter. Die Rolle landet auf einem dünneren Teil und dreht insgesamt langsamer.",
    "Achte darauf, wie die Anzeigen Rolle und Höhe bei jeder Umdrehung zusammen steigen und fallen. Jedes Fallen ist ein wenig größer als jedes Steigen, weil der Kegel unter der Rolle dünner wird. Probiere Zentriert, dann dreht sich die Rolle mit gleichmäßiger Drehzahl, die nur ganz sanft abnimmt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Gabel, die Stange, die Feder und der Pfosten und Arm, die sie halten, sind erfunden; Brown sagt nur, dass eine Feder oder ein Gewicht die Rolle nach unten drückt. Brown sagt, die Rolle ändere auch die Richtung. Ist der Kegel nur wenig außermittig, wie er ihn zeichnet, dreht sich die Rolle nie rückwärts; was hin und her geht, ist die Rolle selbst, die steigt und fällt, wobei jedes Fallen länger ist als jedes Steigen. Nähert sich die Rolle dem kleinen Ende, beginnt das Modell den Lauf von vorn.",
  values: {},
  text: "Die erste dieser Figuren ist eine Stirnansicht und die zweite eine Seitenansicht einer Anordnung von Getriebeteilen, um eine Reihe von Änderungen der Geschwindigkeit und der Richtung zu erhalten. D ist eine Schraube, auf der der Kegel B außermittig sitzt, und C ist eine Reibrolle, die durch eine Feder oder ein Gewicht gegen den Kegel gedrückt wird. Die stetige Drehbewegung der Schraube D, die den außermittigen Kegel trägt, mit gleichförmiger Geschwindigkeit gibt der Rolle C eine Reihe von Änderungen der Geschwindigkeit und der Richtung. Man versteht, dass die Rolle bei jeder Umdrehung des Kegels gegen eine andere Stelle des Kegels drücken und auf ihm eine Spirale von derselben Steigung wie die Schraube D beschreiben würde. Die Rolle C erhielte eine Hin-und-her-Bewegung, wobei die Bewegung in der einen Richtung kürzer wäre als in der anderen."
});
