M507.tr(345, {
  title: "Pendelmaschine",
  lede: "Dampf schiebt einen Kolben in einem Zylinder hin und her, und eine Kurbel macht aus diesem Schub eine Drehung. Hier hängt der Zylinder an Zapfen an seinem oberen Ende und schwingt wie ein Pendel. Die Kurbel liegt darunter, und die Kolbenstange geht direkt an die Kurbel.",
  alt: "Ein Dampfzylinder, aufgeschnitten, damit man den Kolben sieht, hängt an Zapfen an seinem oberen Ende. Eine Stange läuft vom Kolben nach unten zum Zapfen einer Kurbel, und der Zylinder schwingt, während sich die Kurbel dreht.",
  parts: {
    cyl: { name: "Zylinder", note: "Vorn aufgeschnitten, damit du hineinsehen kannst. Er hängt an Zapfen an seinem oberen Ende und schwingt von Seite zu Seite." },
    piston: { name: "Kolben und Kolbenstange", note: "Der Kolben gleitet im Zylinder. Seine Stange geht gerade nach unten zur Kurbel." },
    crank: { name: "Kurbel", note: "Ein Arm, fest auf einer sich drehenden Welle. Er macht aus dem Hin und Her des Kolbens eine Drehung." },
    pin: { name: "Kurbelzapfen", note: "Dort, wo die Stange an die Kurbel anschließt. Achte darauf, wie er im Kreis läuft." }
  },
  controls: { arm: { label: "Kurbelarm", presets: { 18: "Kurz", 28: "Mittel", 38: "Lang" } } },
  readouts: { sw: "Ausschlag", tr: "Kolbenweg" },
  closed: "Zylinder",
  how: [
    "Schau auf den Zylinder. Er hängt an seinem oberen Ende und schwingt bei jeder Umdrehung der Kurbel ein wenig zur einen Seite, dann zur anderen. Er bewegt sich wie das Gewicht an einer Pendeluhr.",
    "Die Stange gehört zum Kolben und ist mit dem Kurbelzapfen verbunden. Der Zapfen läuft im Kreis, deshalb zeigt die Stange immer auf ihn. Der Zylinder muss schwingen, um mitzukommen. Weil er mit der Stange schwingt, drückt nichts den Kolben seitwärts, und es braucht keine Führung.",
    "Probiere einen kurzen Kurbelarm aus, dann einen langen. Der lange Arm lässt den Kolben weiter laufen, und der Zylinder schwingt mehr. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die vordere Hälfte des Zylinders ist weggeschnitten, damit man den Kolben sieht. Die beiden festen Balken, die Zapfen, die Welle und alle Maße sind erfunden. Dampfrohre und Ventile sind weggelassen.",
  text: "Umgekehrte Schwingzylinder- oder Pendelmaschine. Der Zylinder hat an seinem oberen Ende Zapfen und schwingt wie ein Pendel. Die Kurbelwelle liegt unten, und die Kolbenstange ist direkt mit der Kurbel verbunden."
});
