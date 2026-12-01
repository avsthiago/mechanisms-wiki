M507.tr(505, {
  title: "Planetenrad und Hohlrad",
  lede: "Ein kleines Zahnrad auf einem Arm läuft zwischen einem Zahnrad in der Mitte und einem Ring mit Zähnen an der Innenseite. Halte eines von beiden fest und dreh den Arm, und das andere wird schneller als der Arm herumgetrieben.",
  alt: "Ein großer Ring mit Zähnen an der Innenseite. In seiner Mitte sitzt ein Zahnrad, etwa ein Drittel so breit. Ein kleines Zahnrad sitzt dazwischen und kämmt mit beiden. Ein gerader Arm läuft von der Mitte über den Stift des kleinen Zahnrads hinaus an dem Ring vorbei.",
  parts: {
    arm: { name: "Arm", note: "Dreht sich um die Mitte und trägt das kleine Zahnrad auf einem Stift herum. Seine Geschwindigkeit stellt der Geschwindigkeitsregler ein." },
    sun: { name: "Mittelrad", note: "Ein Zahnrad in der Mitte mit Zähnen an der Außenseite. Der dunkle Streifen zeigt, wie es sich dreht." },
    planet: { name: "Kleines Zahnrad", note: "Sitzt auf dem Arm zwischen dem Mittelrad und dem Ring und berührt beide. Es rollt auf dem ab, das festgehalten wird." },
    ring: { name: "Ring", note: "Ein Zahnrad mit seinen Zähnen an der Innenseite. Achte auf die rote Markierung an seinem Rand." }
  },
  controls: { hold: { label: "Festgehalten", options: { ring: "Der Ring", sun: "Das Mittelrad" } } },
  readouts: { a: "Arm", s: "Mittelrad", r: "Ring" },
  speed: { label: "Armgeschwindigkeit" },
  how: [
    "Der Ring wird festgehalten, und der Arm dreht sich. Das kleine Zahnrad rollt an der Innenseite des Rings entlang. Beim Abrollen dreht es sich auf seinem Stift, und seine Zähne drehen das Mittelrad herum.",
    "Das Mittelrad bekommt eine Umdrehung dadurch, dass der Arm das kleine Zahnrad um es herumträgt. Weitere Umdrehungen bekommt es durch die Drehung des kleinen Zahnrads. Der Ring hat viel mehr Zähne als das Mittelrad, also ist dieser zusätzliche Teil groß, und das Mittelrad dreht sich mehrmals bei jeder Umdrehung des Arms.",
    "Halte nun das Mittelrad fest und lass den Ring los. Das kleine Zahnrad rollt auf dem Mittelrad ab und schiebt den Ring. Der Ring ist groß, also dreht er sich nur etwas schneller als der Arm. Probiere Der Ring aus, dann Das Mittelrad, und vergleiche die Anzeigen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur die beiden Zahnräder, das kleine Zahnrad und den Arm. Die Scheibe hinter dem Ring, die ihn auf dem mittleren Stift hält, die Rückplatte, der Sockel, die Größen und die Zähnezahl sind erfunden.",
  values: {},
  text: "Eine weitere einfache Form des Umlaufrädergetriebes, bei der der Arm D ein Ritzel B trägt, das sowohl mit einem Stirnrad A als auch mit einem Hohlrad C kämmt, die beide gleichachsig mit der Achse des Arms sind. Jedes der Räder A, C kann feststehen, und die Umdrehung des Arms und des Ritzels erteilt dem anderen Rad Bewegung."
});
