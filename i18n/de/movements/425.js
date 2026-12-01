M507.tr(425, {
  title: "Rotationsmaschine mit exzentrischem Kolben",
  lede: "Diese Dampfmaschine hat keinen Kolben, der auf und ab geht. Ein runder Kolben sitzt außermittig auf der Welle und berührt die Zylinderwand an einer Stelle. Der Dampf drückt auf eine Seite und dreht die Welle rund und rund.",
  alt: "Ein runder Zylinder auf einem Fuß, ohne den vorderen Deckel gezeichnet. Darin sitzt eine große orange Scheibe außermittig auf einer Welle und berührt unten die Wand. Eine gelbe Platte gleitet aus einem hohen Schlitz oben nach unten und liegt auf der Scheibe, zwischen zwei Rohren.",
  parts: {
    case: { name: "Zylinder", note: "Das runde Gehäuse mit je einem Rohr links und rechts oben. Es steht still. Der vordere Deckel fehlt, damit du hineinsehen kannst." },
    piston: { name: "Kolben", note: "Eine runde Scheibe, außermittig fest auf der Welle. Achte auf ihren roten Streifen. Sie berührt die Wand immer an einer Stelle, und diese Stelle wandert rundherum." },
    gate: { name: "Gleitplatte", note: "Eine Platte, die in einem Schlitz zwischen den beiden Rohren auf und ab gleitet. Sie liegt auf dem Kolben und hält frischen Dampf von verbrauchtem getrennt." }
  },
  controls: { steam: { label: "Dampf kommt herein durch das", options: { left: "Linke Rohr", right: "Rechte Rohr" } } },
  readouts: { rpm: "Welle", lift: "Platte angehoben" },
  closed: "Zylinder",
  how: [
    "Schau auf den orangen Kolben. Die Welle geht nicht durch seine Mitte, also schwingt der Kolben außermittig rundherum. Er berührt die Zylinderwand immer an einer Stelle, und diese Stelle wandert an der Wand entlang.",
    "Eine gelbe Platte gleitet oben nach unten und liegt auf dem Kolben. Die Platte und die Berührungsstelle teilen den Raum in zwei Kammern. Der Dampf kommt neben der Platte herein und füllt eine Kammer, gezeigt als dunkelblaue Punkte. An der Platte kommt er nicht vorbei, also drückt er den Kolben rundherum. Die hellen Punkte in der anderen Kammer sind verbrauchter Dampf, der durch das andere Rohr abzieht.",
    "Die Platte muss sich bei jeder Umdrehung einmal heben und senken, damit der Kolben unter ihr hindurchkann. Die Anzeige zeigt, wie weit sie angehoben ist. Lass den Dampf nun durch das linke Rohr herein. Die Kammern tauschen die Plätze, und die Welle dreht sich in die andere Richtung. Wähle Geschlossen, um die Maschine so zu sehen, wie sie von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der vordere Deckel fehlt, und der Dampf ist als kleine blaue Kugeln gezeichnet, damit man ihn sich bewegen sieht. Brown zeigt nicht, was die Platte auf den Kolben drückt, also folgt sie ihm hier einfach. Die Maße, die Form des Fußes und die Wahl des Rohrs sind erfunden.",
  text: "Eine der vielen Formen der Rotationsmaschine. A ist der Zylinder, durch dessen Mitte die Welle B läuft. Der Kolben C ist einfach ein Exzenter, fest auf der Welle, der an einer Stelle den Zylinder berührt. Einlass und Auslass des Dampfes erfolgen, wie durch Pfeile angegeben, und der Druck des Dampfes auf eine Seite des Kolbens erzeugt seine Drehung und die der Welle. Das Gleitwiderlager D zwischen den Einlass- und Auslassöffnungen weicht dem Kolben aus, um ihn vorbeizulassen."
});
