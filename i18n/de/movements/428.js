M507.tr(428, {
  title: "Rotationsmaschine mit Gummi",
  lede: "Diese Dampfmaschine hat keine Kolben. Eine Gummiauskleidung liegt im Gehäuse, und drei Rollen an Armen drücken sie gegen die Wand. Der Dampf gelangt hinter das Gummi und presst die Rollen herum.",
  alt: "Ein rundes Gehäuse auf einem Fuß mit je einem Rohr an den Seiten, ohne vorderen Deckel gezeichnet. Ein gelbes Gummiband kleidet das Innere aus. Drei orange Rollen an Armen von einer Welle in der Mitte drücken das Band gegen die Wand, und das Band wölbt sich zwischen zwei Rollen nach innen.",
  parts: {
    case: { name: "Zylinder", note: "Das steife Gehäuse mit je einem Rohr an den Seiten. Es steht still. Der vordere Deckel fehlt, damit du hineinsehen kannst." },
    rubber: { name: "Gummiauskleidung", note: "Ein Band aus Gummi, nur an den beiden Rohren am Gehäuse befestigt. Dampf dahinter drückt es nach innen, weg von der Wand." },
    roll: { name: "Rollen", note: "Drei Rollen an Armen, fest auf der Welle. Jede drückt das Gummi flach gegen die Wand. Achte auf den roten Punkt auf einer Rolle, während sie entlangrollt." }
  },
  controls: { steam: { label: "Der Dampf oben kommt herein durch das", options: { left: "Linke Rohr", right: "Rechte Rohr" } } },
  readouts: { rpm: "Welle", spin: "Jede Rolle" },
  closed: "Zylinder",
  how: [
    "Schau auf das gelbe Band. Es ist eine Gummiauskleidung, nur an den beiden Rohren am Gehäuse befestigt. Drei Rollen drücken sie flach gegen die Wand. Wo eine Rolle drückt, kommt kein Dampf vorbei.",
    "Der Dampf kommt zwischen Gummi und Wand herein, gezeigt als dunkelblaue Punkte. Er drückt das Gummi hinter einer Rolle nach innen. Das gewölbte Gummi presst gegen den Rücken der Rolle und treibt sie voran. Die Rolle läuft an der Wand weiter, und ihr Arm dreht die Welle.",
    "Die obere und die untere Hälfte haben je einen Eingang und einen Ausgang. Erreicht eine Rolle das ferne Rohr, entweicht der Dampf hinter ihr, und das Gummi springt zurück an die Wand. Achte auf den roten Punkt. Jede Rolle dreht sich rückwärts, während sie am Gummi entlangrollt. Tausche dann die Rohre, und die Welle dreht sich in die andere Richtung. Wähle Geschlossen, um die Maschine so zu sehen, wie sie von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der vordere Deckel fehlt, und der Dampf ist als kleine blaue Kugeln gezeichnet, damit man ihn sich bewegen sieht. Wie weit sich das Gummi nach innen wölbt, ist erfunden. Das Modell berechnet nicht die echte Dehnung des Gummis. Das runde Gehäuse, die geraden Rohre, die Maße und die Wahl des Rohrs sind ebenfalls erfunden.",
  text: "Die Rotationsmaschine mit Gummi, bei der der Zylinder eine nachgiebige Auskleidung E aus Gummi hat und statt der Kolben Rollen A, A verwendet werden. Die Rollen sitzen an Armen, die von der Hauptwelle B ausstrahlen. Der Dampf wirkt zwischen dem Gummi und dem umgebenden starren Teil des Zylinders, presst das Gummi gegen die Rollen und lässt sie um den Zylinder umlaufen und die Welle drehen."
});
