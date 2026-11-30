M507.tr(170, {
  title: "Regler mit gekreuzten Armen",
  lede: "Zwei schwere Kugeln schwingen nach außen, wenn sich die Spindel schneller dreht. Ihre Arme kreuzen sich oben und ziehen eine Stange nach unten. Die Stange schließt das Dampfventil, damit die Maschine nicht durchgeht.",
  alt: "Eine senkrechte Spindel mit zwei runden Kugeln an Armen, die sich an einem Drehpunkt auf der Spindel kreuzen. Die Arme reichen über den Drehpunkt hinaus nach oben. Zwei kurze Laschen verbinden ihre oberen Enden mit einer Stange darüber. Unten dreht ein Paar Kegelräder die Spindel von einer seitlichen Welle aus.",
  parts: {
    drive: { name: "Spindel und Zahnräder", note: "Die Maschine dreht die seitliche Welle. Ein Paar Kegelräder dreht die senkrechte Spindel. Die Arme sind an ihr angelenkt." },
    arms: { name: "Gekreuzte Arme", note: "Jeder Arm hat an einem Ende eine Kugel. Die Arme kreuzen sich am Gelenk. Das lange Ende jedes Arms reicht darüber hinaus nach oben." },
    balls: { name: "Kugeln", note: "Schwere Kugeln. Sie fliegen nach außen, wenn die Drehzahl steigt. Achte darauf, wie weit sie schwingen." },
    links: { name: "Laschen", note: "Zwei kurze Stangen. Sie verbinden die oberen Enden der Arme mit der Stange." },
    rod: { name: "Ventilstange", note: "Sie dreht sich nicht. Sie gleitet auf und ab. Das rote Band zeigt, wie weit sie sich bewegt hat. Sie führt zum Dampfventil." }
  },
  controls: { spring: { label: "Feder an der Ventilstange", options: { none: "Keine", light: "Leicht", strong: "Stark" } } },
  speed: { label: "Drehzahl der Maschine", unit: " U/min" },
  readouts: { ang: "Kugeln außen", rod: "Stange unten" },
  how: [
    "Die Maschine dreht die Spindel über zwei Kegelräder. Die zwei Kugeln drehen sich mit. Sich drehende Kugeln wollen nach außen fliegen, also schwingen sie von der Spindel weg.",
    "Die Arme kreuzen sich am Gelenk. Wenn die Kugeln nach außen schwingen, schwingen also die anderen Enden der Arme nach innen. Zwei kurze Laschen verbinden diese Enden mit der Stange. Die Stange wird nach unten gezogen, und das Dampfventil schließt sich ein wenig. Wenn die Maschine langsamer wird, sinken die Kugeln, die Stange steigt, und das Ventil öffnet sich.",
    "Schieb den Regler für die Drehzahl nach oben und achte auf die Kugeln und die Stange. Unterhalb einer bestimmten Drehzahl hängen die Kugeln nur herab. Probiere dann eine stärkere Feder an der Stange aus. Die Kugeln brauchen mehr Drehzahl, um sie zu bewegen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Rahmen, die Lager, die Größe der Zahnräder, das Gewicht der Kugeln, die Feder an der Stange und das obere Ende der Stange sind erfunden. Anschläge verhindern, dass sich die Kugeln berühren oder zu hoch steigen. Der gebogene Balken in der Zeichnung ist als zwei Hälften gebaut, die aneinander vorbeigleiten. Das Ventil ist nicht gezeigt. Die Drehung ist viermal langsamer gezeichnet als die angezeigte Drehzahl, damit dein Auge ihr folgen kann. Die Kugeln schwingen so weit nach außen, wie sie es bei der echten Drehzahl täten.",
  values: {},
  text: "Eine andere Form des Reglers für Dampfmaschinen. Statt dass die Arme mit einem auf einer Spindel arbeitenden Schieber verbunden sind, kreuzen sie sich und sind über den Kreuzungspunkt hinaus nach oben verlängert und durch zwei kurze Laschen mit der Ventilstange verbunden."
});
