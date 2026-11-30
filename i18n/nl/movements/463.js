M507.tr(463, {
  title: "Zelfwerkende stuw",
  lede: "Een dam dwars door een beek, gemaakt van twee scharnierende planken die bij hoogwater vanzelf opengaan. Als het water te hoog stijgt, kantelen ze en laat het onderlangs naar buiten stromen, zodat de modder wordt weggespoeld. Als het weer zakt, sluiten ze.",
  alt: "Een doorsnede van opzij van een beek die van links naar rechts stroomt. Een hoge plank staat op een pen dwars in de beek, met een kleine inkeping bovenin, en een kortere plank staat onder en stroomopwaarts ervan op zijn eigen pen, met overlappende randen. Links staat diep water, rechts ondiep water.",
  parts: {
    upper: { name: "Bovenste plank", note: "De grote plank. Zijn pen zit onder zijn midden, dus hoog water draait hem met de top stroomafwaarts. Kijk naar de rode pen." },
    lower: { name: "Onderste plank", note: "De korte plank onderaan. Zijn bovenrand drukt tegen de bovenste plank en helpt hem dicht te houden. Als de bovenste plank kantelt, duwt hij deze de andere kant op." },
    mud: { name: "Modder", note: "Modder die de beek op de bodem achterlaat als de stuw dicht is. De stortvloed van water langs de bodem voert hem weg." }
  },
  controls: { q: { label: "Water in de rivier", presets: { "100": "Gewoon", "450": "Hoogwater" } } },
  speed: { label: "Tijdsnelheid" },
  readouts: { h: "Water", g: "Kanteling", m: "Modder" },
  how: [
    "In een gewone beek staan de twee planken rechtop en houden ze het water tegen. Het water stroomt over door de inkeping bovenin de bovenste plank. Modder zakt langzaam op de bodem voor de stuw.",
    "Elke plank draait op een pen die iets onder zijn midden zit. Water drukt harder naarmate het dieper is, dus het meeste duwen gebeurt laag, en de bovenste plank blijft dicht. Als het water over zijn top stijgt, is er meer druk boven de pen dan eronder. De bovenste plank kantelt en duwt de onderste de andere kant op. Onderlangs opent zich een spleet en het water stroomt eruit en spoelt de modder weg. Als het water zakt, wint de druk laag en sluiten beide.",
    "Zet het water op Hoogwater en kijk hoe het peil stijgt tot de planken kantelen. Ga dan terug naar Gewoon en kijk hoe ze sluiten."
  ],
  note: "Dit model is nagebouwd naar Brown's beschrijving en zijn twee tekeningen, die de stuw gesloten en open laten zien. De pennen, de muur die ze vasthoudt, de stoppen, de diepte van het water onder de stuw en de modder zijn verzonnen. De planken worden geacht net genoeg te drijven, zodat hun eigen gewicht niet meetelt. Elke draaiing is berekend uit de druk van het water op beide kanten van beide planken. Hoe snel de vijver vol loopt, is zo gekozen dat je de verandering kunt volgen.",
  values: { " m": " m", " cm": " cm" },
  text: "Zelfwerkende stuw en spoelsluis. Twee schotten draaien op pennen onder hun midden; het bovenste schot is veel groter dan het onderste en draait in de richting van de stroom, terwijl het onderste ertegenin draait. De bovenrand van het onderste schot overlapt de onderrand van het bovenste en wordt er door de druk van het water tegenaan gedrukt. Bij een gewone toestand van de stroom houden de tegenwerkende drukken de stuw verticaal en gesloten, zoals in de linkerfiguur, en stroomt het water door de inkeping in het bovenste schot; maar als het water boven het gewone peil stijgt, wint de druk erboven, door het grotere oppervlak en de hefboom, het van de weerstand eronder, draait het bovenste schot om en duwt het onderste terug, waardoor de obstakels worden verminderd en onderaan een doorgang wordt geopend om de afzetting weg te voeren."
});
