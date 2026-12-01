M507.tr(102, {
  title: "Schroef en moer",
  lede: "Een bout heeft een rand die er als een spiraalvormige helling omheen is gewonden. Als de bout draait en de moer niet mee kan draaien, glijdt de moer in een rechte lijn langs de bout. Zo maakt een draaiende handgreep een rechte duw of trek.",
  alt: "Een rechtopstaande bout met bovenaan een grote zeskantige kop en eronder een dikke spiraalvormige schroefdraad. Een grote zeskantige moer zit op de draad, dicht bij de onderkant. Een kleine arm aan de moer glijdt over een rechtopstaande stang, zodat de moer niet kan draaien. Een rode streep markeert de boutkop.",
  parts: {
    bolt: { name: "Bout", note: "Een staaf met een dikke spiraalvormige rand, de schroefdraad genoemd, en een zeskantige kop. Kijk naar de rode streep onder de kop om de omwentelingen te tellen." },
    nut: { name: "Moer", note: "Een zeskantig blok met aan de binnenkant een spiraalvormige groef die op de draad past. Een kleine arm houdt hem tegen draaien, dus hij glijdt op en neer langs de bout. Kijk naar het rode merkteken op de arm." },
    guide: { name: "Geleidestangen", note: "Twee rechtopstaande stangen. Eén loopt door de arm aan de moer, zodat de moer alleen recht omhoog of omlaag kan bewegen." }
  },
  controls: { pitch: { label: "Schroefdraad", options: { fine: "Fijn", coarse: "Grof" } } },
  readouts: { turns: "Bout", dist: "Moer verschoven" },
  how: [
    "Draai de bout en de moer glijdt eroverheen, maar draait zelf niet. Een arm aan de moer glijdt over een rechtopstaande stang, dus de moer kan alleen recht omhoog of omlaag. Elke keer dat de bout één keer rondgaat, schuift de moer verder met de afstand van de ene draadrand tot de volgende.",
    "Die afstand heet de spoed. De meters laten hem zien: de afstand die de moer heeft afgelegd is het aantal omwentelingen maal de spoed. Een schroef verandert draaien in een rechte duw, en hij kan heel hard duwen, omdat de moer per omwenteling maar een klein stukje beweegt. Als de moer bij de kop komt, draait het model de bout de andere kant op zodat de moer terugkomt.",
    "Probeer Fijn, dan Grof. Kijk naar het rode merkteken op de arm en tel de omwentelingen van de bout. Welke draad verplaatst de moer per omwenteling het verst?"
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont alleen de bout en de moer. De plaat die de boutkop vasthoudt, de twee stangen, de arm aan de moer, het voetstuk, de afmetingen en de twee keuzes voor de draad zijn verzonnen. De moer is massief getoond, dus zijn binnendraad is niet getekend. Het model draait de bout terug als de moer een uiteinde nadert, zodat je kunt blijven kijken.",
  values: { " turns": " omwentelingen" },
  text: "Gewone schroefbout en moer. Rechtlijnige beweging verkregen uit cirkelvormige beweging."
});
