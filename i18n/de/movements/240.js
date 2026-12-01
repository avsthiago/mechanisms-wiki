M507.tr(240, {
  title: "Sperren für ein Sperrrad",
  lede: "Ein Rad mit sägeförmigen Zähnen, ein Sperrrad, kann von Sperren vieler Formen gehalten werden. Hier sind drei. Jede lässt das Rad in eine Richtung drehen und fängt es sofort, wenn es zurückgehen will.",
  alt: "Ein Sperrrad mit vielen Sägezähnen dreht sich auf einer Welle in einer aufrechten Platte. Ein gerader Stab, rechts angelenkt, liegt auf den oberen Zähnen. Ein gebogener Haken, links unten angelenkt, reicht hinauf und über die Zähne auf der linken Seite. Unter dem Rad wird eine kurze, in der Mitte angelenkte Sperre von einem gebogenen Streifen Federstahl in die Zähne gedrückt. Eine Kurbel vorne dreht das Rad.",
  parts: {
    wheel: { name: "Sperrrad", note: "Jeder Zahn hat auf einer Seite eine sanfte Schräge und auf der anderen eine steile Fläche. Die dunkle Kurbel vorne vertritt eine Hand." },
    bar: { name: "Gerader Stab", note: "Er liegt oben auf dem Rad und fällt durch sein eigenes Gewicht in jede Lücke. Er wird rot, solange er hält." },
    hook: { name: "Gebogener Haken", note: "Er steht neben dem Rad und lehnt sich über die Zähne. Seine Kralle fängt eine steile Fläche. Er wird rot, solange er hält." },
    sprung: { name: "Gefederte Sperre", note: "Sie sitzt unter dem Rad, wo ihr Gewicht sie wegziehen würde. Stattdessen drückt eine Feder sie in die Zähne. Sie wird rot, solange sie hält." },
    spring: { name: "Feder", note: "Ein gebogener Streifen federnden Stahls, an einem Ende eingespannt. Sein anderes Ende drückt von unten auf den Schwanz der gefederten Sperre." }
  },
  controls: { use: { label: "Sperren auf dem Rad", options: { all: "Alle drei", bar: "Stab", hook: "Haken", sprung: "Gefedert" } } },
  readouts: { hand: "Hand versucht", gear: "Rad dreht sich" },
  how: [
    "Die Kurbel dreht das Rad gegen den Uhrzeigersinn. Die sanften Schrägen gleiten unter jeder Sperre durch und heben sie an, und sie fällt mit einem Klick in die nächste Lücke. Dann versucht die Hand, das Rad zurückzudrehen, im Uhrzeigersinn. Eine steile Fläche läuft gegen eine Sperre, und das Rad hält an. Die Anzeigen zeigen ein Minuszeichen für den Uhrzeigersinn.",
    "Die drei Sperren werden auf verschiedene Weise an die Zähne gedrückt. Der Stab oben fällt durch sein eigenes Gewicht. Der Haken steht neben dem Rad und lehnt sich darauf. Die Sperre darunter würde wegfallen, darum drückt eine Feder sie hinauf. Der Stab wird beim Halten zu seinem Gelenk hin zurückgeschoben. Der Haken wird stattdessen von seinem Gelenk weggezogen.",
    "Jede braucht ihr Gelenk an der richtigen Stelle. Die Kraft von der steilen Fläche muss auf das Gelenk zeigen oder die Sperre tiefer drücken, sie nie herausheben. Probiere jede Sperre allein aus und sieh, wie sie rot wird, wenn sie das Rad fängt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die aufrechte Platte, die Gelenkstifte, die Einspannung der Feder, die Kurbel und die Zähnezahl sind erfunden. Eine abgeschaltete Sperre wird einfach weggenommen. In der Zeichnung sieht die Einspannung der Feder wie ein zweiter Hebel aus. Hier ist sie fest.",
  values: {},
  text: "Stellt Spielarten von Sperren für ein Sperrrad dar."
});
