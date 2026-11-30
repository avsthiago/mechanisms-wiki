M507.tr(391, {
  title: "Gewichtete Zahnstangen drehen ein Rad",
  lede: "Eine Kolbenstange geht auf und ab. Zwei Stangen mit Zähnen, Zahnstangen genannt, sitzen daran, eine auf jeder Seite eines Zahnrads. Eine Zahnstange dreht das Rad beim Aufwärtsgang und die andere beim Abwärtsgang. So dreht sich das Rad immer in dieselbe Richtung, ganz ohne Kurbel.",
  alt: "Ein Zahnrad mit einer aufrechten Zahnstange auf jeder Seite. Die beiden Stangen stehen auf Drehpunkten an den Enden einer Traverse an einer Kolbenstange, und jede hat unten an einem kurzen Arm eine Kugel. Die linke Stange steht aufrecht, ihre Zähne greifen ins Rad. Die rechte Stange neigt sich vom Rad weg. Ein Stift oben an jeder Stange sitzt in einer schleifenförmigen Nut in einer festen Platte. Ein abgewinkelter Hebel mit einer Feder hängt über der rechten Stange.",
  parts: {
    rod: { name: "Kolbenstange", note: "Dampf im Zylinder unter dem Boden schiebt den Kolben auf und ab. Die Traverse oben an der Stange trägt die beiden Zahnstangen." },
    wheel: { name: "Zahnrad", note: "Es wird von der Zahnstange gedreht, die gerade eingreift. Achte auf den roten Punkt. Er läuft immer in dieselbe Richtung um." },
    racks: { name: "Zahnstangen", note: "Zwei Stangen mit Zähnen auf Drehpunkten. Die rechte treibt das Rad beim Aufwärtsgang an, die linke beim Abwärtsgang. Die Kugel am Fuß jeder Stange ist ein Gewicht, das die Zahnstange nach links neigt. Achte auf den roten Stift oben an jeder Zahnstange." },
    guides: { name: "Führungsnuten", note: "Zwei feste Platten, jede mit einer schleifenförmigen Nut. Der Stift einer Zahnstange läuft an einer Seite der Schleife hinauf und an der anderen hinunter. Eine Seite drückt die Zahnstange ans Rad, die andere hält sie frei." },
    lever: { name: "Winkelhebel und Feder", note: "Ein Hebel, der an einer Ecke abgeknickt ist, ein Winkelhebel. Eine Rolle an der rechten Zahnstange drückt diesen Hebel zurück, wenn die Zahnstange hochkommt. Oben zieht die Feder den Hebel wieder nach vorn, und der Hebel schiebt die Zahnstange auf die andere Seite ihrer Nut." }
  },
  speed: { label: "Raddrehzahl" },
  closed: "Zylinder",
  readouts: { drive: "Antrieb", v: "Kolben" },
  how: [
    "Schau zuerst auf das Rad. Seine linke Seite geht nach unten und seine rechte nach oben. Eine Zahnstange rechts kann es also beim Steigen drehen, und eine links beim Fallen. Genau das tun die zwei Zahnstangen, sie wechseln sich ab.",
    "Eine Zahnstange muss auf dem Rückweg aus den Zähnen bleiben, sonst würde sie das Rad falsch herum drehen. Dafür sorgen die Nuten. Der rote Stift jeder Zahnstange läuft eine Schleife entlang. Auf der einen Seite der Schleife steht die Zahnstange aufrecht im Rad. Auf der anderen Seite neigt sie sich frei davon weg. Jede Zahnstange ist kurz, sie läuft also kurz vor der Umkehr des Kolbens vom Rad ab.",
    "Die Gewichte neigen beide Zahnstangen nach links. Für die linke ist das vom Rad weg, für die rechte zum Rad hin. Oben braucht die rechte Zahnstange daher einen Stoß, um auf die andere Seite ihrer Schleife zu kommen. Den Stoß geben der Winkelhebel und seine Feder. Ändere die Raddrehzahl und sieh dir einen Hub langsam an. Wähle Geschlossen, um den Zylinder von außen zu sehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Zähnezahlen, die Größen, die genaue Form der beiden Nuten, der Boden und der Dampfzylinder darunter sind erfunden. Die Zeichnung ist dort schwer zu lesen, wo der Winkelhebel auf die Zahnstange trifft. Seine Form, die Rolle, an der er anliegt, sein Anschlag und der Platz der Feder sind daher eine Vermutung, die funktioniert. Die Zahnstangen sind kürzer als in der Zeichnung, damit jede am Ende ihres Hubs frei vom Rad läuft. Für einen Moment greift an jedem Ende keine Zahnstange ein. Eine echte Maschine bräuchte ein schweres Rad, das sie darüber hinwegträgt. Hier wird das Rad einfach gleichmäßig weitergedreht.",
  values: { "Right rack": "Rechte Zahnstange", "Left rack": "Linke Zahnstange", "Neither": "Keine" },
  text: "Hin- und hergehende Bewegung in Drehbewegung umgesetzt. Die gewichteten Zahnstangen A, A¹ sind am Ende einer Kolbenstange drehbar befestigt, und Stifte an den Enden dieser Zahnstangen laufen in festen Führungsnuten b, b, und zwar so, dass die eine Zahnstange beim Aufwärtsgang und die andere beim Abwärtsgang auf das Zahnrad wirkt, und so eine fortlaufende Drehbewegung entsteht. Der Kniehebel C und die Feder d dienen dazu, den Stift der rechten Zahnstange über die obere Ecke in ihrer Führungsnut b zu tragen."
});
