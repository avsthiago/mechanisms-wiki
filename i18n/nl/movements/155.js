M507.tr(155, {
  title: "Pal op een hoekhefboom",
  lede: "Een stang gaat op en neer en een palrad draait in kleine stapjes. Een hefboom met een knik, de hoekhefboom, schommelt heen en weer en draagt een pal die de tanden rondduwt. Zet de pal aan de andere kant en het wiel draait de andere kant op.",
  alt: "Een groot palrad met vierkante tanden. Een hoekhefboom draait om het midden van het wiel. Een stang komt van boven naar het uiteinde van de rechterarm. Een pal hangt aan de bovenste arm en rust in een holte tussen twee tanden.",
  parts: {
    rod: { name: "Kruk en drijfstang", note: "Een kleine kruk bovenaan beweegt de stang op en neer. De stang laat de hoekhefboom schommelen." },
    lever: { name: "Hoekhefboom", note: "Een hefboom met een knik, die los op de as van het wiel draait. De stang trekt aan de ene arm en de andere arm draagt de pal." },
    cog: { name: "Palrad", note: "Het wiel dat wordt rondgedraaid. De tanden zijn aan beide kanten gelijk. Kijk naar het rode merkteken om te zien welke kant het op gaat." },
    click: { name: "Pal", note: "Een kleine arm die aan de hefboom hangt. Hij duwt een tand bij de ene zwaai en glijdt bij de andere zwaai over de tanden." }
  },
  controls: { dir: { label: "Pal aan", options: { fwd: "Rechterkant", back: "Linkerkant" } } },
  readouts: { rod: "Stang", cog: "Wiel" },
  speed: { label: "Snelheid van de kruk", unit: " tpm" },
  how: [
    "De kruk bovenaan beweegt de stang op en neer. De stang trekt aan het uiteinde van de hoekhefboom, dus de hefboom schommelt een stukje de ene kant op en dan terug. De pal hangt aan de andere arm van de hefboom en schommelt mee.",
    "Bij de ene zwaai pakt de pal de zijkant van een tand en duwt het wiel rond. Bij de andere zwaai glijdt hij langs de andere kant van de tand omhoog en valt in de volgende holte. Het wiel staat dan stil, dus het beweegt in stapjes.",
    "Om het wiel de andere kant op te laten draaien, zet je de pal aan de andere kant. Hij pakt dan de andere kant van de tanden. Probeer rechterkant, dan linkerkant en kijk naar het rode merkteken. Schaafmachines gebruiken dit om het werkstuk beetje bij beetje te voeden."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekent de stang bovenaan afgebroken, dus er is een kleine kruk toegevoegd om hem te bewegen. De plaat, de basis, de pennen, de afmetingen en het aantal tanden zijn verzonnen. De vorm van de pal is ook verzonnen: een korte staaf met een vinger die naar het midden van het wiel wijst. De kant van de vinger die naar de pen kijkt loopt schuin, zodat hij over de tanden kan glijden. Als de pal naar de andere kant wordt gezet, wacht de machine.",
  values: { " tooth": " tand", " teeth": " tanden" },
  text: "Heen-en-weergaande rechtlijnige beweging wordt onderbroken cirkelvormige beweging door middel van de pal die aan de elleboogshefboom is bevestigd en in het getande wiel werkt. Het wiel krijgt beweging in beide richtingen, afhankelijk van de kant waarop de pal werkt. Dit wordt gebruikt om de voedingsbeweging te geven aan schaafmachines en ander gereedschap."
});
