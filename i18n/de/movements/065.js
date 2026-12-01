M507.tr(65, {
  title: "Mitnehmer und Stifte mit Sperrhebel",
  lede: "Ein Rad, das sich ständig dreht, bewegt ein zweites Rad bei jeder Umdrehung um einen kleinen Schritt weiter. Zwischen den Schritten ist das zweite Rad gesperrt, es kann also nicht abdriften. Zähler und Maschinen, die Werkstücke schrittweise vorschieben, nutzen das.",
  alt: "Zwei Scheiben nebeneinander auf einer aufrechten Platte. Die linke Scheibe trägt einen Arm, der über die Fläche der rechten Scheibe streicht, die einen Kranz kurzer Stifte hat. Darunter hat ein Hebel auf einem Stift an einem Ende einen spitzen Zahn zwischen zwei Stiften und liegt am anderen Ende am Rand der linken Scheibe an.",
  parts: {
    drive: { name: "Antriebsscheibe", note: "Sie dreht sich ständig. Eine Kerbe in ihrem Rand lässt den Sperrhebel sich bewegen, aber nur, solange der Arm schiebt." },
    studs: { name: "Stiftrad", note: "Eine Scheibe mit kurzen Stiften, die aus ihrer Fläche ragen. Es bewegt sich immer um einen Stift. Achte auf den roten Stift." },
    tappet: { name: "Mitnehmerarm", note: "An der Antriebsscheibe befestigt, reicht er über das Stiftrad. Einmal pro Umdrehung fasst er einen Stift und schiebt ihn weiter. Ein solcher Arm heißt Mitnehmer." },
    lever: { name: "Sperrhebel", note: "Er wippt auf einem festen Stift. Sein Zahn sitzt zwischen zwei Stiften und sperrt das Stiftrad. Der Rand der Antriebsscheibe hält ihn dort." }
  },
  controls: { n: { label: "Stifte auf dem Rad" } },
  readouts: { t: "Antrieb", s: "Stiftrad" },
  how: [
    "Die Antriebsscheibe dreht sich ständig. Einmal pro Umdrehung streicht ihr Arm über das Stiftrad, fasst einen Stift und schiebt ihn nach unten. Das bringt das Stiftrad um genau einen Stift weiter. Dann schwingt der Arm frei, und das Stiftrad bleibt stehen.",
    "Während das Stiftrad wartet, sitzt der Zahn des Sperrhebels zwischen zwei Stiften. Der Hebel kann nicht kippen, weil sein anderes Ende gegen den Rand der Antriebsscheibe gedrückt wird. Genau wenn der Arm zu schieben beginnt, erreicht eine Kerbe im Rand den Hebel. Ein Stift drückt den Zahn nach unten, und das andere Ende des Hebels steigt in die Kerbe. Wenn die Kerbe weiterwandert, drückt ihre schräge Seite dieses Ende wieder nach unten, und der Zahn kommt vor dem nächsten Stift wieder nach oben.",
    "Das Stiftrad braucht also so viele Umdrehungen des Antriebs für einen vollen Umlauf, wie es Stifte hat. Probiere 8 Stifte aus, dann 12, und zähle die Umdrehungen für einen Umlauf des roten Stifts."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown gibt keine Größen an, deshalb sind die Größen der Scheiben, des Arms, der Kerbe und des Hebels, die Form des Zahns und die aufrechte Platte, die alles hält, erfunden. Die Wahl von 8 oder 12 Stiften wurde hinzugefügt, um zu zeigen, was sie ändert.",
  values: { " turn": " Umdrehung", " turns": " Umdrehungen", " stud": " Stift", " studs": " Stifte" },
  text: "Die linke Scheibe oder das linke Rad C ist das Antriebsrad, auf dem der Mitnehmer A befestigt ist. Die andere Scheibe oder das andere Rad D hat eine Reihe gleichmäßig verteilter Stifte, die aus seiner Fläche ragen. Jede Umdrehung des Mitnehmers, der auf einen der Stifte im Rad D einwirkt, bewirkt, dass sich dieses Rad um die Strecke eines Stiftes weiterbewegt. Damit dies nicht überschritten wird, ist ein hebelartiger Anschlag auf einem festen Mittelpunkt angeordnet. Dieser Anschlag arbeitet in einer Kerbe im Rad C, und in dem Augenblick, in dem der Mitnehmer A auf einen Stift trifft, steht diese Kerbe dem Hebel gegenüber. Wenn sich das Rad D dreht, wird das Ende zwischen den Stiften hinausgedrängt, und das andere Ende tritt in die Kerbe ein; sobald aber der Mitnehmer den Stift verlässt, wird der Hebel wieder vor den nächsten Stift gedrückt und dort vom Umfang von C gehalten, der auf sein anderes Ende drückt."
});
