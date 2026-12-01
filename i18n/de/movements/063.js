M507.tr(63, {
  title: "Springendes Zählrad",
  lede: "Eine Scheibe dreht sich langsam und gleichmäßig, aber das Sternrad daneben steht still und springt dann. Jeder Sprung bringt es genau um eine Spitze weiter. So lassen sich Umdrehungen leicht zählen, deshalb nutzen Zähler und Messgeräte diese Bauart.",
  alt: "Ein langer Hebel, der Fallhebel, wird an seinem linken Ende von einer Blattfeder gehalten. Eine große Schraube am Fallhebel trägt eine Sperrklinke, deren Spitze in einer Lücke eines zwölfzackigen Sternrads sitzt. Der spitze Fuß des Fallhebels ruht auf einem Stift einer Scheibe rechts.",
  parts: {
    disc: { name: "Scheibe mit Stiften", note: "Sie dreht sich gleichmäßig. Jeder Stift hebt den Fuß des Fallhebels an und rutscht dann unter ihm weg." },
    star: { name: "Sternrad", note: "Das Zählrad. Es bewegt sich nur, wenn die Sperrklinke es schiebt. Achte auf die rote Markierung, um die Sprünge zu zählen." },
    pawl: { name: "Sperrklinke", note: "Ein Finger, der das Sternrad schiebt, eine Sperrklinke. Sie hängt an der Schraube des Fallhebels. Ihr runder Bauch hängt über der Scheibe, die Stifte heben sie also auch an." },
    drop: { name: "Fallhebel", note: "Ein Hebel, den die Blattfeder an seinem linken Ende hält. Die Stifte heben seinen spitzen Fuß an. Er trägt die Schraube, an der die Sperrklinke hängt, und einen kleinen Stift, der auf den Arm der Sperrklinke fällt." },
    spring: { name: "Feder", note: "Ein flacher Streifen aus federndem Stahl. Sie biegt sich, wenn der Fallhebel angehoben wird, und wirft ihn dann wieder nach unten." }
  },
  controls: { pins: { label: "Stifte auf der Scheibe", options: { "1": "1 Stift", "2": "2 Stifte", "3": "3 Stifte" } } },
  speed: { label: "Drehzahl der Scheibe", unit: " U/min" },
  readouts: { disc: "Scheibe", star: "Sternrad" },
  how: [
    "Die Scheibe dreht sich die ganze Zeit. Ein Stift kommt unter den gelben Fallhebel und den runden Bauch der roten Sperrklinke und hebt beide langsam an. Die Blattfeder links biegt sich. Die Spitze der Sperrklinke steigt aus ihrer Lücke heraus.",
    "Der Stift rutscht zuerst unter dem Bauch der Sperrklinke weg. Die Sperrklinke fällt, und ihre Spitze fällt in die nächste Lücke des Sterns. Einen Moment später rutscht der Stift unter dem Fuß des Fallhebels weg. Die Feder wirft den Fallhebel sehr schnell nach unten. Die Spitze der Sperrklinke steckt in ihrer Lücke fest, also schiebt sie das Sternrad um eine Spitze weiter. Der kleine Stift am Fallhebel fällt auf den Arm der Sperrklinke und hält die Spitze tief in der Lücke. Dann wartet das Sternrad still, bis der nächste Stift kommt.",
    "Wie langsam sich die Scheibe auch dreht, jeder Sprung ist gleich schnell, die Zählung ist also leicht abzulesen. Probiere 1 Stift aus, dann 3. Zähle, um wie viele Spitzen sich das Sternrad bei jeder Umdrehung der Scheibe weiterbewegt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown sagt, der Fallhebel und die Sperrklinke würden links von einer Feder getragen, deshalb schwingt hier der ganze Fallhebel an dieser Feder. Die große Schraube sitzt auf dem Fallhebel und ist das Gelenk der Sperrklinke. Wäre die Schraube an der Platte befestigt, könnte die Sperrklinke nie die nächste Lücke erreichen. Brown zeichnet die Sperrklinke flach neben dem Sternrad. Hier sitzt sie knapp vor dem Sternrad, und nur ihre Spitze reicht nach hinten in die Lücken. So kann ihr Bauch über die Spitzen des Sterns hinweggehen, wenn die Sperrklinke fällt. Die Platte, der Block, der die Feder hält, und alle Größen sind erfunden.",
  values: { " turns": " Umdrehungen", " point": " Spitze", " points": " Spitzen" },
  text: "Springende oder aussetzende Drehbewegung, verwendet für Zähler und Umdrehungszähler. Der Fallhebel und die daran befestigte Sperrklinke, links von einer Feder getragen, werden von Stiften in der Scheibe rechts angehoben. Die Stifte lösen sich zuerst von der Sperrklinke, die in den nächsten Zwischenraum des Sternrades fällt. Wenn der Stift den Fallhebel verlässt, wirft die Feder den Fallhebel plötzlich nach unten, der darauf befindliche Stift trifft die Sperrklinke, die durch ihre Wirkung auf das Sternrad diesem rasch einen Teil einer Umdrehung erteilt. Dies wiederholt sich bei jedem vorbeikommenden Stift."
});
