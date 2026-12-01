M507.tr(141, {
  title: "Bandsäge",
  lede: "Ein Sägeblatt ist zu einer endlosen Schleife geformt und um zwei Räder gespannt. Drehen sich die Räder, läuft das Blatt auf einer geraden Linie, immer in dieselbe Richtung. So entsteht ein Schnitt, der nie anhalten und zurückgehen muss.",
  alt: "Ein hohes Gestell hält oben ein großes Speichenrad und unter einem flachen Tisch ein zweites. Ein endloses gezahntes Band läuft aufrecht von einem Rad zum anderen und durch einen Schlitz im Tisch.",
  parts: {
    drive: { name: "Oberes Rad", note: "Das obere Rad. Es wird von einer Maschine gedreht und zieht das Band herum. Achte auf seine dunkle Speiche." },
    driven: { name: "Unteres Rad", note: "Das Rad unter dem Tisch. Das Band dreht es. Es ist so groß wie das obere Rad, darum läuft das Band gerade." },
    belt: { name: "Sägeband", note: "Eine dünne Stahlschleife mit Zähnen an der Vorderkante. Die zwei aufrechten Teile laufen gerade. Achte darauf, wie die rote Markierung rundläuft." },
    table: { name: "Tisch", note: "Ein flacher Tisch, der das Holz hält. Das Band läuft durch einen Schlitz darin nach unten, die Zähne schneiden das Holz also beim Laufen." }
  },
  controls: { size: { label: "Radgröße", options: { small: "Klein", big: "Groß" } } },
  readouts: { in: "Räder", out: "Band" },
  how: [
    "Das obere Rad dreht sich und zieht das Band mit. Das Band dreht das untere Rad. Zwischen den Rädern biegt sich das Band nicht. Es läuft auf zwei aufrechten geraden Linien, eine geht nach unten und eine nach oben.",
    "Die Zähne zeigen immer in dieselbe Richtung, die Säge schneidet also ständig. Das Holz liegt auf dem Tisch und wird gegen den geraden Teil des Bandes geschoben. Das Drehen der Räder ist zu geradem Sägen geworden.",
    "Das Band bewegt sich so schnell wie der Rand eines Rads. Ein größeres Rad hat einen längeren Rand, es bewegt das Band also bei jeder Umdrehung weiter. Probiere Klein aus, dann Groß, bei gleicher Drehzahl, und achte auf die rote Markierung."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Die Größe der Räder, der Tisch, das Gestell und die Zähne sind erfunden. Brown zeichnet ein gebogenes Gestell. Hier ist es ein einfacher Ständer mit zwei Armen. Das Holz und die Führungen, die das Band stützen, sind weggelassen.",
  text: "Endlose Bandsäge. Die stetige Drehbewegung der Rollen erzeugt eine stetige geradlinige Bewegung der geraden Teile der Säge."
});
