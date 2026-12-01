M507.tr(495, {
  title: "Entwistles Getriebe",
  lede: "Drei gleich große Kegelräder lassen eine Trommel doppelt so schnell drehen wie die Welle, die sie antreibt. Ein Rad steht fest und dreht sich nie. Ein zweites Rad wird von der Welle um das erste herumgetragen und rollt dabei auf ihm ab.",
  alt: "Eine waagerechte Welle in zwei Lagern auf einem Sockel, mit einem Handrad am rechten Ende. Ein Kegelrad rechts ist am Ständer befestigt. Ein zweites Kegelrad sitzt auf einem Stift an einem Block in der Mitte der Welle. Ein drittes Kegelrad links, mit einer Trommel dahinter, dreht sich lose auf der Welle.",
  parts: {
    shaft: { name: "Welle", note: "Wird vom Handrad gedreht. Ein Block in ihrer Mitte hält einen Stift, und der Stift trägt ein Zahnrad mit der Welle herum." },
    fixed: { name: "Festes Zahnrad", note: "Am Ständer festgeschraubt. Es dreht sich nie. Die Welle läuft frei durch es hindurch." },
    carried: { name: "Mitgetragenes Zahnrad", note: "Dreht sich auf dem Stift. Die Welle trägt es herum, und das feste Zahnrad lässt es gleichzeitig auf seinem Stift rotieren." },
    drum: { name: "Trommelzahnrad", note: "Dreht sich lose auf der Welle, mit einer Trommel auf der Rückseite. Achte auf den roten Streifen an der Trommel, um ihre Umdrehungen zu zählen." }
  },
  controls: { drive: { label: "Von Hand drehen", options: { shaft: "Die Welle", drum: "Die Trommel" } } },
  readouts: { s: "Welle", d: "Trommel" },
  how: [
    "Dreh das Handrad. Die Welle trägt das mittlere Zahnrad im Kreis herum. Dieses Rad berührt das feste Zahnrad, das sich nicht drehen kann, also muss das mittlere Rad auf ihm abrollen und sich auf seinem eigenen Stift drehen.",
    "Das Trommelzahnrad berührt die andere Seite des mittleren Rads. Es bekommt eine Umdrehung, weil es mit der Welle herumgetragen wird. Eine weitere Umdrehung bekommt es durch die Drehung des mittleren Rads. Beide addieren sich, also macht die Trommel zwei Umdrehungen für jede Umdrehung der Welle.",
    "Es funktioniert auch rückwärts. Dreh stattdessen die Trommel, und die Welle läuft mit halber Geschwindigkeit der Trommel um, aber mit doppelter Kraft. Probiere Die Welle aus, dann Die Trommel, und vergleiche die Anzeigen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt es in der Mitte durchgeschnitten; hier sind die Zahnräder ganz. Der Sockel, die Form der beiden Lager, der Streifen am Handrad und die Zähnezahl sind erfunden.",
  values: {},
  text: "Entwistles patentiertes Getriebe. Das Kegelrad A ist fest. B, das mit A kämmt, ist so angebracht, dass es sich auf dem Bolzen E dreht, der an der Welle D befestigt ist, und es kämmt auch mit dem Kegelrad C, das lose auf der Welle D sitzt. Wird die Welle D in Drehung versetzt, umläuft das Zahnrad E das Rad A und dreht sich auch um seine eigene Achse und wirkt so auf C auf zweierlei Weise, nämlich durch seine Drehung um die eigene Achse und durch seinen Umlauf um A. Bei drei gleich großen Zahnrädern macht das Rad C zwei Umdrehungen für jede einzelne der Welle D. Diese Umdrehungsgeschwindigkeit kann jedoch durch Änderung der Größenverhältnisse der Zahnräder verändert werden. C ist mit einer angebrachten Trommel C' dargestellt. Dieses Getriebe kann für Steuervorrichtungen, zum Antrieb von Schiffsschrauben usw. verwendet werden. Durch Aufbringen der Kraft auf C kann die Wirkung umgekehrt und eine langsame Bewegung von D erhalten werden."
});
