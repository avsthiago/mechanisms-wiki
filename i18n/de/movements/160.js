M507.tr(160, {
  title: "Tretschemel, Feder und Riemen",
  lede: "Ein Tretschemel zieht an einem Riemen, und der Riemen ist einmal um ein Rad gewickelt. Jeder Tritt dreht das Rad in die eine Richtung. Eine gebogene Feder hebt den Tretschemel wieder an, und das Rad dreht sich zurück in die andere Richtung.",
  alt: "Ein flacher Tretschemel steigt von einer kleinen Stütze am Boden nach rechts schräg an. Ein dünner Riemen steigt von ihm gerade nach oben, an einem runden Rad vorbei, das von der Seite zu sehen ist, und ist am rechten Ende einer langen gebogenen Feder darüber festgebunden. Der Riemen ist einmal um das Rad gewickelt.",
  parts: {
    treadle: { name: "Tretschemel", note: "Ein flaches Brett, das sich um einen Stift an seinem linken Ende dreht. Der Fuß drückt sein rechtes Ende nach unten." },
    band: { name: "Riemen", note: "Ein dünner Riemen, am Tretschemel und an der Feder festgebunden und einmal um das Rad gewickelt. Achte auf die rote Perle, die mit ihm wandert." },
    wheel: { name: "Riemenscheibe", note: "Ein Rad, um das der Riemen gewickelt ist. Der Riemen kann nicht rutschen, also dreht sich das Rad erst in die eine, dann in die andere Richtung. Achte auf den roten Streifen." },
    spring: { name: "Feder", note: "Ein langer gebogener Streifen aus federndem Metall, an seinem fernen Ende festgehalten. Der Riemen biegt ihn nach unten. Wenn der Fuß loslässt, federt er zurück und hebt den Tretschemel." }
  },
  controls: { wheel: { label: "Riemenscheibe", options: { wide: "Groß", narrow: "Klein" } } },
  speed: { label: "Tritte", unit: " pro Minute" },
  readouts: { drop: "Tretschemel", rpm: "Riemenscheibe" },
  how: [
    "Drück den Tretschemel nach unten. Er zieht den Riemen mit nach unten, und der Riemen kann auf dem Rad nicht rutschen, also zieht er das Rad herum. Der Riemen biegt auch die Feder nach unten.",
    "Lass los, und die Feder federt zurück. Sie zieht den Riemen nach oben und hebt den Tretschemel für den nächsten Tritt. Jetzt dreht sich das Rad in die andere Richtung. Die rote Perle am Riemen zeigt, dass sich der Riemen genauso weit bewegt wie der Tretschemel.",
    "Ein Rad, das so hin und her gedreht wird, kann eine Drehbank oder einen Schleifstein antreiben. Probiere die große Scheibe aus, dann die kleine, und vergleiche, wie weit sich das Rad bei jedem Tritt dreht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Sockel, die Stiftstützen, der Pfosten hinter dem Rad und die Wand, die die Feder hält, sind erfunden. Der Riemen läuft gerade nach oben und ist an einer festen Stelle an der Feder befestigt, und der Tretschemel bewegt sich von selbst statt durch einen Fuß. Die Feder biegt sich wie ein federnder Streifen, der an einem Ende festgehalten wird. Alle Maße sind erfunden. Die kleine Scheibe wurde ergänzt, um die Wirkung der Größe zu zeigen.",
  values: {},
  text: "Hin- und hergehende Kurvenbewegung wird in hin- und hergehende Kreisbewegung umgewandelt. Wenn der Tretschemel niedergetreten wurde, hebt ihn die Feder oben für den nächsten Hub wieder an. Das verbindende Band läuft einmal um die Rolle, der es Bewegung gibt."
});
