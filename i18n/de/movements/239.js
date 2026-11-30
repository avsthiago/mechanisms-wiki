M507.tr(239, {
  title: "Sperren für ein Stirnrad",
  lede: "Zwei schwingende Stäbe ruhen in den Zähnen eines Zahnrads. Jeder lässt das Rad in eine Richtung drehen und hindert es am Zurückgehen. Es sind zwei Arten, dieselbe Sorte Klinke zu bauen.",
  alt: "Ein Zahnrad mit eckigen Zähnen dreht sich auf einer Welle in einer aufrechten Platte. Ein gebogener Arm, links angelenkt, und ein gerader Stab, rechts angelenkt, reichen beide über die Oberseite des Rades, und jeder hat eine spitze Nase, die in eine Lücke zwischen den Zähnen fällt.",
  parts: {
    wheel: { name: "Zahnrad", note: "Ein gewöhnliches Zahnrad mit eckigen Zähnen. Der dunkle Streifen zeigt, wie weit es sich gedreht hat." },
    pull: { name: "Gebogener Arm", note: "Links angelenkt. Seine Nase hakt in eine Lücke und wird gezogen, wenn das Rad zurückgehen will. Er wird rot, solange er hält." },
    push: { name: "Gerader Stab", note: "Rechts angelenkt. Seine Nase wird zum Gelenk hin zurückgeschoben, wenn das Rad zurückgehen will. Er wird rot, solange er hält." }
  },
  controls: { use: { label: "Sperren auf dem Zahnrad", options: { both: "Beide", pull: "Gebogener Arm", push: "Gerader Stab" } } },
  readouts: { hand: "Hand versucht", gear: "Zahnrad dreht sich" },
  how: [
    "Das Zahnrad wird gegen den Uhrzeigersinn gedreht, wie von einer Hand. Jeder Zahn hebt beim Vorbeigehen die Nasen der beiden Sperren, und sie fallen mit einem Klick in die nächste Lücke. Dann versucht die Hand, das Zahnrad zurückzudrehen, im Uhrzeigersinn. Es bleibt fast sofort stehen. Die Anzeigen zeigen ein Minuszeichen für den Uhrzeigersinn.",
    "Die beiden Sperren halten auf verschiedene Weise. Der gebogene Arm ist unten links von seiner Nase angelenkt. Will das Rad zurückgehen, zieht ein Zahn die Nase vom Gelenk weg, und das zieht die Nase nur tiefer in die Lücke. Der gerade Stab ist rechts angelenkt. Ein Zahn schiebt seine Nase geradewegs zum Gelenk zurück, und ein Stab kann nicht kürzer werden, darum klemmt er.",
    "Gegen den Uhrzeigersinn ist es anders. Dort schiebt ein Zahn jede Nase in die andere Richtung, und die Nase kann hinauf und darüber schwingen. Probiere den gebogenen Arm allein aus, dann den geraden Stab allein. Jeder hält das Zahnrad für sich."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur das Zahnrad und die beiden Sperren. Die aufrechte Platte, die Gelenkstifte und die Zähnezahl sind erfunden, und die Formen der Nasen wurden angepasst, damit jede flach in einer Lücke sitzt. Eine abgeschaltete Sperre wird einfach weggenommen.",
  values: {},
  text: "Eine Anordnung von Sperren für ein Stirnrad."
});
