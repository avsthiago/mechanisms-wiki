M507.tr(359, {
  title: "Pumpbohrer",
  lede: "Eine schwere Scheibe dreht sich auf einem Stab, und der Stab trägt einen Bohrer. Drück einen Balken nach unten, und die Schnüre wickeln sich ab, was den Stab dreht. Die Scheibe dreht sich weiter und wickelt die Schnüre in der anderen Richtung wieder auf, wodurch der Balken steigt.",
  alt: "Eine senkrechte Spindel mit einem Bohrer an ihrem unteren Ende und einer schweren, runden Scheibe nahe dem Boden. Ein Querbalken gleitet auf der Spindel. Zwei Schnüre laufen von den Enden des Balkens nach oben zum oberen Ende der Spindel und wickeln sich darum.",
  parts: {
    bar: { name: "Querbalken", note: "Ein Balken mit einem Loch, lose auf der Spindel. Du drückst ihn mit der Hand nach unten. Die Schnüre sind an seinen beiden Enden festgebunden." },
    cords: { name: "Schnüre", note: "Zwei Schnüre von den Enden des Balkens zum oberen Ende der Spindel. Sie wickeln sich um die Spindel, erst in die eine Richtung und dann in die andere." },
    spindle: { name: "Spindel und Bohrer", note: "Der Stab, der sich dreht. Der Bohrer ist an seinem unteren Ende befestigt." },
    disc: { name: "Schwere Scheibe", note: "Fest auf der Spindel. Wenn sie sich einmal dreht, ist sie schwer zu stoppen, deshalb hält sie die Spindel in Drehung. Achte auf den roten Streifen darauf." }
  },
  controls: { m: { label: "Gewicht der Scheibe", options: { 150: "Leicht", 400: "Mittel", 900: "Schwer" } } },
  readouts: { w: "Spindel", y: "Balken", t: "Schnur aufgewickelt" },
  speed: { label: "Druck auf den Balken" },
  how: [
    "Schau auf die Schnüre. Sie sind um das obere Ende der Spindel gewickelt und an den Enden des Balkens festgebunden. Wenn der Balken nach unten geht, werden die Schnüre herausgezogen und wickeln sich ab. Das Abziehen einer Schnur lässt die Spindel sich drehen.",
    "Der Balken erreicht den tiefsten Punkt, aber die schwere Scheibe dreht sich noch. Sie wickelt die Schnüre wieder auf, diesmal in der anderen Richtung. Das hebt den Balken wieder nach oben. Dann drückst du wieder nach unten, und die Spindel dreht sich erst in die eine Richtung, dann in die andere, ohne anzuhalten.",
    "Probiere die leichte Scheibe aus, dann die schwere. Eine schwere Scheibe läuft länger und dreht gleichmäßiger. Dreh den Druck hoch oder runter und achte darauf, wie schnell sich die Spindel dreht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Hand ist nicht gezeichnet: Das Modell drückt den Balken für dich nach unten, solange er sich nach unten bewegt. Die Längen, das Gewicht der Scheibe und die Reibung sind erfunden. Ein Anschlag lässt den Balken nur bis zu einer bestimmten Höhe steigen.",
  values: { " turns": " Umdrehungen" },
  text: "Primitives Bohrgerät. Einmal in Bewegung gesetzt, wird es von Hand in Gang gehalten, indem der Querbalken, an dem die Bänder befestigt sind, abwechselnd niedergedrückt und entlastet wird, wodurch sich die Bänder abwechselnd in entgegengesetzten Richtungen auf die Spindel wickeln, während die schwere Scheibe oder das Schwungrad der Bohrspindel in ihrer Drehbewegung einen gleichmäßigen Schwung gibt."
});
