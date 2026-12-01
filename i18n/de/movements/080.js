M507.tr(80, {
  title: "Hakenklinken bewegen eine Zahnstange",
  lede: "Ein Hebel wippt hin und her, und eine gezahnte Stange steigt in kleinen Schritten nach oben. Zwei Haken hängen am Hebel und heben die Stange abwechselnd an. Das Wippen wird in einen geraden Schub in eine Richtung verwandelt.",
  alt: "Eine aufrechte Stange mit Sägezähnen an beiden Kanten und einem langen Schlitz in der Mitte. Dahinter wippt ein waagerechter Hebel mit je einer Kugel an den Enden auf einem Stift, der durch den Schlitz geht. Zwei Hakenstangen hängen am Hebel und kreuzen sich vor der Stange, jede hakt in die Zähne an der abgewandten Kante.",
  parts: {
    lever: { name: "Wipphebel", note: "Wippt auf einem festen Stift. Die schweren Kugeln an seinen Enden halten ihn gleichmäßig in Schwung." },
    bar: { name: "Zahnstange", note: "Eine Stange mit Zähnen der Länge nach, eine Zahnstange. Sie hat Zähne an beiden Kanten und einen Schlitz in der Mitte. Der Stift des Hebels geht durch den Schlitz, die Stange kann also an ihm vorbei nach oben gleiten." },
    pawl: { name: "Hakenklinken", note: "Jeder Haken, eine Sperrklinke, hängt an einem Ende des Hebels und reicht quer zu den Zähnen an der abgewandten Kante. Solange er die Stange hebt, wird er rot." }
  },
  controls: { swing: { label: "Ausschlag des Hebels", presets: { "4": "Winzig", "9": "Klein", "16": "Weit" } } },
  speed: { label: "Wipp-Geschwindigkeit", unit: " pro Minute" },
  readouts: { in: "Hebel", out: "Zahnstange" },
  how: [
    "Jeder Zahn der Stange hat eine flache Unterseite und eine schräge Oberseite. An jedem Ende des Hebels hängt ein Haken. Die beiden Haken kreuzen sich und fassen die Zähne an der abgewandten Kante der Stange.",
    "Wenn das rechte Ende des Hebels steigt, hebt sein Haken die Stange an dem Zahn, den er hält. Gleichzeitig geht das linke Ende nach unten. Sein Haken gleitet die schrägen Zähne hinunter und fällt unter einen tieferen. Dann wippt der Hebel zurück, und die Haken tauschen die Aufgaben. So steigt die Stange bei jedem Schwung und rutscht nie zurück.",
    "Achte darauf, welcher Haken rot wird. Wenn die Zähne zu Ende sind, werden die Haken abgehoben, und die Stange fällt zurück, um von vorn zu beginnen. Probiere Winzig aus. Die Haken erreichen den nächsten Zahn nicht, also bleibt die Stange stehen. Probiere dann Weit aus und vergleiche."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Platte, die Halterung des Stifts, die Führungen am Fuß der Stange, die Größen und die Zähnezahl sind erfunden. Die Führungen halten die Stange leicht, sodass sie zwischen den Hüben an Ort und Stelle bleibt. Das Abheben der Haken und das Zurückfallen der Stange am Ende wurden hinzugefügt, damit das Modell ohne Halt laufen kann.",
  text: "Die geradlinige Bewegung wird der geschlitzten Stange A durch das Schwingen des Hebels C mittels der beiden Hakenklinken erteilt, die abwechselnd in die Zähne der geschlitzten Zahnstange A fallen."
});
