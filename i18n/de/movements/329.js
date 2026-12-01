M507.tr(329, {
  title: "Zahnradführung für eine Kolbenstange",
  lede: "Ein kleines Zahnrad rollt innen in einem festen Zahnkranz, der doppelt so groß ist. Ein Punkt am Rand des kleinen Zahnrads geht geradlinig auf und ab, ganz ohne seitliches Wackeln. Die Kolbenstange ist an diesem Punkt festgestiftet und braucht darum keine andere Führung.",
  alt: "Ein großes Schwungrad mit vier Speichen, und davor ein fester Kranz mit Zähnen auf der Innenseite, von zwei schrägen Beinen gehalten. Ein kleines Zahnrad von halber Breite rollt im Kranz, von einer Platte auf der Hauptwelle an einem Zapfen getragen. Eine aufrechte Kolbenstange ist am Rand des kleinen Zahnrads festgestiftet und geht hinunter in einen Zylinder.",
  parts: {
    crank: { name: "Welle, Platte und Schwungrad", note: "Die Hauptwelle dreht das Schwungrad und eine runde Platte. Ein Zapfen an der Platte trägt das kleine Zahnrad im Kreis herum." },
    wheel: { name: "Kleines Zahnrad", note: "Ein Zahnrad von halber Breite des Kranzes. Es dreht sich auf dem Zapfen der Platte und rollt im Kranz herum." },
    ring: { name: "Fester Kranz", note: "Ein Kranz mit Zähnen auf der Innenseite, von den zwei Beinen festgehalten. Das kleine Zahnrad rollt in ihm herum." },
    rod: { name: "Kolbenstange", note: "Am Rand des kleinen Zahnrads festgestiftet. Sie geht hinunter in den Zylinder, wo der Dampf den Kolben schiebt." },
    dot: { name: "Roter Punkt", note: "Ein Punkt auf dem kleinen Zahnrad. Achte auf die Linie, die er zeichnet. Mit dem Regler kannst du ihn verschieben." }
  },
  controls: { k: { label: "Roter Punkt", options: { "1": "Am Rand", "0.5": "Auf halbem Weg nach innen", "0": "In der Mitte" } } },
  readouts: { p: "Kolben", s: "Punkt seitlich" },
  closed: "Zylinder",
  how: [
    "Die Platte auf der Welle trägt das kleine Zahnrad im Kreis herum. Seine Zähne rollen auf den Zähnen des festen Kranzes. Während es in die eine Richtung herumgetragen wird, lässt das Rollen es sich in die andere Richtung drehen, gleich schnell.",
    "Der Kranz ist genau doppelt so breit wie das kleine Zahnrad. Deshalb läuft ein Punkt am Rand des kleinen Zahnrads nicht in einer Schleife herum. Er gleitet geradlinig auf und ab quer durch die Mitte des Kranzes. Die Kolbenstange ist an diesem Punkt festgestiftet, darum bewegt sie sich geradlinig auf und ab. Nichts schiebt sie zur Seite, darum braucht sie kein Gleitstück.",
    "Probiere den roten Punkt am Rand aus, dann auf halbem Weg nach innen, dann in der Mitte. Nur ein Punkt am Rand zeichnet eine gerade Linie. Die anderen zeichnen ein Oval oder einen Kreis. Wähle Geschlossen, dann siehst du den Zylinder, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Zylinder, sein Deckel, der Sockel, das Lager hinter dem Schwungrad, der Arm, der den Zapfen am kleinen Zahnrad trägt, die Zähnezahlen und alle Maße sind erfunden. Der Zylinder ist durchsichtig gezeichnet, damit man den Kolben sieht. Der rote Punkt und seine Linie wurden hinzugefügt, um den Weg zu zeigen.",
  text: "Eine Kolbenstangenführung. Die Kolbenstange, A, ist mit einem Zapfen verbunden, der an einem Zahnrad, B, sitzt, das sich auf einem Kurbelzapfen dreht, der von einer Platte, C, getragen wird, die auf der Welle festsitzt. Das Rad, B, läuft um ein feststehendes innenverzahntes Rad, D, herum, das doppelt so groß im Durchmesser ist wie B, und so wird dem Kurbelzapfen Bewegung gegeben und die Kolbenstange aufrecht gehalten."
});
