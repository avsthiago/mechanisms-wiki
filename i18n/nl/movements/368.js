M507.tr(368, {
  title: "Een spiraal tekenen op een cilinder",
  lede: "Een kruk draait een cilinder en schuift tegelijk een tekenpunt er langs omlaag. Het punt tekent een lijn die als de draad van een schroef om de cilinder kronkelt. Omdat een kruk beide aandrijft, blijven draaien en schuiven altijd gelijk op.",
  alt: "Op een tafel draait een kruk een horizontale as met een recht tandwiel en een kegeltandwiel. Het kegeltandwiel draait een plat kegeltandwiel met een staande as, die door de tafel omlaag loopt naar een lichte cilinder eronder. Het rechte tandwiel drijft een staande tandheugel aan die door de tafel omlaag schuift en een arm draagt met een rood punt dat de cilinder raakt en een donkere schuine lijn tekent.",
  parts: {
    drive: { name: "Kruk en recht tandwiel", note: "Als je de kruk draait, draait de horizontale as mee, met het rechte tandwiel erop en het staande kegeltandwiel aan het eind." },
    bevel: { name: "Kegeltandwielen", note: "Twee tandwielen met schuine tanden die de beweging om een hoek leiden. Het platte draait de staande as van de cilinder." },
    cyl: { name: "Cilinder", note: "Hangt onder de tafel aan de staande as en draait mee met het platte kegeltandwiel." },
    rack: { name: "Tandheugel", note: "Een staande staaf met tanden. De tanden van het rechte tandwiel duwen hem omlaag door de tafel, met de arm erop." },
    point: { name: "Tekenpunt", note: "Zit op de arm en drukt tegen de cilinder. Kijk hoe het de lijn tekent." }
  },
  controls: { ratio: { label: "Draaiing van de cilinder", options: { "1": "Gelijk aan de kruk", "2": "Twee keer zo snel" } } },
  readouts: { turns: "Cilinder", down: "Punt verschoven" },
  how: [
    "Draai aan de kruk en twee dingen gebeuren tegelijk. De kegeltandwielen draaien de cilinder. Het rechte tandwiel duwt de tandheugel omlaag, en het tekenpunt schuift langs de zijkant van de cilinder omlaag.",
    "Beide bewegingen komen van dezelfde kruk, dus ze blijven altijd gelijk op. Bij elke omwenteling van de cilinder zakt het punt evenveel. Zo ontstaat een gelijkmatige spiraal, een helix, zoals de draad van een schroef. Als het punt de bodem bereikt, draait de kruk terug en loopt het punt dezelfde lijn omhoog.",
    "De kegeltandwielen bepalen hoe ver de cilinder draait terwijl het punt omlaag gaat. Probeer Gelijk aan de kruk, dan Twee keer zo snel. Als de cilinder sneller draait, windt de lijn zich vaker rond en loopt hij vlakker."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De poten, het vloerlager onder de cilinder, de paal achter de tandheugel, de maten en het aantal tanden zijn verzonnen. Het tweede, kleinere kegeltandwiel is een extra om te vergelijken. De kruk draait vanzelf terug aan elk eind, zodat het model blijft lopen.",
  values: { " turns": " omwentelingen" },
  text: "Het tekenen van een spiraallijn op een cilinder. Het rechte tandwiel dat de kegeltandwielen aandrijft, en zo de cilinder een draaiende beweging geeft, grijpt ook in de getande heugel, en laat daardoor het tekenpunt van het ene uiteinde van de cilinder naar het andere gaan."
});
