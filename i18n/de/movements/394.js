M507.tr(394, {
  title: "Parsons' endlose Zahnstange",
  lede: "Ein Dampfkolben schiebt einen langen Rahmen hin und her. Zähne rund um die Innenseite des Rahmens drehen ein kleines Zahnrad, immer in dieselbe Richtung. So wird das Hin und Her zu gleichmäßigem Drehen, ganz ohne Kurbel.",
  alt: "Ein langer flacher Rahmen mit abgerundeten Enden und Zähnen rund um die Innenseite seiner Öffnung. Ein kleines Zahnrad sitzt in der Öffnung und greift in die obere Zahnreihe. Eine Stange führt vom rechten Ende des Rahmens in einen durchsichtigen Dampfzylinder, der auf zwei Zapfen schwingt.",
  parts: {
    rack: { name: "Endlose Zahnstange", note: "Ein Rahmen mit Zähnen rund um die Innenseite seiner Öffnung und einer Stange zum Kolben. Der Dampf schiebt ihn hin und her." },
    pinion: { name: "Ritzel", note: "Ein kleines Zahnrad, Ritzel genannt, auf einer Welle, die an ihrem Platz bleibt. Es dreht sich immer in dieselbe Richtung. Zähle seine Umdrehungen am roten Streifen." },
    flanges: { name: "Zwei Bunde", note: "Zwei runde Platten hinter dem Zahnrad, eine große und eine kleine. Sie laufen in einer Nut an der Seite des Rahmens und halten die Zähne des Zahnrads im Eingriff." },
    piston: { name: "Kolben", note: "Der Dampf schiebt ihn im Zylinder hin und her. Seine Stange ist am Rahmen befestigt." }
  },
  controls: { dir: { label: "Das Ritzel dreht sich", options: { ccw: "Gegen den Uhrzeigersinn", cw: "Im Uhrzeigersinn" } } },
  closed: "Zylinder",
  readouts: { turns: "Ritzel", pos: "Kolben" },
  how: [
    "Der Dampf schiebt den Kolben, und die Kolbenstange schiebt den Rahmen. Der Rahmen hat Zähne rund um die Innenseite seiner Öffnung. Das kleine Zahnrad, Ritzel genannt, sitzt innen und greift in die obere Reihe.",
    "Bewegt sich der Rahmen in eine Richtung, drehen die oberen Zähne das Ritzel. Am Ende des Hubs rollt das Ritzel um das gebogene Ende und trifft auf die untere Reihe. Nun kommt der Rahmen zurück, und die unteren Zähne drehen das Ritzel in dieselbe Richtung wie zuvor. Dafür muss der Rahmen ein wenig steigen und fallen, deshalb schwingt der Zylinder auf zwei Zapfen. Zwei Bunde hinter dem Ritzel laufen in einer Nut im Rahmen und verhindern, dass die Zähne herausrutschen.",
    "Probiere Gegen den Uhrzeigersinn aus, dann Im Uhrzeigersinn. Sieh, in welche Richtung sich der Rahmen bewegt, solange das Ritzel auf der oberen Reihe läuft. Wähle Geschlossen, um den Zylinder von außen zu sehen."
  ],
  note: "Dieses Modell ist nach Browns Beschreibung und Zeichnung nachgebaut. Brown zeigt nur den Rahmen, das Ritzel und die Stange. Der schwingende Zylinder, seine Pfosten, das Lager, der Sockel sowie alle Größen und Zähnezahlen sind erfunden. Wie die zwei Bunde in der Nut sitzen, ist unsere Vermutung: Der große läuft an der Außenwand und der kleine an der Innenwand. Das Ritzel wird für dich mit gleichmäßiger Drehzahl gedreht. In einer echten Maschine übernimmt der Dampf das Schieben.",
  values: { " turns": " Umdrehungen" },
  text: "C. Parsons' patentierte Vorrichtung zur Umwandlung hin- und hergehender Bewegung in Drehbewegung: eine endlose Zahnstange mit Nuten an ihrer Seite, die in ein Ritzel mit zwei gleichachsigen Bunden von verschiedenem Durchmesser eingreift. Ein Ersatz für die Kurbel bei Maschinen mit schwingendem Zylinder."
});
