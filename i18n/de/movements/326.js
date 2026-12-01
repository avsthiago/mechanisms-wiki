M507.tr(326, {
  title: "Gleitführung für eine Kolbenstange",
  lede: "Ein Block gleitet in einem hohen Schlitz im Maschinengestell auf und ab. Er trägt die Kolbenstange, darum kann sich die Stange nur geradlinig bewegen. Eine Stange von der Kurbel schiebt den Block, und das Schwungrad hält alles gleichmäßig in Gang.",
  alt: "Ein hohes, sich verjüngendes Maschinengestell mit einem Schlitz in der Mitte. Ein Block gleitet im Schlitz. Eine Stange verbindet den Block mit einer Kurbel oben auf dem Gestell, und dahinter steht ein großes Schwungrad.",
  parts: {
    crank: { name: "Schwungrad und Kurbel", note: "Ein schweres Rad auf einer Welle, mit einem kurzen Arm und einem Zapfen am vorderen Ende. Das Gewicht des Rads hält die Kurbel gleichmäßig in Gang." },
    rod: { name: "Pleuel", note: "Es verbindet den Kurbelzapfen mit dem Gleitstück. Es neigt sich erst zur einen, dann zur anderen Seite, wenn sich die Kurbel dreht." },
    slide: { name: "Gleitstück", note: "Ein Block, der in den Schlitz im Gestell passt. Der Schlitz verhindert, dass er sich neigt, darum kann er nur auf und ab gehen." },
    wrist: { name: "Gleitstückzapfen", note: "Er hält das Pleuel am Gleitstück fest. Achte darauf, wie er geradlinig auf und ab geht, während der Kurbelzapfen im Kreis läuft." },
    piston: { name: "Kolbenstange und Kolben", note: "Sie geht vom Gleitstück durch den Sockel hinunter in den Zylinder. Der Dampf schiebt und zieht sie." }
  },
  controls: { r: { label: "Kurbelradius", presets: { "14": "Kurz", "24": "Mittel", "34": "Lang" } } },
  readouts: { p: "Gleitstück", t: "Pleuel neigt sich", s: "Hub" },
  closed: "Zylinder",
  how: [
    "Der Kurbelzapfen läuft im Kreis. Das Pleuel verbindet ihn mit dem Gleitstück, und das Gleitstück kann nur auf und ab gehen. Der kreisende Zapfen schiebt und zieht das Gleitstück also entlang einer geraden Linie.",
    "Das Pleuel steht nie ganz aufrecht. Es neigt sich erst zur einen, dann zur anderen Seite. Ein geneigtes Pleuel drückt das Gleitstück gegen die Seite des Schlitzes. Die Schlitzwand ist glatt und genau gehobelt, darum nimmt sie diesen Druck auf, und die Kolbenstange wird nicht verbogen.",
    "Das Gleitstück ist am schnellsten, wenn die Kurbel waagerecht steht, und bleibt oben und unten einen Moment stehen. Probiere einen kurzen Kurbelradius aus, dann einen langen. Achte darauf, wie weit das Gleitstück geht und wie stark sich das Pleuel neigt. Wähle Geschlossen, dann siehst du den Zylinder, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur das Gestell, den Schlitz, das Gleitstück, die Kurbel und das Schwungrad. Der Zylinder, sein Deckel, der Sockel, das Lager, der Kurbelarm, das Pleuel und alle Maße sind erfunden. Der Zylinder ist durchsichtig gezeichnet, damit man den Kolben sieht.",
  text: "Ein einfaches Mittel, um die Kolbenstange einer Maschine zu führen oder ihr eine Parallelbewegung zu geben. Das Gleitstück, A, bewegt sich im senkrechten Schlitz im Gestell und wird von ihm geführt; der Schlitz ist auf eine genaue Fläche gehobelt."
});
