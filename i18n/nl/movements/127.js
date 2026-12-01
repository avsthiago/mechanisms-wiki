M507.tr(127, {
  title: "Tandheugels voor luchtpompen",
  lede: "Een lange hendel laat een tandwiel heen en weer wiegen. Het wiel duwt twee getande staven, tandheugels, een aan elke kant. De ene tandheugel stijgt terwijl de andere zakt, dus twee pompen werken om de beurt: de ene perst lucht uit terwijl de andere lucht aanzuigt.",
  alt: "Een getand wiel met een lange schuine hendel door zijn middelpunt. Aan elke kant van het wiel staat een rechte getande staaf, de linker hoger dan de rechter. Elke staaf eindigt in een stang en een schijf in een heldere buis.",
  parts: {
    gear: { name: "Tandwiel", note: "Het wiel in het midden. Zijn tanden passen in de openingen van beide tandheugels. Kijk hoe de rode streep heen en weer wiegt." },
    lever: { name: "Hendel", note: "Een lange staaf, vastgemaakt aan de as van het wiel. Iemand duwt de uiteinden op en neer om het wiel te laten wiegen." },
    rack: { name: "Tandheugels", note: "Twee rechte staven met tanden. De ene wordt omhoog geduwd en de andere omlaag getrokken. Kijk naar de rode banden." },
    piston: { name: "Zuigers en stangen", note: "Elke tandheugel draagt een stang en een schijf die in een buis schuift. De schijf perst lucht naar buiten bij de ene slag en zuigt lucht aan bij de volgende." }
  },
  controls: { swing: { label: "Hoe ver de hendel wiegt", presets: { "50": "Kort", "80": "Middel", "120": "Ver" } } },
  readouts: { h: "Hendel", l: "Linker zuiger", r: "Rechter zuiger" },
  closed: "Pompen",
  how: [
    "Laat de hendel wiegen en het wiel draait de ene kant op en dan terug. Zijn tanden duwen tegelijk tegen de tanden van beide tandheugels. De tandheugel rechts gaat omhoog terwijl die links omlaag gaat. Dan wisselen ze.",
    "Elke tandheugel zit vast aan een stang en een schijf, een zuiger, die in een buis past. Als een zuiger omlaag gaat, perst hij lucht uit zijn buis. Als hij omhoog gaat, zuigt hij lucht aan. De twee pompen werken altijd om de beurt, dus er perst altijd een pomp lucht.",
    "Probeer Kort, dan Ver. Kijk hoe ver de schijven in de buizen schuiven. Kies Dicht om de pompen te zien zoals ze er van buiten uitzien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat het wiel, de hendel en de twee tandheugels zien. De plaat en de voet die de assen dragen, de geleiderails achter de tandheugels, de stangen, schijven en buizen voor de pompen, de maten en het aantal tanden zijn verzonnen. De keuze hoe ver de hendel wiegt is toegevoegd om te laten zien wat die verandert.",
  text: "Beweging gebruikt in luchtpompen. Door de hendel te laten trillen die met het rechte tandwiel op dezelfde as zit, krijgen de tandheugels aan elke kant, die aan de zuigers van twee pompen vastzitten, een heen en weer gaande rechtlijnige beweging, waarbij de ene tandheugel steeds stijgt terwijl de andere daalt."
});
