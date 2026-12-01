M507.tr(82, {
  title: "Trappers en palrad",
  lede: "Twee voetplanken, trappers genoemd, worden om beurten ingetrapt. Elk trekt een arm die een getand wiel rondsleept. De ene trapper werkt terwijl de andere stijgt, dus het wiel blijft bijna zonder stoppen één kant op draaien.",
  alt: "Links staat een groot wiel met schuine tanden. Twee armen zwaaien op zijn as en reiken naar rechts, elk met een haakvormige vinger die op de tanden rust. Een stang hangt van elke arm omlaag naar een van twee lange trappers die links scharnieren. Een riem verbindt de trappers over een kleine katrol op een standaard rechts.",
  parts: {
    treadles: { name: "Trappers", note: "Twee lange planken die links scharnieren, een achter de ander. Een voet trapt ze om beurten in." },
    wheel: { name: "Palrad", note: "Een wiel met schuine tanden, een palrad genoemd. Kijk naar de rode spaak: hij draait altijd maar één kant op." },
    arms: { name: "Zwaaiende armen", note: "Twee armen die los op de as van het wiel zwaaien, een voor het wiel en een erachter. Elk draagt één pal." },
    pawls: { name: "Palen", note: "Een pal is een haakvormige vinger die een tand pakt. Hij sleept het wiel als zijn arm omlaag zwaait en glijdt terug over de tanden als hij omhoog zwaait. Hij wordt rood terwijl hij trekt." },
    rods: { name: "Drijfstangen", note: "Elke stang verbindt één trapper met het uiteinde van één arm. Het intrappen van de trapper trekt de arm omlaag." },
    strap: { name: "Riem en katrol", note: "Een riem loopt van de ene trapper omhoog over de katrol en omlaag naar de andere. Als de ene trapper omlaag gaat, tilt de riem de andere op. Kijk hoe het rode merkteken op de katrol heen en weer wiegt." }
  },
  controls: { tread: { label: "Slag van de trappers", presets: { "2": "Minimaal", "5": "Kort", "8.5": "Lang" } } },
  speed: { label: "Trapsnelheid", unit: " per min" },
  readouts: { in: "Hoek trapper", out: "Wiel" },
  how: [
    "Trap de voorste trapper in. Zijn stang trekt de voorste arm omlaag, en de pal van de arm sleept een tand, dus het wiel draait. Tegelijk tilt de riem over de katrol de achterste trapper op. Dat duwt de achterste arm omhoog, en zijn pal glijdt terug over de schuine tanden.",
    "Trap nu de achterste trapper in. De twee wisselen van taak. De achterste pal sleept het wiel en de voorste pal glijdt terug voor een nieuwe greep. Beide slagen draaien het wiel dezelfde kant op, met maar een korte pauze als de trappers wisselen.",
    "Kijk welke pal rood wordt. Probeer Minimaal. De armen zwaaien minder dan één tand, dus de palen bereiken nooit een nieuwe opening en het wiel stopt snel. Probeer dan Kort en Lang, en tel de tanden die bij elke slag voorbijkomen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De plaat achter het wiel, het scharnierblok, de standaard rond de katrol, de vorm van de palen, het aantal tanden en alle afmetingen zijn verzonnen. Een echt wiel zou tussen de trekken een beetje doorrollen. Hier stopt het meteen.",
  values: { " turns": " omwentelingen" },
  text: "Als beweging wordt gegeven aan de twee trappers, D, wordt een bijna ononderbroken beweging overgebracht, via de trillende armen, B, en hun vastzittende palen, naar het palrad, A. Een ketting of riem aan elke trapper loopt over de katrol, C, en terwijl de ene trapper wordt ingedrukt, wordt de andere opgetild."
});
