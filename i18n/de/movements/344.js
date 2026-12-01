M507.tr(344, {
  title: "Schwingzylindermaschine",
  lede: "Dampf schiebt einen Kolben in einem Zylinder hin und her, und eine Kurbel macht aus diesem Schub eine Drehung. Hier wird der Zylinder in der Mitte auf zwei Zapfen gehalten, sodass er wippen kann. Die Kolbenstange kann dann direkt an die Kurbel gehen, ohne Gleitführung.",
  alt: "Ein Dampfzylinder, aufgeschnitten, damit man den Kolben sieht, in der Mitte auf Zapfen gehalten. Eine Stange steigt vom Kolben zum Zapfen einer Kurbel oben, und der Zylinder wippt, während sich die Kurbel dreht.",
  parts: {
    cyl: { name: "Zylinder", note: "Vorn aufgeschnitten, damit du hineinsehen kannst. Er ruht in der Mitte auf zwei Zapfen und wippt von Seite zu Seite." },
    piston: { name: "Kolben und Kolbenstange", note: "Der Kolben gleitet im Zylinder. Seine Stange geht gerade nach oben zur Kurbel." },
    crank: { name: "Kurbel", note: "Ein Arm, fest auf einer sich drehenden Welle. Er macht aus dem Hin und Her des Kolbens eine Drehung." },
    pin: { name: "Kurbelzapfen", note: "Dort, wo die Stange an die Kurbel anschließt. Achte darauf, wie er im Kreis läuft." }
  },
  controls: { arm: { label: "Kurbelarm", presets: { 20: "Kurz", 30: "Mittel", 42: "Lang" } } },
  readouts: { sw: "Ausschlag", tr: "Kolbenweg" },
  closed: "Zylinder",
  how: [
    "Schau auf den Zylinder. Er bleibt nicht still. Er wippt bei jeder Umdrehung der Kurbel ein wenig zur einen Seite, dann zur anderen. Die Zapfen in seiner Mitte sind der Drehpunkt.",
    "Die Stange gehört zum Kolben und ist mit dem Kurbelzapfen verbunden. Der Zapfen läuft im Kreis, deshalb zeigt die Stange immer auf ihn. Der Zylinder muss sich drehen, um mitzukommen. Weil er sich mit der Stange dreht, drückt nichts den Kolben seitwärts, und es braucht keine Führung.",
    "Probiere einen kurzen Kurbelarm aus, dann einen langen. Der lange Arm lässt den Kolben weiter laufen, und der Zylinder wippt mehr. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die vordere Hälfte des Zylinders ist weggeschnitten, damit man den Kolben sieht. Die beiden festen Balken, die Zapfen, die Welle und alle Maße sind erfunden. Dampfrohre und Ventile sind weggelassen.",
  text: "Schwingzylindermaschine. Der Zylinder hat in der Mitte seiner Länge Zapfen, die in festen Lagern laufen, und die Kolbenstange ist direkt mit der Kurbel verbunden, sodass keine Führungen verwendet werden."
});
