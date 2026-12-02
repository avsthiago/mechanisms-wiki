M507.tr(323, {
  title: "Rollende evenwijdige liniaal",
  lede: "Een brede liniaal draagt een staaf met aan elk uiteinde een wiel met groeven. De wielen rollen over het papier en draaien altijd dezelfde kant op, dus de liniaal kan alleen rechtdoor rollen. Een potlood langs zijn rand trekt lijnen die elkaar nooit ontmoeten.",
  alt: "Een brede platte liniaal op een vel papier. Een staaf loopt door het midden, met aan elk uiteinde een groot wiel met groeven, elk in een klein frame. De liniaal rolt over de pagina omhoog terwijl een potlood lijnen langs zijn rand trekt.",
  parts: {
    ruler: { name: "Liniaal", note: "Een brede platte plank. De staaf zit in frames aan de uiteinden, en zijn lange rand leidt het potlood." },
    wheels: { name: "Wielen met groeven", note: "Ze zitten in sleuven in de liniaal en steken er onderaan een beetje uit. De groeven grijpen het papier, zodat de wielen niet opzij kunnen slippen." },
    axle: { name: "Staaf", note: "Verbindt de twee wielen zodat ze altijd samen en even snel draaien." },
    pencil: { name: "Potlood", note: "Tekent langs de achterrand van de liniaal, zodat de lijnen zichtbaar blijven terwijl hij verder rolt. Kijk hoe de lijnen zich opstapelen." }
  },
  controls: { step: { label: "Ruimte tussen de lijnen", presets: { "8": "Klein", "16": "Gemiddeld", "24": "Groot" } } },
  speed: { label: "Snelheid", unit: " cycli/min" },
  readouts: { s: "Gerold", n: "Lijnen" },
  how: [
    "De twee wielen zitten op één staaf, dus ze draaien samen met dezelfde snelheid. Beide uiteinden van de liniaal gaan evenveel vooruit. Daarom kan de liniaal niet scheef draaien.",
    "De groeven bijten in het papier, dus de wielen rollen in plaats van te glijden. Het potlood loopt elke keer langs dezelfde rand, en elke lijn is evenwijdig aan de vorige.",
    "Probeer Klein, dan Groot. De liniaal rolt verder voor bredere tussenruimtes, en de wielen draaien meer."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het vel papier en het potlood zijn toegevoegd om de lijnen te laten zien. De groeven op de wielen zijn eenvoudig getekend, en alle maten zijn verzonnen.",
  values: { "of": "van" },
  text: "Evenwijdige liniaal die bestaat uit een eenvoudige rechte liniaal B met een eraan bevestigde as C en een paar wielen A, A. De wielen, die maar weinig door de onderkant van de liniaal heen steken, hebben ingekerfde randen om het papier te grijpen en de liniaal altijd evenwijdig te houden met alle lijnen die erlangs getrokken worden."
});
