M507.tr(54, {
  title: "Sternrad",
  lede: "Ein kleines Zahnrad dreht sich gleichmäßig in eine Richtung, doch das große Rad dreht sich erst in die eine Richtung und dann wieder zurück. Das kleine Zahnrad arbeitet an der Vorderseite eines Ringes aus Stäben, rutscht dann durch eine Lücke und arbeitet an der Rückseite. Mangeln, Maschinen, die nasse Wäsche zwischen Walzen pressen, nutzten das, um den Stoff hin und her zu rollen.",
  alt: "Ein großes aufrechtes Rad mit vier Speichen und einem Ring aus Stäben rund um seinen Rand, wie die Sprossen einer Leiter, die zu einem Kreis gebogen ist. Ein kleines Zahnrad unten liegt quer über dem Ring, seine Welle zeigt nach unten durch eine geschlitzte Platte zu einer Kurbel. Im Ring gibt es eine Lücke, wo keine Stäbe sind.",
  parts: {
    pinion: { name: "Ritzel", note: "Das kleine Zahnrad. Es dreht sich immer in dieselbe Richtung. Seine Zähne fassen die Stäbe des Rings, zuerst von vorn und später von hinten." },
    wheel: { name: "Sternrad", note: "Das große Rad. Es dreht sich in eine Richtung, hält an und dreht sich zurück." },
    bars: { name: "Stabring", note: "Stäbe wie Speichen zwischen zwei Rändern. Es gibt eine Lücke, in der ein paar Stäbe fehlen. Achte darauf, wie das Ritzel um den letzten Stab herum in die Lücke geht." },
    guide: { name: "Geschlitzte Platte", note: "Sie steht still. Die Welle des Ritzels gleitet in ihrem Schlitz hin und her, damit das Ritzel von der Vorderseite des Rings zur Rückseite wechseln kann." },
    crank: { name: "Kurbel", note: "Der Griff, der das Ritzel dreht. In einer echten Maschine würde ein Motor oder ein Wasserrad das tun." }
  },
  controls: { ring: { label: "Stabring", options: { full: "Fast ganz herum", half: "Halb herum" } } },
  readouts: { in: "Ritzel", out: "Rad" },
  how: [
    "Dreh die Kurbel, und das kleine Zahnrad, Ritzel genannt, dreht sich mit. Es liegt quer über dem Ring, mit seinen Zähnen zwischen den Stäben. An der Vorderseite des Rings schiebt es die Stäbe seitlich, sodass sich das Rad dreht.",
    "Wenn der letzte Stab das Ritzel erreicht, schwingt das Ritzel um diesen Stab herum in die Lücke und kommt hinter dem Ring wieder heraus. Jetzt schieben seine Zähne an der Rückseite der Stäbe. Es dreht sich immer noch in dieselbe Richtung, aber die Rückseite der Stäbe bewegt sich in die entgegengesetzte Richtung, deshalb geht das Rad zurück. Ein Minuszeichen in der Anzeige bedeutet die andere Richtung. Die Welle des Ritzels gleitet im Schlitz der grünen Platte, um die Seite zu wechseln.",
    "Probiere Fast ganz herum aus, dann Halb herum. Achte darauf, wie weit sich das Rad dreht, bevor es zurückgeht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet den Ring ohne Lücke, aber das Ritzel braucht eine, um von der Vorderseite zur Rückseite zu kommen, deshalb wurde eine Lücke geschnitten und der äußere Rand dort geteilt. Brown zeichnet links auch ein zweites kleines Zahnrad; die Zeichnung zeigt nicht, was es tut, deshalb ist es weggelassen. Die Kurbel, die geschlitzte Platte, der Pfosten hinter dem Rad, der Sockel, die Größen und die Zahl der Stäbe sind erfunden. Der halbe Ring wurde hinzugefügt, um zu zeigen, was die Länge des Rings ändert.",
  values: {},
  text: "Mangel oder Sternrad, zur Erzeugung einer abwechselnden Drehbewegung."
});
