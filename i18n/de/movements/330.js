M507.tr(330, {
  title: "Gabelpleuel",
  lede: "Die Kolbenstange ist verlängert, und ihr oberes Ende gleitet in einer festen Führung über dem Kreuzkopf. Die Führung hält die Stange gerade. Das Pleuel teilt sich an seinem unteren Ende zu einer Gabel, damit die Kolbenstange zwischen seinen beiden Schenkeln hindurchgehen kann.",
  alt: "Eine aufrechte Kolbenstange steigt aus einem Zylinder durch eine feste Führung auf. Ein Pleuel von einer kleinen Kurbel auf einer Seitenwelle endet in einer Gabel, deren zwei Schenkel zu beiden Seiten der Kolbenstange liegen.",
  parts: {
    crank: { name: "Kurbel", note: "Eine Platte am Ende der Welle mit einem Zapfen nahe ihrem Rand. Der Zapfen läuft im Kreis." },
    rod: { name: "Gabelpleuel", note: "Oben eine einzelne Stange. Unten teilt sie sich in zwei Schenkel, die zu beiden Seiten der Kolbenstange liegen." },
    head: { name: "Kreuzkopf", note: "Ein kleiner Block an der Kolbenstange. Ein Zapfen durch ihn hält die zwei Schenkel der Gabel." },
    pistonrod: { name: "Kolbenstange", note: "Sie geht vom Kolben durch die Führung nach oben. Achte darauf, wie sie aufrecht bleibt, während das Gabelpleuel darüber schwingt." },
    piston: { name: "Kolben", note: "Eine Scheibe im Zylinder. Dampf schiebt sie auf und ab." }
  },
  controls: { r: { label: "Kurbelradius", presets: { "14": "Kurz", "26": "Mittel", "36": "Lang" } } },
  readouts: { p: "Kolbenstange", t: "Gabel neigt sich", s: "Hub" },
  closed: "Zylinder",
  how: [
    "Der Kurbelzapfen läuft herum und zieht das Gabelpleuel auf und ab. Das Pleuel schwingt außerdem hin und her, auf dich zu und von dir weg. Würde man es lassen, schöbe dieses Schwingen die Kolbenstange zur Seite.",
    "Die Kolbenstange läuft durch eine Führung, die über der Gabel am Gestell befestigt ist. Die Führung hält das obere Ende der Stange in einer Linie mit dem Zylinder, darum kann die Stange nur auf und ab gehen. Die zwei Schenkel der Gabel laufen zu beiden Seiten der Führung vorbei, sodass nichts berührt wird.",
    "Probiere einen kurzen Kurbelradius aus, dann einen langen. Beim langen Kurbelradius schwingt die Gabel weiter, aber die Kolbenstange bleibt aufrecht. Wähle Geschlossen, dann siehst du den Zylinder, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Kurbel dreht sich quer zum Bild, darum schwingt das Pleuel auf dich zu und von dir weg. Brown zeigt außerdem rechts einen hängenden Zylinder; er tut hier nichts und fehlt. Der Zylinder, sein Deckel, der Sockel, der Arm, der die Führung hält, und alle Maße sind erfunden. Der Arm läuft hinter der Gabel, damit die Schenkel an ihm vorbeischwingen können. Der Zylinder ist durchsichtig, damit man den Kolben sieht.",
  text: "Die Kolbenstange ist verlängert und arbeitet in einer Führung, A, die in einer Linie mit der Mitte des Zylinders liegt. Der untere Teil des Pleuels ist gegabelt, damit der obere Teil der Kolbenstange dazwischen hindurchgehen kann."
});
