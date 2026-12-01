M507.tr(119, {
  title: "Endlose Zahnstange",
  lede: "Ein kleines Zahnrad dreht sich gleichmäßig in eine Richtung, und doch gleitet die lange Stange daneben nach rechts und dann zurück nach links. Das Zahnrad läuft oben an der Stange entlang, um ihr Ende herum und unten wieder zurück. So wird eine gleichmäßige Drehung zu einem Schub hin und her.",
  alt: "Eine lange flache Stange mit runden Enden hat Zähne rundherum an ihrem Rand. Sie sitzt zwischen einem oberen und einem unteren Balken, mit einer Stange, die aus jedem Ende ragt. Ein kleines Zahnrad greift in die Zähne oben an der Stange. Seine Welle läuft durch einen langen Schlitz in einer senkrechten Stange.",
  parts: {
    pinion: { name: "Ritzel", note: "Das kleine Zahnrad. Es dreht sich die ganze Zeit in dieselbe Richtung. Achte auf den roten Streifen, um seine Umdrehungen zu zählen." },
    rack: { name: "Endlose Zahnstange", note: "Eine lange Stange mit Zähnen rundherum an ihrem Rand und einer Stange an jedem Ende. Sie gleitet in zwei Pfosten nach links und rechts. Sie kann sich nicht drehen." },
    bar: { name: "Schlitzstange", note: "Sie steht still. Die Welle des Ritzels gleitet in ihrem Schlitz auf und ab, damit das Ritzel von der Oberseite der Zahnstange zur Unterseite wechseln kann." }
  },
  controls: { dir: { label: "Ritzel dreht sich", options: { ccw: "Gegen den Uhrzeigersinn", cw: "Im Uhrzeigersinn" } } },
  readouts: { turns: "Ritzel", pos: "Stange" },
  how: [
    "Das kleine Zahnrad, das Ritzel, dreht sich gleichmäßig. Es greift in die Zähne oben an der Zahnstange. Oben schiebt es die Zahnstange in die eine Richtung.",
    "Am Ende der Zahnstange rollt das Ritzel um das gebogene Ende. Seine Welle gleitet im Schlitz nach unten zur Unterseite. Unten schiebt dieselbe Drehung die Zahnstange in die andere Richtung. Das Ritzel ändert nie seine Richtung, aber die Zahnstange geht hinaus und kommt zurück. Eine Stange an jedem Ende hält sie auf gerader Bahn.",
    "Probiere Gegen den Uhrzeigersinn aus, dann Im Uhrzeigersinn. Sieh, in welche Richtung sich die Stange bewegt, solange das Ritzel oben läuft."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die zwei Pfosten, der obere Balken, der Sockel und alle Maße und Zähnezahlen sind erfunden. Die beiden Löcher, die Brown in der Zahnstange zeichnet, wurden weggelassen. Die Stangen sind an der Rückseite der Zahnstange befestigt, damit das Ritzel vor ihnen um ihre Enden herumlaufen kann. Die Welle des Ritzels wird nur vom Schlitz gehalten, wie Brown es beschreibt. Die Zähne um die gebogenen Enden sind gleichmäßig entlang der Schleife verteilt, sie greifen also gut ineinander, sind aber keine genauen Zahnradzähne.",
  values: { " turns": " Umdrehungen" },
  text: "Hin- und hergehende geradlinige Bewegung der Stange, die die längliche endlose Zahnstange trägt, erzeugt durch die gleichförmige Drehbewegung des Ritzels, das abwechselnd oberhalb und unterhalb der Zahnstange arbeitet. Die Welle des Ritzels bewegt sich in der Schlitzstange auf und ab und wird von ihr geführt."
});
