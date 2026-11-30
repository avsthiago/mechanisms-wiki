M507.tr(127, {
  title: "Zahnstangen einer Luftpumpe",
  lede: "Ein langer Griff lässt ein Zahnrad hin und her wippen. Das Rad schiebt zwei Zahnstangen, eine auf jeder Seite. Die eine steigt, während die andere sinkt, so arbeiten zwei Pumpen abwechselnd: Die eine drückt Luft hinaus, während die andere sie ansaugt.",
  alt: "Ein Zahnrad mit einem langen schrägen Griff durch seine Mitte. Auf jeder Seite des Rads steht eine gerade Zahnstange, die linke höher als die rechte. Jede Stange endet in einer Stange mit einer Scheibe in einem durchsichtigen Rohr.",
  parts: {
    gear: { name: "Zahnrad", note: "Das Rad in der Mitte. Seine Zähne passen in die Lücken beider Zahnstangen. Achte darauf, wie der rote Streifen hin und her wippt." },
    lever: { name: "Griff", note: "Eine lange Stange, die an der Welle des Rads befestigt ist. Eine Person drückt ihre Enden auf und ab, damit das Rad wippt." },
    rack: { name: "Zahnstangen", note: "Zwei gerade Stangen mit Zähnen. Die eine wird nach oben geschoben und die andere nach unten gezogen. Achte auf die roten Bänder." },
    piston: { name: "Kolben und Stangen", note: "Jede Zahnstange trägt eine Stange und eine Scheibe, die in einem Rohr gleitet. Die Scheibe drückt bei einem Hub Luft hinaus und saugt sie beim nächsten an." }
  },
  controls: { swing: { label: "Wie weit der Griff wippt", presets: { "50": "Kurz", "80": "Mittel", "120": "Lang" } } },
  readouts: { h: "Griff", l: "Linker Kolben", r: "Rechter Kolben" },
  closed: "Pumpen",
  how: [
    "Wippe den Griff, dann dreht sich das Rad in die eine Richtung und wieder zurück. Seine Zähne schieben gleichzeitig an den Zähnen beider Zahnstangen. Die rechte Zahnstange geht nach oben, während die linke nach unten geht. Dann tauschen sie.",
    "Jede Zahnstange ist mit einer Stange und einer Scheibe verbunden, Kolben genannt, die in ein Rohr passt. Geht ein Kolben nach unten, drückt er Luft aus seinem Rohr. Geht er nach oben, saugt er Luft an. Die beiden Pumpen arbeiten immer im Wechsel, also drückt immer eine Pumpe Luft hinaus.",
    "Probiere Kurz aus, dann Lang. Achte darauf, wie weit die Scheiben in den Rohren gleiten. Wähle Geschlossen, um die Pumpen so zu sehen, wie sie von außen aussehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt das Rad, den Griff und die zwei Zahnstangen. Die Platte und der Sockel, die die Wellen halten, die Führungsschienen hinter den Zahnstangen, die Stangen, Scheiben und Rohre der Pumpen, die Maße und die Zähnezahl sind erfunden. Die Wahl, wie weit der Griff wippt, wurde ergänzt, um zu zeigen, was sie verändert.",
  text: "Bewegung, wie sie in Luftpumpen verwendet wird. Wird der Hebel, der auf derselben Welle wie das Stirnrad sitzt, hin und her bewegt, so werden die Zahnstangen auf beiden Seiten, die mit den Kolben zweier Pumpen verbunden sind, hin und her geradlinig bewegt, wobei stets eine Zahnstange steigt, während die andere sinkt."
});
