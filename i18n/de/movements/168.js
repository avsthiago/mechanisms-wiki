M507.tr(168, {
  title: "Schlitzkurbel und Pleuel",
  lede: "Eine lange Stange, das Pleuel, verbindet eine Schub-und-Zug-Stange mit einer Kurbel, die einen Schlitz hat. Der Stift an der Stange gleitet im Schlitz hinein und heraus, während sich die Kurbel dreht. So läuft der Stift nicht im Kreis, sondern in einem Oval, und die Kurbel bekommt einen längeren Hebel genau dann, wenn der Schub am besten ist.",
  alt: "Eine Kurbel mit einem langen Schlitz auf einer Welle links. Eine lange, flache Stange, das Pleuel, läuft von einem Stift in diesem Schlitz nach rechts. Ein Stück weiter ist eine kurze Kurbel auf ihrer eigenen Welle mit der Stange verbunden. Das rechte Ende der Stange ist mit einer senkrechten Stange verbunden, die zwischen zwei Führungen auf und ab gleitet. Eine dünne ovale Linie zeigt den Weg des Stifts im Schlitz.",
  parts: {
    crank: { name: "Schlitzkurbel", note: "Eine Kurbel auf der Antriebswelle mit einem langen Schlitz der Länge nach. Sie dreht sich einmal bei jeder Umdrehung der kurzen Kurbel." },
    pin: { name: "Stift im Schlitz", note: "Der Stift am linken Ende des Pleuels. Er gleitet am Schlitz entlang, während sich die Kurbel dreht. Achte darauf, wie er ein Oval zeichnet." },
    pitman: { name: "Pleuel", note: "Eine lange, flache Stange. Ein Ende hält den Stift im Schlitz. Das andere Ende ist mit der senkrechten Stange verbunden. Die kurze Kurbel ist dazwischen mit ihr verbunden." },
    crank2: { name: "Kurze Kurbel", note: "Eine Kurbel mit fester Länge auf ihrer eigenen Welle. Sie führt die Mitte des Pleuels auf einem Kreis herum. Dadurch läuft der Stift in einem Oval." },
    rod: { name: "Senkrechte Stange", note: "Die Stange, die schiebt und zieht. Sie gleitet zwischen zwei Führungen auf und ab und ist mit dem rechten Ende des Pleuels verbunden." }
  },
  controls: { r: { label: "Länge der kurzen Kurbel", presets: { 35: "Kurz", 50: "Wie gezeichnet", 55: "Lang" } } },
  readouts: { d: "Stift von der Welle", w: "Schlitzkurbel", x: "Stange" },
  how: [
    "Die kurze Kurbel dreht sich mit gleichmäßiger Geschwindigkeit. Sie trägt die Mitte des Pleuels auf einem Kreis herum. Das rechte Ende des Pleuels wird von der Stange gehalten, die nur auf und ab gleiten kann. Diese beiden Gelenke bestimmen, wohin das linke Ende geht.",
    "Das linke Ende trägt einen Stift, und der Stift sitzt im Schlitz der großen Kurbel. Die große Kurbel muss dem Stift also herum folgen. Der Stift bleibt nicht in einem Abstand von der Welle. Er gleitet im Schlitz, auf der einen Seite nah heran und auf der anderen weit hinaus. Sein Weg ist ein Oval, als dünne Linie gezeichnet.",
    "Eine längere kurze Kurbel macht ein dickeres Oval, und der Stift gleitet weiter im Schlitz. Probiere „Kurz“ aus, dann „Lang“, und achte darauf, wie sich die erste Anzeige und das Oval ändern."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt keinen Rahmen, keine Führungen und keine Maße. Die Rückplatte, die Lager, die senkrechte Stange und ihre zwei Führungen sind erfunden. Das Pleuel ist als gerade Stange gezeichnet, und die Wellen und Gelenke sind so gesetzt, dass sich die Kurbeln nie berühren. Die kurze Kurbel liegt hinter dem Pleuel, und das Pleuel läuft vor der Antriebswelle vorbei. Die kürzere und die längere kurze Kurbel wurden zum Vergleich ergänzt.",
  values: {},
  text: "Die Schlitzkurbel links in der Abbildung sitzt auf der Hauptwelle einer Maschine, und das Pleuel, das sie mit der hin- und hergehenden Antriebskraft verbindet, ist mit einem Stift versehen, der im Schlitz der Kurbel arbeitet. Zwischen der ersten Kurbel und der Antriebskraft befindet sich eine Welle mit einer zweiten Kurbel von unveränderlichem Halbmesser, die mit demselben Pleuel verbunden ist. Während sich die erste Kurbel auf einer Kreisbahn bewegt, wird der Stift am Ende des Pleuels gezwungen, sich auf einer elliptischen Bahn zu bewegen, wodurch der Hebelarm der Hauptkurbel an den Stellen vergrößert wird, die für die Übertragung der Kraft am günstigsten sind."
});
