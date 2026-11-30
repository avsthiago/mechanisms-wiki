M507.tr(355, {
  title: "Kreisel",
  lede: "Eine schwere Scheibe dreht sich in einem Ring. Eine Seite des Rings ruht oben auf einem Pfosten, und nichts hält die andere Seite. Solange sich die Scheibe schnell dreht, fällt der Ring nicht herunter. Er wandert stattdessen langsam um den Pfosten.",
  alt: "Ein senkrechter Pfosten auf einem runden Fuß. Ein waagerechter Ring ruht mit einem gebogenen Zapfen oben auf dem Pfosten und ragt zu einer Seite hinaus. Im Ring steht eine schwere Scheibe hochkant auf einer Spindel, die quer durch den Ring läuft.",
  parts: {
    ring: { name: "Ring und Zapfen", note: "Hält die beiden Enden der Spindel. Sein gebogener Zapfen ruht auf der Spitze des Pfostens und kann in jede Richtung kippen oder sich drehen." },
    disc: { name: "Scheibe", note: "Ein schweres Rad, das sich auf seiner Spindel dreht. Achte auf den roten Streifen, um zu sehen, ob sie sich dreht. Sie ist viel langsamer gezeichnet, als sie sich wirklich dreht." },
    post: { name: "Pfosten", note: "Steht still. Nur seine Spitze berührt den Zapfen, sodass er den Ring an einer Seite hält und sonst nirgends." }
  },
  controls: { spin: { label: "Scheibe", options: { fast: "Schnell", slow: "Langsam", stop: "Angehalten" } } },
  readouts: { d: "Scheibe", p: "Um den Pfosten", t: "Durchhang" },
  how: [
    "Sieh dir den Ring an. Er wird nur an einer Seite gehalten, dort, wo sein Zapfen auf dem Pfosten sitzt. Man würde erwarten, dass die andere Seite fällt. Solange sich die Scheibe schnell dreht, bleibt er waagerecht und wandert um den Pfosten.",
    "Das Gewicht zieht den Ring weiter nach unten. Aber eine sich drehende Scheibe kippt nicht in die Richtung, in die sie gedrückt wird. Sie dreht sich seitlich zum Druck weg. Also schickt der Zug des Gewichts den Ring um den Pfosten und nicht nach unten. Eine schnelle Scheibe braucht nur ein langsames Wandern, um sich oben zu halten.",
    "Probiere Langsam aus. Die Scheibe hat weniger Drall, also nickt der Ring, sackt durch und muss schneller um den Pfosten laufen. Probiere dann Angehalten aus. Nun hält ihn nichts mehr, und er fällt und hängt am Pfosten."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Pfosten ist höher gezeichnet als bei Brown, damit der Ring Platz zum Hängen hat, und der Block unter dem Fuß wurde aus demselben Grund hinzugefügt. Die Maße und die beiden Drehzahlen sind erfunden. Jedes Mal, wenn du ein Tempo wählst, wird der Ring wieder aus der Waagerechten losgelassen. Die Bewegung wird allein aus dem Gewicht und dem Drall der Scheibe berechnet. Das Gewicht des Rings ist weggelassen. Ein wenig Reibung am Zapfen lässt das Nicken abklingen. Die Scheibe wird hier nie langsamer, eine echte würde es aber. Die Scheibe ist 60-mal langsamer gezeichnet, als sie sich wirklich dreht.",
  text: "Der Kreisel oder das Rotaskop, ein Instrument, das die Neigung rotierender Körper zeigt, ihre Rotationsebene beizubehalten. Die Spindel der Metallscheibe C ist so eingepasst, dass sie sich leicht in Lagern im Ring A dreht. Wird die Scheibe auf ihrer Achse in schnelle Drehung versetzt und der Zapfen F an einer Seite des Rings A auf das Lager oben in der Säule G gesetzt, scheinen Scheibe und Ring gegen die Schwerkraft gleichgültig zu sein und beginnen, statt zu fallen, sich um die senkrechte Achse zu drehen."
});
