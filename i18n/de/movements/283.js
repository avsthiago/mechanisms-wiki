M507.tr(283, {
  title: "Luftpumpen mit Zahnstangen und Ritzel",
  lede: "Ein gebogener Griff wiegt ein kleines Zahnrad, Ritzel genannt, hin und her. Das Rad schiebt zwei gezahnte Stangen, Zahnstangen genannt, eine auf jeder Seite. Eine Zahnstange steigt, während die andere sinkt, sodass zwei kleine Luftpumpen abwechselnd arbeiten. Damit pumpte man bei Versuchen in der Wissenschaft die Luft aus Glasglocken.",
  alt: "Ein Zahnrad mit einem gebogenen Griff, der nach links oben ragt. Links vom Rad steht eine kurze Zahnstange und rechts eine höhere. Jede Stange endet in einer Stange und einer Scheibe in einem durchsichtigen Rohr darunter.",
  parts: {
    gear: { name: "Ritzel", note: "Das kleine Zahnrad in der Mitte. Seine Zähne passen in die Zähne beider Zahnstangen. Sieh zu, wie der rote Streifen hin und her schwingt." },
    lever: { name: "Griff", note: "Ein gebogener Arm, am Ritzel befestigt. Eine Hand bewegt sein Ende auf und ab und wiegt so das Ritzel." },
    rack: { name: "Zahnstangen", note: "Zwei gerade Stangen mit Zähnen. Eine wird nach oben geschoben, während die andere nach unten gezogen wird. Achte auf die roten Bänder." },
    piston: { name: "Kolben", note: "Jede Zahnstange trägt eine Stange und eine Scheibe, die in einem Rohr gleitet. Die Scheibe drückt bei einem Hub Luft hinaus und saugt sie beim nächsten ein." }
  },
  controls: { swing: { label: "Wie weit der Griff schwingt", presets: { "50": "Kurz", "80": "Mittel", "100": "Lang" } } },
  closed: "Pumpen",
  readouts: { h: "Griff", l: "Linker Kolben", r: "Rechter Kolben" },
  how: [
    "Wiege den Griff, und das Ritzel dreht sich in die eine Richtung, dann zurück. Seine Zähne schieben gleichzeitig an den Zähnen beider Zahnstangen. Die linke Zahnstange geht nach unten, während die rechte nach oben geht. Dann tauschen sie.",
    "Jede Zahnstange ist mit einer Stange und einer Scheibe verbunden, Kolben genannt, die in ein Rohr passt. Geht ein Kolben nach unten, drückt er Luft aus seinem Rohr. Geht er nach oben, saugt er Luft ein. Die beiden Pumpen arbeiten immer abwechselnd, sodass immer eine von ihnen Luft drückt.",
    "Probiere Kurz aus, dann Lang. Sieh, wie weit die Scheiben in den Rohren gleiten. Wähle Geschlossen, um die Pumpen so zu sehen, wie sie von außen aussehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt das Ritzel, den gebogenen Griff und die beiden Zahnstangen, die rechte höher als die linke. Die Rückplatte und der Sockel, die Führungsschienen hinter den Zahnstangen, die Stangen, Scheiben und Rohre der Pumpen, die Größen und die Zahl der Zähne sind erfunden. Die Wahl, wie weit der Griff schwingt, wurde hinzugefügt, um zu zeigen, was sie verändert.",
  values: {},
  text: "Durch eine Schwingbewegung des Griffs wird die Bewegung vom Ritzel auf die Zahnstangen übertragen. Das wird zum Betrieb kleiner Luftpumpen für wissenschaftliche Versuche verwendet."
});
