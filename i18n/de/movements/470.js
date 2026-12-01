M507.tr(470, {
  title: "Dampfhammer",
  lede: "Ein schwerer Hammer hängt an einem Kolben in einem Dampfzylinder. Dampf, der unter den Kolben gelassen wird, hebt den Hammer. Wird der Dampf abgelassen, fällt der Hammer auf das heiße Eisen und plättet es.",
  alt: "Ein hohes Eisengestell auf zwei gebogenen Beinen, mit einem Dampfzylinder oben. Eine Stange führt vom Zylinder zu einem schweren Hammerblock über einem Amboss. Ein Dampfrohr kommt von links, und eine lange Stange rechts läuft zu einem Handhebel hinab.",
  parts: {
    cyl: { name: "Zylinder", note: "Oben auf dem Gestell befestigt. Er ist durchsichtig gezeichnet, damit du den Kolben darin siehst." },
    ham: { name: "Kolben und Hammer", note: "Kolben, Stange und Hammerblock sind ein Stück. Dampf hebt es, und sein eigenes Gewicht bringt es herunter." },
    valve: { name: "Schieber", note: "Ein kleiner Block im Dampfkasten vorn am Zylinder. Oben lässt er Dampf unter den Kolben. Unten lässt er den Dampf ab. Achte darauf, wie er sich kurz vor jedem Heben und jedem Fallen bewegt." },
    gear: { name: "Schieberstangen und Griff", note: "Der Griff unten rechts bewegt den Schieber über die langen Stangen. Der Arbeiter bewegt ihn im richtigen Moment." },
    work: { name: "Heißes Eisen", note: "Das Stück, das geschmiedet wird. Jeder Schlag macht es etwas dünner und breiter." }
  },
  controls: { lift: { label: "Hub, bevor der Dampf abgelassen wird", presets: { "30": "Leichter Schlag", "55": "Mittel", "85": "Voller Schlag" } } },
  readouts: { st: "Dampf", bl: "Letzter Schlag", wk: "Eisen" },
  closed: "Zylinder",
  how: [
    "Achte auf den roten Schieber vorn am Zylinder. Bewegt er sich nach oben, strömt Dampf unter den Kolben. Der Dampf drückt stärker, als der Hammer wiegt, also steigt der Hammer.",
    "Dann bewegt sich der Schieber nach unten, und der Dampf entweicht. Nichts hält den Hammer jetzt oben, er fällt also frei, immer schneller, wie ein fallender Stein. Er trifft das Eisen mit der ganzen Geschwindigkeit, die er beim Fallen gewonnen hat.",
    "Probiere einen leichten Schlag aus, dann einen vollen. Ein höherer Hub gibt einen schnelleren Fall und einen härteren Schlag. Sieh, um wie viel dünner das Eisen jedes Mal wird. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Zylinder ist durchsichtig gezeichnet, und der Dampfkasten ist als einfacher Kasten mit einem gleitenden Block darin gezeigt. Bei einem echten Hammer bewegt ein Arbeiter den Griff; hier bewegt ihn das Modell, wenn der Hammer aufschlägt und wenn er die gewählte Höhe erreicht. Die Stangen zum Griff, der Amboss, das heiße Eisen und alle Größen und Drücke sind erfunden. Die blauen Punkte zeigen den Dampf: dunkel, wenn er frisch ist, hell, wenn er abzieht.",
  values: { "Coming in": "Strömt ein", "Going out": "Strömt aus", " m/s": " m/s", "None yet": "Noch keiner", " cm": " cm" },
  text: "Dampfhammer. Der Zylinder ist oben befestigt, und der Hammer ist am unteren Ende der Kolbenstange angebracht. Der Dampf, der abwechselnd unter den Kolben eingelassen und wieder entweichen gelassen wird, hebt den Hammer und lässt ihn fallen."
});
