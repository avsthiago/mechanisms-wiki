M507.tr(390, {
  title: "Hefboom, twee riemen en palraderen",
  lede: "Een hefboom wipt een half wiel heen en weer. Twee ronde riemen dragen het wippen omlaag naar twee kleine katrollen. Via twee palraderen laten beide slagen een vliegwiel dezelfde kant op draaien, zodat het wippen een gelijkmatige draaiing wordt.",
  alt: "Een horizontale hefboom op een middelste draaipunt, met een half wiel eronder. Twee ronde riemen lopen van het halve wiel omlaag naar twee kleine katrollen op de as van een groot spaakvliegwiel. De ene riem loopt recht, de andere kruist. Een klein getand palrad met een pal zit voor de katrollen.",
  parts: {
    lever: { name: "Hefboom en half wiel", note: "Wipt op het draaipunt in het midden van de hefboom. De riemen zijn aan de uiteinden van het halve wiel vastgebonden." },
    belts: { name: "Ronde riemen", note: "De voorste riem loopt recht, dus zijn katrol draait dezelfde kant op als het halve wiel. De achterste riem kruist, dus zijn katrol draait de andere kant op." },
    pulleys: { name: "Katrollen en palen", note: "Twee katrollen, los op de as, elk met een klein haakje, een pal. Ze wippen alleen heen en weer." },
    shaft: { name: "Vliegwiel en palraderen", note: "Het vliegwiel en de twee getande palraderen zitten vast op de as. Kijk naar de rode spaak: hij draait altijd dezelfde kant op." }
  },
  controls: { fly: { label: "Vliegwiel", options: { heavy: "Zwaar", light: "Licht" } } },
  speed: { label: "Wipsnelheid", unit: " per min" },
  readouts: { lev: "Hefboom", fw: "Vliegwiel", dr: "Duwt" },
  how: [
    "Duw een eind van de hefboom omlaag en het halve wiel wipt. De riemen zijn aan zijn uiteinden vastgebonden, dus een kant van elke riem wordt ingetrokken en de andere wordt uitgelaten. Beide katrollen draaien, maar in tegengestelde richting, omdat een riem gekruist is.",
    "Elke katrol draagt een pal die op een getand palrad rust dat aan de as vastzit. Als zijn katrol rechtsom draait, duwt de pal een tand en draait de as. Als hij terugdraait, glijdt de pal gewoon over de tanden. Bij elke slag draait een van de twee katrollen rechtsom, dus de as wordt bij beide richtingen van de hefboom geduwd.",
    "Tussen de duwen houdt het vliegwiel de as zelf gaande. Probeer Zwaar, dan Licht, en kijk naar de snelheid van het vliegwiel. Een licht vliegwiel vertraagt tussen de slagen; een zwaar merkt het nauwelijks."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De achterplaat, de draaipennen, de maten en het aantal palradtanden zijn verzonnen. Het tweede palrad en zijn pal zitten achter de achterste katrol, van voren niet te zien. De riemen zijn hier ronde koorden en slippen niet. Het vliegwiel vertraagt een beetje door wrijving tussen de duwen.",
  values: { "front": "voor", "back": "achter", "neither": "geen" },
  text: "Inrichting om slingerende beweging om te zetten in draaiende beweging. Het halfronde stuk, A, is bevestigd aan een hefboom die op een draaipunt, a, werkt, en eraan zijn de uiteinden van twee banden, C en D, vastgemaakt, die lopen om twee katrollen, los op de as van het vliegwiel, B. Band C is open en band D gekruist. Aan de katrollen zijn palen bevestigd die grijpen in twee palraderen die vast zitten op de as van het vliegwiel. De ene pal werkt op zijn palrad als het stuk A de ene kant op draait, en de andere als het genoemde stuk de andere kant op draait, en zo wordt een voortdurende draaiende beweging van de as verkregen."
});
