M507.tr(154, {
  title: "Bolzen, Winkelhebel und Gewicht",
  lede: "Eine Scheibe mit Bolzen dreht sich immer weiter. Jeder Bolzen drückt ein Ende eines Hebels mit einer Ecke, des Winkelhebels, nach unten. Ein Gewicht an einem Seil zieht den Hebel zurück, also steigt und fällt das Gewicht immer wieder.",
  alt: "Links eine runde Scheibe mit Bolzen nahe ihrem Rand. Rechts davon dreht sich ein Winkelhebel auf einem Ständer. Sein unterer Arm berührt die Bolzen. An seinem oberen Arm hängt ein Seil, das über eine Rolle zu einer hängenden Kugel läuft.",
  parts: {
    disc: { name: "Scheibe", note: "Die Scheibe dreht sich auf ihrer Welle. Sie trägt die Bolzen, und du drehst sie von Hand oder mit dem Motor." },
    stud: { name: "Bolzen", note: "Runde Stifte nahe dem Rand der Scheibe. Achte darauf, wie jeder den Hebel erreicht und nach unten drückt." },
    crank: { name: "Winkelhebel", note: "Ein Hebel mit einer Ecke, der Winkelhebel, mit zwei Armen im rechten Winkel. Er dreht sich in seiner Ecke auf einem festen Stift. Die Bolzen drücken den einen Arm, und das Seil zieht den anderen." },
    rope: { name: "Seil", note: "Es verbindet den Hebel mit dem Gewicht und läuft über die Rolle. Die roten Markierungen bewegen sich mit ihm." },
    pulley: { name: "Rolle", note: "Ein Rad, das das Seil von steigend zu hängend umlenkt. Es dreht sich mit dem Seil." },
    weight: { name: "Gewicht", note: "Eine schwere Kugel am Ende des Seils. Sie zieht den Hebel zurück, wenn ein Bolzen loslässt." }
  },
  controls: { n: { label: "Bolzen auf der Scheibe" } },
  readouts: { ang: "Hebeldrehung", lift: "Gewicht gehoben", push: "Stöße" },
  how: [
    "Die Scheibe dreht sich im Uhrzeigersinn. Jeder Bolzen kommt zum unteren Arm des Hebels und drückt ihn nach unten. Der Hebel dreht sich, und sein oberer Arm zieht am Seil. Das Seil läuft über die Rolle und hebt das Gewicht.",
    "Der Bolzen drückt weiter, bis er vom Ende des Arms abrutscht. Dann hält nichts mehr den Hebel. Das Gewicht fällt und zieht den Hebel dahin zurück, wo er angefangen hat. Er stoppt an einem kleinen Stift. Dann kommt der nächste Bolzen und drückt wieder.",
    "Probiere 1 Bolzen aus, dann 2, dann 3. Mit mehr Bolzen wird das Gewicht öfter gehoben. Achte darauf, wie die Anzeige die Stöße zählt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Welle, der Ständer für die Scheibe, der Pfosten für den Hebel, der Pfosten für die Rolle, der Sockel und der kleine Anschlagstift, der den Hebel oben hält, sind erfunden. Brown sagt nicht, wie weit sich der Hebel dreht. Hier dreht er sich so weit, wie ihn jeder Bolzen schiebt. Das Gewicht fällt frei, also wird es vor dem Stoppen nicht langsamer.",
  values: {},
  text: "Kreisbewegung wird in hin- und hergehende geradlinige Bewegung umgewandelt, durch die Wirkung der Bolzen auf der sich drehenden Scheibe auf das eine Ende des Winkelhebels, an dessen anderem Ende eine Schnur mit einem Gewicht befestigt ist, die über eine Rolle läuft."
});
