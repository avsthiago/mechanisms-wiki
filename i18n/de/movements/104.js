M507.tr(104, {
  title: "Schnecke, Rad und Schlitten",
  lede: "Eine lange Schraube, die Schnecke, liegt quer über einem Zahnrad. Dreh die Schnecke, und das Zahnrad dreht sich langsam. Dreh stattdessen das Zahnrad, und es wandert an der Schnecke entlang und nimmt seinen Schlitten mit. So bewegen Drehbänke ein Schneidwerkzeug in kleinen, genauen Schritten.",
  alt: "Eine lange waagerechte Schraube, an beiden Enden gehalten. Darunter steht ein Zahnrad mit einem roten Zahn auf einem senkrechten Pfosten. Der Pfosten ist an einem Block befestigt, der auf einem langen Bett mit kurzen Strichen gleiten kann.",
  parts: {
    screw: { name: "Schnecke", note: "Eine lange Schraube mit einem Handrad an einem Ende. Ihr Gewinde sitzt in den Lücken zwischen den Zähnen des Schneckenrads." },
    wheel: { name: "Schneckenrad", note: "Ein Zahnrad unter der Schnecke. Achte auf den roten Zahn, um zu sehen, wie weit es sich gedreht hat." },
    slide: { name: "Schlitten", note: "Ein Block mit einem Pfosten, der das Rad hält. Er läuft am Bett entlang. Der rote Zeiger zeigt auf den Strichen, wo er ist." }
  },
  controls: { drive: { label: "Drehen", options: { screw: "Die Schnecke", wheel: "Das Schneckenrad" } } },
  speed: { label: "Drehgeschwindigkeit" },
  readouts: { in: "Schnecke", wh: "Schneckenrad", sl: "Schlitten" },
  how: [
    "Dreh die Schnecke. Ihr Gewinde gleitet seitlich unter dem Schneckenrad vorbei, und jeder Gewindegang schiebt einen Zahn weiter. Das Schneckenrad dreht sich, aber nur um einen Zahn bei jeder Umdrehung der Schnecke. Der Schlitten bewegt sich nicht.",
    "Dreh jetzt stattdessen das Schneckenrad. Die Schnecke kann sich nicht drehen, deshalb muss das Schneckenrad an ihrem Gewinde entlangklettern, wie ein Zahnrad, das auf einer Zahnstange rollt. Der Schlitten geht mit. Eine ganze Umdrehung des Schneckenrads bewegt den Schlitten um die Länge seines Umfangs.",
    "Probiere aus, erst die Schnecke zu drehen, dann das Schneckenrad, und achte jedes Mal auf den Schlitten und den roten Zahn. Wenn der Schlitten das Ende der Schraube erreicht, dreht sich alles andersherum."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Bett, die beiden Pfosten, die die Schnecke halten, das Handrad, die Striche auf dem Bett, die Maße und die Zahl der Zähne sind erfunden. Brown sagt nicht, welches Teil festgehalten wird. Hier wird der Schlitten festgehalten, wenn sich die Schnecke dreht, und die Schnecke, wenn sich das Schneckenrad dreht. Das Schneckenrad hat wie gezeichnet einfache gerade Zähne. Ein echtes hat schräge, hohle Zähne.",
  values: { " turns": " Umdrehungen", " rpm": " U/min" },
  text: "Hier wird das Rad durch die Drehung der Schraube gedreht, oder der Schlitten wird durch die Drehung des Rades geradlinig bewegt. Verwendet bei Gewindeschneid- und Leitspindeldrehbänken."
});
