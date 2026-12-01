M507.tr(346, {
  title: "Tischmaschine",
  lede: "Dampf schiebt einen Kolben in einem senkrechten Zylinder auf und ab, der auf einem Tisch steht. Ein Gleitstück oben an der Stange wird von Führungen gerade gehalten. Zwei lange Stangen laufen am Zylinder vorbei nach unten zu Kurbeln unter dem Tisch und machen aus dem Schub eine Drehung.",
  alt: "Ein senkrechter Dampfzylinder, aufgeschnitten, damit man den Kolben sieht, steht auf einem Tisch. Hohe Führungen oben halten ein Gleitstück, und zwei Stangen laufen vom Gleitstück nach unten zu zwei Kurbeln auf einer Welle unter dem Tisch.",
  parts: {
    cyl: { name: "Zylinder", note: "Vorn aufgeschnitten, damit du hineinsehen kannst. Er ist am Tisch befestigt und bewegt sich nicht." },
    piston: { name: "Kolben, Kolbenstange und Gleitstück", note: "Der Kolben gleitet auf und ab. Seine Kolbenstange trägt ein Gleitstück, das in den hohen Führungen oben gleitet." },
    rods: { name: "Pleuel", note: "Zwei Stangen, eine auf jeder Seite des Zylinders. Sie verbinden das Gleitstück mit den beiden Kurbeln." },
    crank: { name: "Kurbeln und Welle", note: "Zwei Arme auf einer Welle unter dem Tisch. Sie drehen sich zusammen." },
    pin: { name: "Kurbelzapfen", note: "Dort, wo die Stangen an die Kurbeln anschließen. Achte darauf, wie sie im Kreis laufen." }
  },
  controls: { arm: { label: "Kurbelarm", presets: { 16: "Kurz", 26: "Mittel", 34: "Lang" } } },
  readouts: { tr: "Kolbenweg", tl: "Stangenneigung" },
  closed: "Zylinder",
  how: [
    "Schau auf das Gleitstück oben. Es gleitet gerade auf und ab in seinen Führungen, und der Kolben darunter geht mit ihm auf und ab. Die beiden langen Stangen lehnen sich erst in die eine Richtung, dann in die andere.",
    "Die Stangen sind oben am Gleitstück und unten an den Kurbelzapfen angeschlossen. Die Zapfen laufen im Kreis, und das Gleitstück kann sich nur auf und ab bewegen. Also müssen sich die Stangen neigen. Die Führungen fangen den seitlichen Druck der Stangen auf, sodass die Kolbenstange gerade bleibt.",
    "Probiere einen kurzen Kurbelarm aus, dann einen langen. Der lange Arm lässt den Kolben weiter laufen und die Stangen stärker kippen. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die vordere Hälfte des Zylinders ist weggeschnitten, damit man den Kolben sieht. Der Tisch, seine Beine, die beiden Lager darunter, die Schlitze in der Tischplatte für die Stangen, die Form der Führungen und alle Maße sind erfunden. Dampfrohre und Ventile sind weggelassen.",
  text: "Tischmaschine. Der Zylinder ist auf einem tischartigen Sockel befestigt. Die Kolbenstange hat einen Kreuzkopf, der in geraden, geschlitzten Führungen oben auf dem Zylinder arbeitet, und ist durch zwei seitliche Pleuel mit zwei parallelen Kurbeln auf einer Welle unter dem Tisch verbunden."
});
