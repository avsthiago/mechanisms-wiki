M507.tr(427, {
  title: "Rotationsmaschine mit exzentrischer Welle",
  lede: "Bei dieser Dampfmaschine liegt die Welle nicht in der Mitte des Zylinders. Ihre Nabe berührt oben die Wand und lässt unten einen weiten Spalt. Zwei Kolben reichen über den Spalt, und der Dampf schiebt sie herum.",
  alt: "Ein runder Zylinder auf einem Fuß mit zwei Rohren oben, ohne vorderen Deckel gezeichnet. Eine blaue Nabe sitzt hoch darin und berührt oben die Wand. Zwei orange Stäbe laufen von einem Zapfen in der Mitte des Zylinders durch runde gelbe Stäbe in der Nabe hinaus zur Wand.",
  parts: {
    case: { name: "Zylinder", note: "Das runde Gehäuse mit zwei Rohren oben. Es steht still. Der vordere Deckel fehlt, damit du hineinsehen kannst." },
    hub: { name: "Nabe", note: "Eine hohle Trommel, fest auf der Welle. Achte auf ihren roten Streifen. Sie sitzt höher als die Mitte des Zylinders und berührt die Wand nur oben." },
    vane: { name: "Kolben", note: "Zwei flache Stäbe, jeder auf einem Ring um einen Zapfen in der Mitte des Zylinders gehalten. Sie zeigen immer gerade aus dieser Mitte hinaus, sodass ihre Spitzen immer die Wand erreichen." },
    pack: { name: "Rollende Dichtungen", note: "Zwei runde Stäbe in der Nabe. Jeder Kolben gleitet durch einen. Der runde Stab dreht sich ein wenig, damit der Kolben kippen kann, während sich die Nabe dreht." }
  },
  controls: { steam: { label: "Dampf kommt herein durch das", options: { left: "Linke Rohr", right: "Rechte Rohr" } } },
  readouts: { rpm: "Welle", out: "Kolben draußen" },
  closed: "Zylinder",
  how: [
    "Schau auf die blaue Nabe. Ihre Welle sitzt über der Mitte des Zylinders. Darum berührt die Nabe oben die Wand, zwischen den beiden Rohren, und lässt unten rundherum einen weiten Spalt.",
    "Die orangen Kolben sind nicht an der Nabe befestigt. Jeder wird auf einem Ring um einen Zapfen genau in der Mitte des Zylinders gehalten. So berührt seine Spitze die Wand rundherum. Die Nabe nimmt die Kolben beim Drehen mit. Dabei gleiten sie durch die runden gelben Stäbe ein und aus.",
    "Der Dampf kommt durch ein Rohr herein und schiebt einen Kolben durch den weiten Spalt zum anderen Rohr. Dunkelblaue Punkte sind frischer Dampf, helle Punkte verbrauchter Dampf. Punkte, die zwischen den beiden Kolben eingeschlossen sind, breiten sich aus und werden blasser, während ihr Raum wächst. Achte darauf, wie weit ein Kolben aus der Nabe ragt. Tausche dann die Rohre. Wähle Geschlossen, um die Maschine so zu sehen, wie sie von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der vordere Deckel fehlt, und der Dampf ist als kleine blaue Kugeln gezeichnet, damit man ihn sich bewegen sieht. Der Zapfen in der Mitte gehört zu diesem Deckel, darum ist er grau und durchsichtig gezeichnet. Brown zeichnet die beiden Kolben in einer geraden Linie. Sie liegen aber nur zweimal pro Umdrehung in einer Linie, darum beginnt das Modell in einem anderen Moment. Die Maße, die Form des Fußes und die Wahl des Rohrs sind erfunden.",
  text: "Eine andere Rotationsmaschine, bei der die Welle B in festen Lagern exzentrisch zum Zylinder läuft. Die Kolben A, A gleiten in Nuten der Nabe C, die mit der Welle gleichachsig ist, ein und aus, stehen aber immer radial zum Zylinder. Dafür sorgen Ringe (punktiert gezeichnet), die auf Naben an den Zylinderdeckeln sitzen. Die Kolben gleiten durch rollende Dichtungen a, a in der Nabe C."
});
