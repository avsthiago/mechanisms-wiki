M507.tr(152, {
  title: "Ellipsograaf",
  lede: "Een platte staaf heeft twee stiften die glijden in twee gleuven die haaks op elkaar staan, en een potlood dat aan de staaf vastzit. Als je de staaf draait, tekent het potlood een ovaal, een ellips. Tekenaars gebruikten dit gereedschap voor ovalen die een passer niet kan tekenen.",
  alt: "Een platte plusvormige plaat met een rechte gleuf langs elke arm, liggend op een bord. Een lange schuine staaf rust erop. Twee stiften op de staaf glijden in de gleuven en een rood potlood bij het linkerbovenuiteinde van de staaf tekent een donkere ovaal rond de plaat.",
  parts: {
    frame: { name: "Kruisstuk", note: "Een plusvormige plaat die niet beweegt. In elk van de twee armen zit een rechte gleuf, en de gleuven kruisen elkaar in het midden." },
    bar: { name: "Draaistaaf", note: "Een platte staaf die jij draait. Hij ligt op het kruisstuk en zijn stiften zitten vast in de gleuven." },
    stud: { name: "Stiften", note: "Twee pennen onder de staaf. De ene glijdt langs de zijwaartse gleuf en de andere langs de opstaande gleuf, dus elk kan alleen langs een rechte lijn bewegen." },
    pin: { name: "Potlood", note: "Het rode potlood zit vast aan de staaf, voorbij een van de stiften. Kijk ernaar. Het laat een donkere lijn achter terwijl het rondgaat." }
  },
  controls: { e: { label: "Afstand van het potlood voorbij de stift", presets: { 30: "Dichtbij", 60: "Midden", 105: "Ver" } } },
  readouts: { w: "Breedte", h: "Hoogte", a: "Draaiing van de staaf" },
  how: [
    "De twee stiften zitten in twee gleuven die elkaar haaks kruisen. De staaf heeft tussen de stiften een vaste lengte. Als de ene stift naar het midden schuift, moet de andere dus van het midden af schuiven.",
    "Het potlood zit vast aan de staaf, voorbij een van de stiften. Als de staaf draait, schuiven de stiften heen en weer langs een rechte lijn en gaat het potlood rond in een ovaal. Het is breed in de richting van de zijwaartse gleuf en smaller in de opstaande gleuf.",
    "Probeer dichtbij, dan ver. Hoe dichter het potlood bij de stift zit, hoe platter de ovaal wordt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat twee gleuven in elke arm zien. Het model heeft er een in elke arm, en meer hebben de stiften niet nodig. Het bord onder het kruisstuk, de dikte van de plaat en de staaf en alle afmetingen zijn verzonnen. De lijn wordt een klein stukje boven het bord getekend zodat je hem kunt zien. De andere potloodstanden zijn toegevoegd om te vergelijken.",
  values: {},
  text: "Een ellipsograaf. De draaistaaf (schuin getekend) heeft twee stiften die glijden in de gleuven van het kruisstuk. Door de draaistaaf te draaien beschrijft een vastgemaakt potlood een ellips door de rechtlijnige beweging van de stiften in de gleuven."
});
