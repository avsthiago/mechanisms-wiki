M507.tr(79, {
  title: "Twee palen op wiegende armen",
  lede: "Een stang schuift heen en weer, en een getand wiel draait één kant op zonder lang te stoppen. Twee armen delen het werk. De ene duwt het wiel terwijl de andere teruggaat voor een nieuwe greep.",
  alt: "Een groot wiel met een ring van schuine tanden op zijn voorkant. Twee armen zwaaien op de as van het wiel, een erboven en een eronder. Elke arm draagt een kleine vinger die op de tanden rust. Twee drijfstangen verbinden de armuiteinden met een schuivende stang rechts.",
  parts: {
    rod: { name: "Schuivende stang", note: "Schuift links en rechts tussen twee rollen. Zijn uiteinde verbindt beide drijfstangen." },
    wheel: { name: "Palrad", note: "Zijn tanden staan omhoog van zijn voorkant, elk een helling met een steile achterkant. Kijk naar de rode streep: hij draait altijd maar één kant op." },
    pawl: { name: "Palen", note: "Een pal is een kleine vinger die op de tanden rust. Hij duwt de ene kant op tegen een steile kant en glijdt de andere kant op omhoog over de hellingen. Hij wordt rood terwijl hij duwt." },
    arms: { name: "Zwaaiende armen", note: "Twee armen die los op de as van het wiel zwaaien. Elk draagt één pal vlak bij zijn uiteinde." },
    links: { name: "Drijfstangen", note: "Verbinden de stang met de armuiteinden. Als de stang naar rechts beweegt, trekken ze de armen naar elkaar toe. Als hij naar links beweegt, duwen ze ze uit elkaar." }
  },
  controls: { stroke: { label: "Slag van de stang", presets: { "12": "Minimaal", "36": "Kort", "80": "Lang" } } },
  speed: { label: "Snelheid van de stang", unit: " per min" },
  readouts: { in: "Stang", out: "Wiel" },
  how: [
    "De stang schuift naar rechts. Beide drijfstangen trekken aan de armuiteinden. De bovenste arm zwaait omlaag en de onderste arm omhoog. De bovenste pal pakt een steile tandkant en duwt het wiel rond. De onderste pal glijdt terug omhoog langs de hellingen en klikt eroverheen.",
    "Dan schuift de stang naar links. Nu zwaaien de armen uiteen. De onderste pal pakt een tand en duwt, en de bovenste pal glijdt terug. Elke pal duwt dus op de ene slag en rust op de andere. Het wiel draait de hele tijd dezelfde kant op, met maar een korte pauze als de stang omkeert.",
    "Kijk welke pal rood wordt. Probeer Minimaal. De armen zwaaien minder dan één tand, dus de palen bereiken nooit een nieuwe tand en het wiel blijft stil. Probeer dan Kort en Lang, en tel de tanden die bij elke slag voorbijkomen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De rollen die de stang geleiden, de rechtopstaande plaat, de standaard, de vorm van de palen en het aantal tanden zijn verzonnen. Een echt wiel zou tussen de duwen een beetje doorrollen. Hier stopt het meteen.",
  values: { " turns": " omwentelingen" },
  text: "De heen en weer gaande rechtlijnige beweging van de stang, B, brengt een bijna ononderbroken draaiende beweging teweeg van het wiel met palvlak, A, door de palen die vastzitten aan de uiteinden van de trillende straalarmen, C, C."
});
