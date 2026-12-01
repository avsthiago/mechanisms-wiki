M507.tr(159, {
  title: "Tretschemel, Schnur und Rolle",
  lede: "Ein Fußbrett, der Tretschemel, wird nach unten gedrückt. Eine Schnur zieht an einem Stift auf einer großen Scheibe und dreht sie. Eine Schnur kann nur ziehen, also trägt das Gewicht der Scheibe sie weiter, während der Tretschemel wieder hochkommt.",
  alt: "Links steht eine große Scheibe mit einem Stift nahe dem Rand auf einem Ständer. Eine Schnur läuft vom Stift nach oben über ein kleines Rad und dann gerade nach unten zu einem langen Tretschemel, der rechts an einem Ständer angelenkt ist.",
  parts: {
    treadle: { name: "Tretschemel", note: "Ein langes Brett, das an seinem rechten Ende angelenkt ist. Ein Fuß drückt das freie Ende nach unten. Die Schnur ist nahe der Mitte angebunden." },
    cord: { name: "Schnur", note: "Eine Schnur, am Tretschemel und am Stift festgebunden. Sie kann ziehen, aber nicht schieben. Achte darauf, wie die rote Markierung an ihr entlangrutscht." },
    wheel: { name: "Kleines Rad", note: "Es lenkt den Weg der Schnur von auf und ab zu entlang der Scheibe um. Es dreht sich mit der Schnur mit, also reibt die Schnur nicht." },
    disc: { name: "Scheibe", note: "Das große Rad, das gedreht wird. Sein Gewicht hält es in Gang, während die Schnur nicht zieht." },
    peg: { name: "Kurbelzapfen", note: "Ein kurzer Stift auf der Scheibe, an dem die Schnur festgebunden ist. Achte darauf, wie er im Kreis herumwandert." }
  },
  controls: { pin: { label: "Abstand des Kurbelzapfens von der Mitte", unit: "% des Radius", presets: { 20: "Nah an der Nabe", 35: "Mittel", 50: "Nah am Rand" } } },
  speed: { label: "Drehzahl der Scheibe", unit: " U/min" },
  readouts: { drop: "Tretschemel", cord: "Schnur" },
  how: [
    "Drück den Tretschemel nach unten. Das Stück Schnur zwischen dem Tretschemel und dem kleinen Rad wird länger. So wird die Schnur auf der anderen Seite hereingezogen und zieht den Stift nach oben und herum. Die rote Markierung rutscht an der Schnur entlang, während sie sich bewegt.",
    "Eine Schnur kann ziehen, aber nicht schieben. Sobald der Stift den Punkt nahe dem kleinen Rad hinter sich hat, kann die Schnur nicht mehr ziehen. Das Gewicht der Scheibe hält sie in Drehung. Der Tretschemel steigt, und die Schnur wird schlaff und hängt durch. Wenn der Stift wieder herumkommt, spannt sich die Schnur, und der nächste Hub beginnt.",
    "Probiere den Stift nah an der Nabe aus, dann nah am Rand. Nah am Rand läuft der Stift auf einem größeren Kreis. Der Tretschemel muss dann viel weiter nach unten, um ihn herumzuziehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Ständer, der Sockel und der hohe Pfosten, der das kleine Rad hält, sind erfunden. Der Stift sitzt näher an der Nabe als in der Zeichnung, damit der Tretschemel nicht so tief gehen muss. Die Scheibe dreht sich mit gleichmäßiger Geschwindigkeit, wie es ein schweres Rad tun würde, und der Tretschemel folgt ihr. Die Maße und die Größe des Durchhangs sind erfunden.",
  values: { "Slack": "Schlaff", "Taut": "Gespannt" },
  text: "Eine Abwandlung von 158. Anstelle des Pleuels sind eine Schnur und eine Rolle eingesetzt."
});
