M507.tr(70, {
  title: "Mitnehmer und Stifte mit Sperrkranz",
  lede: "Ein Rad, das sich ständig dreht, bewegt ein zweites Rad bei jeder Umdrehung um einen kleinen Schritt weiter. Zwischen den Schritten sperrt ein Kranz am Antriebsrad das zweite Rad, es kann also nicht abdriften. Zähler nutzen solche Schritte.",
  alt: "Zwei Scheiben auf einer aufrechten Platte. Die rechte Scheibe sitzt vor der linken und überlappt sie. Die rechte Scheibe ist durchsichtig und zeigt auf ihrer Rückseite einen erhabenen Kranz und einen kurzen Arm. Die linke Scheibe hat einen Kranz kurzer Stifte, und ein Stift liegt außen am Kranz an.",
  parts: {
    drive: { name: "Antriebsrad", note: "Es dreht sich ständig. Es ist durchsichtig gezeigt, damit du den Kranz und den Arm auf seiner Rückseite sehen kannst." },
    studs: { name: "Stiftrad", note: "Eine Scheibe mit kurzen Stiften, die aus ihrer Fläche ragen. Es bewegt sich immer um einen Stift. Achte auf den roten Stift." },
    tappet: { name: "Mitnehmerarm", note: "An der Rückseite des Antriebsrades befestigt. Einmal pro Umdrehung fasst er einen Stift und schiebt ihn weiter. Ein solcher Arm heißt Mitnehmer." },
    rim: { name: "Kranz", note: "Ein erhabener Ring auf der Rückseite des Antriebsrades. Ein Stift, der an seiner Außenseite anliegt, kann sich nicht bewegen, das Stiftrad ist also gesperrt. Eine Lücke im Kranz lässt einen Stift durch." }
  },
  controls: { n: { label: "Stifte auf dem Rad" } },
  readouts: { t: "Antrieb", s: "Stiftrad" },
  how: [
    "Das Antriebsrad dreht sich ständig. Einmal pro Umdrehung streicht der Arm auf seiner Rückseite am Stiftrad vorbei. Er fasst einen Stift und schiebt ihn nach unten. Das bringt das Stiftrad um genau einen Stift weiter.",
    "In der übrigen Zeit liegt ein Stift an der Außenseite des Kranzes an. Das Stiftrad kann sich nicht drehen, weil dieser Stift in den Kranz hineingehen müsste. Die Lücke im Kranz liegt genau vor dem Arm. Das Stiftrad ist also nur frei, solange der Arm schiebt. Der Stift geht durch die Lücke hinein und durch dieselbe Lücke wieder heraus.",
    "Das Stiftrad braucht also so viele Umdrehungen des Antriebs für einen vollen Umlauf, wie es Stifte hat. Probiere 8 Stifte aus, dann 12, und sieh zu, wie der Kranz größer oder kleiner wird, damit er passt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown gibt keine Größen an, deshalb sind die Größen der Räder, des Kranzes, der Lücke und des Arms und die aufrechte Platte, die sie hält, erfunden. Das Antriebsrad ist hier durchsichtig, weil Brown den Kranz mit gestrichelten Linien zeichnet. Die Wahl von 8 oder 12 Stiften wurde hinzugefügt, um zu zeigen, was sie ändert.",
  values: { " turn": " Umdrehung", " turns": " Umdrehungen", " stud": " Stift", " studs": " Stifte" },
  text: "Das Antriebsrad C hat einen gestrichelt gezeichneten Kranz, dessen Außenseite den Stiften auf dem anderen Rad A als Auflager und Anschlag dient, wenn der Mitnehmer B nicht mit den Stiften in Berührung ist. Eine Öffnung in diesem Kranz lässt einen Stift hinein und einen anderen hinaus. Der Mitnehmer liegt der Mitte dieser Öffnung gegenüber."
});
