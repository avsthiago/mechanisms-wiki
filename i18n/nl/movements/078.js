M507.tr(78, {
  title: "Hefboom met twee palen, tweede vorm",
  lede: "Een handvat bovenop een standaard wiegt op en neer. Twee haakvormige armen hangen eraan en trekken aan de tanden van een wiel. De ene trekt als het handvat omlaag gaat, de andere als het omhoog komt, dus het wiel blijft één kant op draaien.",
  alt: "Een standaard in de vorm van de letter A draagt een groot wiel met schuine tanden. Een korte hefboom wiegt op een pen boven op de standaard, met een lang handvat naar rechts. Twee haakvormige armen hangen aan de uiteinden van de hefboom en grijpen de tanden, een aan de linkerkant van het wiel en een bij de bovenkant.",
  parts: {
    lever: { name: "Hefboom en handvat", note: "Wiegt op een pen boven op de standaard. Als het handvat omlaag gaat, gaat het linkereind van de hefboom omhoog." },
    wheel: { name: "Palrad", note: "Een wiel met schuine tanden, een palrad genoemd. Kijk naar de rode streep om te zien dat het maar één kant op draait." },
    pawl: { name: "Palen", note: "Twee haakvormige armen, palen genoemd. Elk trekt op de ene slag een tand en glijdt op de volgende terug over de tanden. Degene die trekt, wordt rood." }
  },
  controls: { swing: { label: "Zwaai van het handvat", presets: { "30": "Klein", "55": "Groot" } } },
  speed: { label: "Wiegsnelheid", unit: " per min" },
  readouts: { lev: "Handvat", turns: "Wiel" },
  how: [
    "Duw het handvat omlaag en de hefboom kantelt op zijn pen. Zijn linkereind gaat omhoog, en het rechtereind bij de pen gaat omlaag. Til het handvat op en het omgekeerde gebeurt.",
    "Elk eind van de hefboom draagt een haakvormige arm, een pal genoemd. Zijn haak zit achter een tand. De linkerpal trekt een tand langs de linkerkant omhoog als het handvat omlaag gaat. De bovenste pal trekt een tand over de bovenkant als het handvat omhoog komt. Beide trekken draaien het wiel dezelfde kant op. Terwijl de ene pal trekt, glijdt de andere terug over de schuine tanden en klikt in een nieuwe opening.",
    "De pal die trekt, wordt rood. De linkerpal hangt bijna recht omlaag, dus hij trekt verder dan de bovenste. Probeer Klein. De bovenste pal glijdt nooit ver genoeg terug om een tand te pakken, dus het wiel wacht op de opwaartse slag. Probeer dan Groot en kijk hoe beide palen het werk delen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont één kant van de standaard. Een tweede kant achter het wiel en een voet zijn toegevoegd om de as te dragen. Het wiel is breed gemaakt, zodat de twee palen naast elkaar kunnen zitten en elkaar kunnen passeren. De vorm van de haken, het aantal tanden en alle afmetingen zijn verzonnen. In een echte machine zou een lichte veer elke haak tegen de tanden drukken.",
  values: { " turns": " omwentelingen" },
  text: "Een wijziging van 77."
});
