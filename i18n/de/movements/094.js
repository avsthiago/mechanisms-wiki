M507.tr(94, {
  title: "Verstellbare Kurbel",
  lede: "Zwei Platten drehen sich zusammen auf einer Welle, und ein Bolzen läuft durch beide. Eine Platte hat Schlitze, die von der Mitte nach außen zeigen. Die andere hat eine Spiralnut. Drehst du eine Platte ein wenig gegen die andere, gleitet der Bolzen nach innen oder außen, und die Kurbel wird länger oder kürzer, während sie sich weiterdreht.",
  alt: "Zwei runde Platten auf einer Welle, von vorn gesehen. Die vordere Platte hat sechs Speichen mit je einem Schlitz. Durch die Lücken sieht man eine Platte dahinter mit einer dunklen Spiralnut. Ein roter Bolzen steckt in einem Schlitz und in der Nut, und eine Stange verbindet ihn mit einem Schieber auf einer geraden Führung.",
  parts: {
    slots: { name: "Platte mit Schlitzen", note: "Die vordere Platte. Jede ihrer sechs Speichen hat einen Schlitz, der von der Mitte nach außen zeigt. Sie sitzt fest auf der Welle. Die kleine blaue Marke an ihrem Rand zeigt, wie sie sich dreht." },
    spiral: { name: "Spiralplatte", note: "Die hintere Platte mit einer Spiralnut, die ganz durch sie hindurch geschnitten ist. Die dunkle Marke an ihrem Rand zeigt, wie weit sie sich gegen die vordere Platte gedreht hat." },
    bolt: { name: "Bolzen", note: "Er steckt zugleich in einem Schlitz und in der Nut. Achte darauf, wie er in seinem Schlitz entlangwandert, während die Nut vorbeizieht." },
    link: { name: "Stange und Schieber", note: "Die Stange verbindet den Bolzen mit einem Schieber auf einer geraden Führung. Der Schieber zeigt, wie weit die Kurbel schiebt." }
  },
  controls: { m: { label: "Spiralplatte", options: { auto: "Dreht sich langsam", short: "Festgehalten, kurze Kurbel", mid: "Festgehalten, mittel", long: "Festgehalten, lange Kurbel" } } },
  readouts: { r: "Kurbelradius", k: "Hub" },
  how: [
    "Der Bolzen läuft durch einen Schlitz in der vorderen Platte und durch die Nut in der hinteren Platte. Der Schlitz ist eine gerade Linie von der Mitte nach außen. Die Nut ist eine Spirale, die sich nach außen windet. Der Bolzen kann nur dort sitzen, wo sich beide kreuzen.",
    "Hier dreht sich die hintere Platte langsam gegen die vordere. Achte darauf, wie die dunkle Marke an der blauen vorbeigleitet. Die Kreuzung wandert den Schlitz entlang, und der Bolzen geht mit. Der Bolzen ist der Kurbelzapfen, sein Abstand von der Mitte ist also die Länge der Kurbel. Der Schieber bewegt sich bei jeder Umdrehung doppelt so weit.",
    "Wenn die beiden Platten zusammengehalten werden, hat die Kurbel eine feste Länge. Probiere Festgehalten, kurze Kurbel aus, dann Festgehalten, lange Kurbel, und vergleiche den Hub des Schiebers."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur die Platten und den Bolzen. Die Welle, der Ständer, die Stange und der Schieber sind erfunden, um zu zeigen, was die Kurbel bewirkt. Die Spirale macht hier eine Windung, wo die Zeichnung mehrere zeigt, damit der Bolzen die Nut immer an einer Stelle trifft. Das langsame Drehen der Spiralplatte wurde hinzugefügt, um die Verstellung zu zeigen. Wie die beiden Platten gegeneinander festgehalten werden, ist nicht dargestellt.",
  text: "Verstellbare Kurbel, zwei kreisrunde Platten, die sich um denselben Mittelpunkt drehen. In die eine ist eine Spiralnut geschnitten, in der anderen liegen mehrere Schlitze, die vom Mittelpunkt ausstrahlen. Wenn man eine dieser Platten um ihren Mittelpunkt dreht, bewegt sich der unten in der Abbildung gezeigte Bolzen, der durch die Spiralnut und die radialen Schlitze hindurchgeht, zum Mittelpunkt der Platten hin oder von ihm weg."
});
