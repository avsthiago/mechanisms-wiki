M507.tr(118, {
  title: "Den Hub verdoppeln",
  lede: "Ein kleines Zahnrad läuft zwischen zwei Stangen mit Zähnen, den Zahnstangen. Die untere Zahnstange ist fest, die obere kann gleiten. Wird das Zahnrad weitergeschoben, bewegt sich die obere Zahnstange doppelt so weit wie die Mitte des Zahnrads. Ein kurzer Schub gibt einen langen Hub.",
  alt: "Ein Zahnrad sitzt zwischen einer langen Zahnstange oben und einer kürzeren Zahnstange unten. Eine schräge Stange von links ist mit der Mitte des Zahnrads verbunden. Ganz links schwingt eine Kurbel mit einem Zapfen die Stange. Alles steht vor einer senkrechten Platte.",
  parts: {
    crank: { name: "Kurbel", note: "Ein Arm, der sich auf einer Welle in der Platte dreht. Sein Zapfen läuft im Kreis und schiebt die Stange." },
    rod: { name: "Pleuel", note: "Eine Stange vom Kurbelzapfen zur Mitte des Zahnrads. Sie schiebt das Zahnrad an den Zahnstangen hin und her." },
    pinion: { name: "Zahnrad", note: "Das kleine Zahnrad. Es wird von der Stange getragen und rollt an der festen Zahnstange entlang, deshalb dreht es sich, während es sich bewegt. Der rote Streifen zeigt die Drehung." },
    fixrack: { name: "Feste Zahnstange", note: "Die untere Stange mit Zähnen. Sie bewegt sich nie. Sie lässt das Zahnrad drehen, wenn es an ihr entlanggeschoben wird." },
    toprack: { name: "Gleitende Zahnstange", note: "Die obere Stange mit Zähnen. Sie gleitet in einer Führung und bewegt sich doppelt so weit wie die Mitte des Zahnrads. Achte auf sie." }
  },
  controls: { throw: { label: "Kurbelarm", options: { "30": "Kurz", "60": "Mittel", "90": "Lang" } } },
  readouts: { g: "Mitte des Zahnrads", t: "Obere Zahnstange" },
  how: [
    "Die Kurbel schiebt die Stange, und die Stange trägt das Zahnrad hin und her. Das Zahnrad rollt auf der festen unteren Zahnstange, deshalb dreht es sich, während es geht. Seine oberen Zähne schieben die obere Zahnstange weiter.",
    "Denk dir, die Mitte des Zahnrads bewegt sich ein Stück. Die Oberseite eines rollenden Zahnrads bewegt sich doppelt so schnell wie seine Mitte. Die obere Zahnstange geht also doppelt so weit wie die Mitte des Zahnrads, in dieselbe Richtung. Vergleiche die beiden Anzeigen: Eine ist immer das Doppelte der anderen.",
    "Probiere Kurz aus, dann Lang. Die Mitte des Zahnrads wandert jedes Mal weiter, und die obere Zahnstange immer doppelt so weit."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur die Stange, das Zahnrad und die beiden Zahnstangen. Die Kurbel, die senkrechte Platte, der Führungsstreifen über der gleitenden Zahnstange, der Sockel unter der festen Zahnstange und alle Maße und Zähnezahlen sind erfunden. Die Wahl des Kurbelarms wurde hinzugefügt, um die Verdopplung bei verschiedenen Hüben zu zeigen.",
  text: "Eine Möglichkeit, die Hublänge einer Kolbenstange oder den Kurbelradius zu verdoppeln. Ein Ritzel, das sich auf einer am Pleuel befestigten Spindel dreht, greift in eine feste Zahnstange ein. Eine andere Zahnstange, von einer Führungsstange oben getragen und in die gegenüberliegende Seite des Ritzels eingreifend, kann sich frei vor und zurück bewegen. Da nun das Pleuel dem Ritzel die volle Hublänge mitteilt, würde es die obere Zahnstange denselben Weg zurücklegen lassen, wenn die untere Zahnstange ebenso beweglich wäre; da diese aber fest ist, wird das Ritzel zum Drehen gebracht, und folglich legt die obere Zahnstange den doppelten Weg zurück."
});
