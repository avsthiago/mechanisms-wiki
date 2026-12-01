M507.tr(264, {
  title: "Zwei Schneckenräder auf einer Schnecke",
  lede: "Eine Schnecke dreht zwei gleich große Räder nebeneinander. Ein Rad hat einen Zahn mehr als das andere, also dreht es sich ein klein wenig langsamer. Die beiden driften langsam auseinander, und so kann man eine sehr große Zahl von Umdrehungen zählen.",
  alt: "Zwei große gezahnte Räder stehen nebeneinander auf einer waagerechten Welle, von der Kante gesehen. Eine dicke Schnecke liegt quer über beiden. Zwei dünne Zeiger stehen neben den Rädern von der Welle auf, einer an jedem Rad.",
  parts: {
    worm: { name: "Schnecke", note: "Eine dicke Schraube, die quer über den Oberseiten beider Räder liegt. Ein Zahnrad, das eine solche Schraube dreht, heißt Schneckenrad. Jede Umdrehung rückt jedes Rad um einen Zahn weiter." },
    w1: { name: "Festes Schneckenrad", note: "An der Welle befestigt. Sein Zeiger sitzt am fernen Ende der Welle." },
    w2: { name: "Loses Schneckenrad", note: "Dreht sich frei auf der Welle. Es hat einen Zahn mehr, also ist es ein wenig langsamer. Sein Zeiger sitzt auf einem Rohr, das aus dem Rad kommt." }
  },
  controls: { n2: { label: "Loses Schneckenrad", options: { "20": "Gleiche Zähne", "21": "Ein Zahn mehr" } } },
  speed: { label: "Drehzahl der Schnecke" },
  readouts: { t: "Schnecke", g: "Abstand" },
  how: [
    "Dreh die Schnecke, und beide Räder kriechen in dieselbe Richtung. Jede Umdrehung der Schnecke rückt jedes Rad um einen Zahn weiter. Zuerst stehen die zwei Zeiger beieinander.",
    "Ein Zahn ist beim Rad mit mehr Zähnen ein kleinerer Schritt, weil seine Zähne enger stehen. Also bleibt dieses Rad bei jeder Umdrehung ein wenig zurück. Der Abstand zwischen den Zeigern wächst jedes Mal um denselben kleinen Betrag. Es braucht so viele Umdrehungen der Schnecke, wie das Produkt beider Zähnezahlen beträgt, bis ein Rad eine ganze Umdrehung gewinnt.",
    "Probiere Gleiche Zähne, dann trennen sich die Zeiger nie. Probiere dann Ein Zahn mehr und sieh zu, wie der Abstand wächst. Sieh von der Seite, um die Zeiger zu sehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown nimmt Räder mit 100 und 101 Zähnen; dieses Modell nimmt weit weniger, damit man das Auseinanderdriften in Minuten sehen kann. Die Ständer, der Sockel und die Größen sind erfunden. Wie Brown sagt, sind die Räder gleich groß, also stehen die Zähne des losen Rads etwas enger als das Gewinde der Schnecke. Ein echtes Paar würde die Zähne passend schneiden.",
  values: { " turns": " Umdrehungen", " turn": " Umdrehung" },
  text: "Zwei Schneckenräder von gleichem Durchmesser, aber das eine hat einen Zahn mehr als das andere, beide im Eingriff mit derselben Schnecke. Angenommen, das erste Rad habe 100 Zähne und das zweite 101, so gewinnt ein Rad eine Umdrehung gegenüber dem anderen während des Durchgangs von 100 x 101 Zähnen eines der beiden Räder durch die Ebene der Mittelpunkte, oder während 10.100 Umdrehungen der Schnecke."
});
