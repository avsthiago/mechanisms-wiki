M507.tr(278, {
  title: "Fangvorrichtung eines Aufzugs",
  lede: "Eine Aufzugsplattform fährt zwischen zwei Pfosten mit Sägezähnen auf und ab. Reißt ihr Seil, springen zwei Haken, Haltesperrklinken genannt, in die Zähne. Die Plattform fällt nur ein kurzes Stück und hängt dann sicher.",
  alt: "Zwei hohe Pfosten mit Sägezähnen an den Innenkanten. Dazwischen hängt ein Plattformrahmen an einem Seil über einen langen Stift. Eine gebogene Feder sitzt unter dem oberen Teil des Rahmens, und zwei Winkelhebel verbinden den Stift mit zwei kurzen Stäben, die den Zähnen zugewandt sind.",
  parts: {
    platform: { name: "Plattform", note: "Der obere Teil der Aufzugsplattform. Er gleitet zwischen den Pfosten auf und ab." },
    posts: { name: "Gezahnte Pfosten", note: "Zwei feste Pfosten mit Sägezähnen an den Innenkanten. Jeder Zahn hat eine flache Oberseite, auf der ein Haken aufsetzen kann." },
    pin: { name: "Seil und Stift", note: "Das Seil ist an einem langen Stift festgebunden, der durch den oberen Teil der Plattform nach unten geht. Solange das Seil zieht, bleibt der Stift oben." },
    spring: { name: "Feder", note: "Ein gebogener Stahlstreifen unter dem oberen Teil der Plattform. Er drückt den Stift ständig nach unten." },
    levers: { name: "Winkelhebel", note: "Jeder ist an einer Ecke geknickt, das nennt man Winkelhebel. Er dreht sich auf einem Stift. Ein Ende wird vom Stift bewegt, das andere bewegt einen Haken." },
    pawls: { name: "Haltesperrklinken", note: "Zwei kurze Stäbe, die die Plattform oben halten. Sie gleiten in Schlitzen in den Seiten der Plattform. Achte auf sie, wenn das Seil reißt." }
  },
  controls: { rope: { label: "Seil", options: { whole: "Ganz", cut: "Gerissen" } } },
  speed: { label: "Auf und ab", unit: " pro Minute" },
  readouts: { c: "Haken", d: "Fall" },
  how: [
    "Das Seil hält die Plattform an einem Stift. Der Stift zieht gegen eine gebogene Feder nach oben. Sein unteres Ende hält die inneren Enden von zwei Winkelhebeln oben. So halten die äußeren Enden die beiden Haltesperrklinken eingezogen, weg von den Zähnen.",
    "Reißt das Seil, zieht nichts mehr den Stift nach oben. Die Feder drückt ihn nach unten. Die Hebel drehen sich, und ihre unteren Enden schieben die Haltesperrklinken seitlich in die Zähne. Die Plattform beginnt zu fallen, aber jede Klinke setzt auf der flachen Oberseite des nächsten Zahns unter ihr auf.",
    "Der Fall ist nie länger als die Lücke zwischen zwei Zähnen. Probiere aus, das Seil zu verschiedenen Zeitpunkten reißen zu lassen, und lies ab, wie weit sie fällt. Dann flicke das Seil, und die Haltesperrklinken ziehen sich wieder ein."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Boden der Plattform, die Halter, die die Hebel tragen, und der Untergrund wurden hinzugefügt. Die Größen, der Zahnabstand und der Weg der Plattform sind erfunden. In der Zeichnung treffen die Hebelenden einfach auf den Stift. Hier laufen sie auf zwei kleinen Querstiften in Schlitzen, damit sie schwingen können.",
  values: { "pulled in": "eingezogen", "pulling in": "zieht ein", "holding": "haltend", "pushed out": "ausgefahren", " cm": " cm" },
  text: "C. R. Otis' Fangvorrichtung für die Plattform einer Hebevorrichtung. A sind die feststehenden Ständer, und B ist der obere Teil der Plattform, der zwischen ihnen arbeitet. Das Seil, a, an dem die Plattform hochgezogen wird, ist durch einen Stift, b, und eine Feder, c, befestigt, und der Stift ist durch zwei Kniehebel mit zwei Sperrklinken, d, verbunden, die in Sperrzähne eingreifen, die an den Ständern, A, befestigt sind. Das Gewicht der Plattform und die Spannung des Seils halten die Sperrklinken beim Heben oder Senken der Plattform außer Eingriff mit den Sperrzähnen, aber im Fall eines Seilbruchs drückt die Feder, c, den Stift, b, und die damit verbundenen Enden der Hebel nach unten und drückt so die Sperrklinken in die Sperrzähne und hält das Absinken der Plattform auf."
});
