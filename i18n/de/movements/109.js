M507.tr(109, {
  title: "Gewindeschneiden mit Leitspindel",
  lede: "Eine lange Leitspindel zieht einen kleinen Schlitten gleichmäßig am Gestell entlang. Der Schlitten trägt einen Stahl, der in eine Stange neben ihm ein Gewinde ritzt. Die Zahnräder unten bestimmen, wie dicht die neuen Gewindegänge beieinanderliegen.",
  alt: "Zwei senkrechte Schrauben zwischen einem oberen Balken und einer breiten Grundplatte. Die linke ist eine dicke Leitspindel mit einem kleinen Block darauf. Ein Arm vom Block trägt einen roten Stahl zur rechten Stange, die über dem Stahl ein dunkles Spiralgewinde hat. Zahnräder unten verbinden die beiden.",
  parts: {
    guide: { name: "Leitspindel", note: "Eine lange, dicke Schraube. Sie dreht das Zahnrad an ihrem Fuß und zieht beim Drehen den Schlitten mit." },
    blank: { name: "Zu schneidende Stange", note: "Eine glatte Stange, vom zweiten Zahnrad gedreht. Die dunkle Spirale darauf ist das Gewinde, das der Stahl bisher geschnitten hat." },
    carriage: { name: "Schlitten", note: "Ein Block mit einem Zahn, der in die Leitspindel passt. Er kann sich nicht drehen, deshalb gleitet er weiter, während sich die Spindel dreht. Sein Arm trägt den Stahl zur Stange hinüber." },
    cutter: { name: "Drehstahl", note: "Ein scharfes Werkzeug, das gegen die Stange gehalten wird. Achte darauf: Er bewegt sich mit gleichbleibender Geschwindigkeit weiter und zeichnet das Gewinde hinter sich." }
  },
  controls: { wheels: { label: "Wechselräder", options: { fine: "Kleines Zahnrad an der Stange", same: "Gleich groß", coarse: "Großes Zahnrad an der Stange" } } },
  speed: { label: "Leitspindel" },
  readouts: { turns: "Stange", pitch: "Gewinde" },
  how: [
    "Die Leitspindel dreht sich, und ein Zahn am Schlitten sitzt in ihrem Gewinde. Der Schlitten kann sich nicht drehen, deshalb wird er an der Spindel entlanggezogen. Sein Arm trägt den Stahl mit gleichbleibender Geschwindigkeit neben der Stange nach unten.",
    "Zwei Zahnräder am Fuß lassen die Stange mit der Spindel drehen. Während sich die Stange dreht, bewegt sich der Stahl an ihr entlang, deshalb zeichnet der Stahl eine Spirale. Der Weg, den der Stahl bei einer Umdrehung der Stange zurücklegt, ist der Abstand zwischen den Gewindegängen. Wenn der Stahl das Ende erreicht, wird er zurückgezogen, und eine neue Stange beginnt.",
    "Ein großes Zahnrad an der Stange lässt sie langsam drehen, deshalb geht der Stahl bei jeder Umdrehung weit, und die Gewindegänge liegen weit auseinander. Ein kleines Zahnrad macht das Gegenteil. Probiere die drei Möglichkeiten aus und vergleiche die dunklen Spiralen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der obere Balken, die Grundplatte, die Führungsstange, die den Schlitten am Drehen hindert, der Zahn, die Maße und die Zähnezahlen der Zahnräder sind erfunden. Brown zeichnet die beiden Zahnräder als ein breites Zahnrad. Hier greifen sie direkt ineinander, deshalb windet sich das neue Gewinde in die entgegengesetzte Richtung wie das Leitgewinde. Echte Maschinen fügen ein drittes Zahnrad hinzu, um das zu beheben. Der Stahl wird zurückgezogen und der Schlitten wieder hochgekurbelt, um eine neue Stange zu beginnen, was Brown nicht zeigt. Die Wahl der Zahnräder wurde hinzugefügt, um zu zeigen, was sie ändert.",
  values: { " turns": " Umdrehungen" },
  text: "Die Drehung der Schraube auf der linken Seite erzeugt eine gleichförmige geradlinige Bewegung eines Schneidstahls, der ein weiteres Schraubengewinde schneidet. Die Steigung der zu schneidenden Schraube lässt sich ändern, indem man die Größe der Räder am Ende des Gestells wechselt."
});
