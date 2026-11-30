M507.tr(367, {
  title: "Parallelliniaal met schaal",
  lede: "Twee linealen zijn verbonden door zwenkarmen, zodat de onderste liniaal altijd evenwijdig aan de bovenste blijft. Een gebogen koperen boog op de onderste liniaal kruist een schaal op de bovenste en laat zien hoe ver de linealen van elkaar staan. Zo trek je lijnen op de juiste afstand zonder elke keer te meten.",
  alt: "Twee lange platte linealen boven elkaar op een vel papier, verbonden door twee schuine armen. Een gebogen koperen strook steekt omhoog uit de onderste liniaal en kruist een schaal van fijne streepjes langs de onderrand van de bovenste liniaal. Een potlood trekt lijnen langs de onderrand van de onderste liniaal.",
  parts: {
    held: { name: "Bovenste liniaal", note: "Wordt plat op het papier vastgehouden. Een strook ivoor langs de onderrand draagt de schaal." },
    moving: { name: "Onderste liniaal", note: "Schuift over de pagina en draait nooit. Zijn onderrand leidt het potlood." },
    arms: { name: "Zwenkarmen", note: "Twee even lange armen, vastgepend aan beide linealen. Ze houden de linealen evenwijdig." },
    arc: { name: "Koperen boog", note: "Vast aan de onderste liniaal. Kijk waar hij de schaal kruist. Dat punt geeft de afstand tussen de linealen." },
    pencil: { name: "Potlood", note: "Tekent langs de onderrand van de onderste liniaal. Kijk hoe de lijnen zich opstapelen, elk even ver van de vorige." }
  },
  controls: { step: { label: "Ruimte tussen de lijnen", presets: { "2": "Dicht", "4": "Middel", "5": "Wijd" } } },
  speed: { label: "Snelheid", unit: " cycli per min" },
  readouts: { g: "Afstand", n: "Lijnen" },
  how: [
    "De twee linealen zijn verbonden door twee even lange armen. Als de armen zwaaien, schuift de onderste liniaal omlaag en opzij, maar hij draait nooit. Zijn rand wijst dus altijd dezelfde kant op als de bovenste liniaal.",
    "De koperen boog zit vast aan de onderste liniaal. Als de linealen dichter bij elkaar komen, beweegt de boog langs de schaal op de bovenste liniaal. Elk streepje op de schaal hoort bij een afstand, dus je leest de afstand af zonder aparte liniaal.",
    "De liniaal sluit een klein stukje voor elke lijn die wordt getrokken. Probeer Dicht, dan Wijd, en kijk hoe ver de boog elke keer langs de schaal gaat."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekende gekrulde armen; hier worden gewone staven gebruikt. Het vel papier en het potlood zijn toegevoegd om de lijnen te tonen. De streepjes van de schaal staan zo dat ze bij de boog passen zoals die hier getekend is. In het echt houd je de bovenste liniaal vast en duw je de onderste. Alle maten zijn verzonnen.",
  values: { " of ": " van " },
  text: "Een parallelliniaal waarmee lijnen op vereiste afstanden van elkaar kunnen worden getrokken zonder uitzetten. De onderrand van de bovenste liniaal heeft een ivoren schaalverdeling, waarop de plek waar de buitenrand van de koperen boog valt de breedte tussen de linealen aanwijst."
});
