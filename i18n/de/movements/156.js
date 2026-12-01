M507.tr(156, {
  title: "Kurbelzapfen in der Nut eines Winkelhebels",
  lede: "Eine runde Scheibe dreht sich mit gleichmäßiger Geschwindigkeit. Ein Stift auf der Scheibe gleitet in einer langen Nut in einem Hebel mit einer Ecke, dem Winkelhebel. Der Hebel schwingt hin und her und bewegt eine Stange auf und ab. So wird eine Drehbewegung zu einem geraden Schieben und Ziehen, das nicht gleichmäßig ist.",
  alt: "Eine große Scheibe mit einem roten Stift nahe ihrem Rand. Der Stift sitzt in einer langen Nut in einem Winkelhebel, der sich auf einem Drehpunkt unter der Scheibe dreht. Der kurze Arm des Hebels zeigt nach rechts. Eine Lasche verbindet ihn mit einer Stange, die zwischen zwei Schienen auf und ab gleitet.",
  parts: {
    disc: { name: "Scheibe", note: "Eine runde Scheibe, die sich mit gleichmäßiger Geschwindigkeit dreht. Sie ist das einzige angetriebene Teil." },
    pin: { name: "Kurbelzapfen", note: "Der rote Stift auf der Scheibe. Achte darauf, wie er an der Nut entlanggleitet, während sich die Scheibe dreht." },
    lever: { name: "Winkelhebel", note: "Ein Hebel mit einer Ecke, mit einem langen Arm mit Nut und einem kurzen Arm. Er dreht sich in seiner Ecke auf einem festen Drehpunkt." },
    link: { name: "Lasche", note: "Eine kurze Stange, die das Ende des kurzen Arms mit der Stange verbindet." },
    rod: { name: "Stange", note: "Gleitet zwischen zwei Schienen auf und ab. Bei manchen Teilen der Drehung bewegt sie sich schnell, bei anderen langsam." }
  },
  controls: { r: { label: "Abstand des Stifts von der Mitte", presets: { 30: "Nah", 61: "Mittel", 75: "Weit" } } },
  readouts: { x: "Stange", v: "Geschwindigkeit", d: "Stift bis Drehpunkt" },
  how: [
    "Die Scheibe dreht sich immer weiter. Ihr roter Stift gleitet in der Nut auf und ab. Der Stift schiebt den Arm mit der Nut erst zur einen, dann zur anderen Seite, also schwingt der Hebel um seinen Drehpunkt. Der kurze Arm bewegt die Stange über die Lasche auf und ab.",
    "Der Stift ist an einem Ende der Nut nah am Drehpunkt und am anderen weit davon entfernt. Ist er weit weg, schwenkt eine kleine Drehung der Scheibe den Arm nur wenig, also ist die Stange langsam. Ist er nah, schwenkt dieselbe Drehung den Arm weit, also ist die Stange schnell. Die Scheibe ändert nie ihre Geschwindigkeit. Die Stange schon.",
    "Setz den Stift näher an die Mitte, und der Hebel schwingt weniger. Probiere „Nah“ aus, dann „Weit“, und achte auf die Geschwindigkeitsanzeige."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Drehpunkt, die Rückplatte, der Sockel, die Lasche und die Schienen für die Stange sind erfunden. Brown zeichnet die Stange direkt am Ende des kurzen Arms befestigt. Hier wurde eine kurze Lasche ergänzt, weil sich das Armende auf einer Kurve bewegt und die Stange nur geradeaus gehen kann. Die Stiftabstände wurden zum Vergleich hinzugefügt.",
  values: {},
  text: "Kreisbewegung wird in veränderliche hin- und hergehende geradlinige Bewegung umgewandelt, durch den Zapfen oder Kurbelzapfen auf der sich drehenden Scheibe, der in der Nut des Winkelhebels oder Kniehebels arbeitet."
});
